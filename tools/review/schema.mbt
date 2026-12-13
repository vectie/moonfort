///|
fn schema(
  source : Bundle,
  request : Json,
  side : String,
) -> Map[String, Table] raise {
  let db = pinned(source, request, side)
  defer close(db.reader)
  let tables = Map([])
  for t in db.inventory() {
    tables[t.name] = t
  }
  tables
}

///|
fn table_json(t : Table?) -> Json {
  match t {
    Some(table) => ToJson::to_json(table)
    None => null
  }
}

///|
fn navigation(t : Table?, source : Json) -> Json raise {
  guard t is Some(table) else {
    return { "available": false, "reason": "object absent on this side" }
  }
  let selection = selected({ "table": table.name }, [table]) catch {
    Failure(message) => return { "available": false, "reason": message }
    error => raise error
  }
  let recipe = selection.recipe()
  if @utf8.encode(recipe.stringify()).length() > MaxSelection {
    return {
      "available": false,
      "reason": "default row selection exceeds 64 KiB; choose a smaller stored-column projection manually",
    }
  }
  let file = field(source, "source_file")
  let digest = text(file, "fingerprint")
  {
    "available": true,
    "selection": recipe,
    "locator": selection.identity(),
    "database_sha256": digest,
    "bundle_sha256": field(source, "bundle_sha256"),
    "argv_after_bundle": [
      "--database",
      text(file, "relative_path"),
      "rows",
      "--selection",
      "<saved-selection.json>",
      "--expected-database-sha256",
      digest,
      "--offset",
      "0",
      "--limit",
      "100",
    ],
    "instruction": "Save selection as compact UTF-8 JSON and replace the placeholder with its path. Supply this side's retained ZIP before these arguments. Use next_offset to continue; locators apply only to this database.",
  }
}

///|
fn columns_index(t : Table?) -> Map[String, Json] {
  let result : Map[String, Json] = Map([])
  if t is Some(table) {
    for i, col in table.columns {
      result[col.name] = { "position": i, "column": col }
    }
  }
  result
}

///|
fn column_changes(a : Table?, b : Table?) -> Array[Json] raise {
  let left = columns_index(a)
  let right = columns_index(b)
  let result = []
  for name in union_keys(left, right) {
    if left.get(name) == right.get(name) {
      continue
    }
    let kind = if !left.contains(name) {
      "added"
    } else if !right.contains(name) {
      "removed"
    } else {
      "changed"
    }
    let item : Json = { "name": name, "change": kind }
    if left.get(name) is Some(value) {
      obj(item)["before"] = value
    }
    if right.get(name) is Some(value) {
      obj(item)["after"] = value
    }
    result.push(item)
  }
  result
}

///|
fn compare_schema(old : Bundle, next : Bundle, raw : Bytes) -> Output raise {
  let request = decode(raw)
  keys(request, ["before_database_sha256", "after_database_sha256"], optional=[
    "table",
  ])
  let a = schema(old, request, "before")
  let b = schema(next, request, "after")
  let compared = ["kind", "without_rowid", "strict", "columns", "foreign_keys"]
  let entries : Array[Json] = []
  let counts = { "added": 0, "removed": 0, "changed": 0, "unchanged": 0 }
  let statuses = Map([])
  for name in union_keys(a, b) {
    let left = table_json(a.get(name))
    let right = table_json(b.get(name))
    let changed = if left == null || right == null {
      compared
    } else {
      compared.filter(key => get(left, key) != get(right, key))
    }
    let kind = if left == null {
      "added"
    } else if right == null {
      "removed"
    } else if changed.is_empty() {
      "unchanged"
    } else {
      "changed"
    }
    entries.push({
      "name": name,
      "change": kind,
      "changed_fields": changed,
      "before_kind": get(left, "kind"),
      "after_kind": get(right, "kind"),
    })
    counts[kind] += 1
    statuses[name] = kind
  }
  let context : Json = {
    "schema": "moonfort.sqlite-schema-comparison.v1",
    "operation": "compare-schema",
    "sqlite_version": sqlite_version(),
    "before": { "source": old.source, "object_count": a.length() },
    "after": { "source": next.source, "object_count": b.length() },
    "comparison_selection": request,
    "selection_sha256": sha(raw),
    "selection_size_bytes": raw.length(),
    "counts": counts,
    "complete_metadata_inventory": true,
    "compared_fields": compared,
    "matching": "Exact case-sensitive object and column names, ordered columns and foreign-key declarations including local IDs; no rename inference or SQL semantic equivalence.",
    "limits": [
      "Ordinary table column defaults are unevaluated SQL text; generated kind is reported, expression text is not compared.",
      "Indexes, triggers, CHECK expressions, collations, CREATE SQL and view/virtual/shadow definitions are not compared. Unchanged means only equal listed metadata.",
      "Incoming foreign keys are shown for navigation context, not compared as changes to the parent table. Declarations do not certify integrity.",
      "No rows are compared by this command. Row navigation is paged and does not match records across revisions.",
    ],
    "meaning": "Read-only metadata inspection of supplied retained copies; not authenticity, live state, execution, acceptance, promotion or schema equivalence.",
  }
  let result = merge(context, { "objects": entries })
  if obj(request).get("table") is Some(value) {
    let name = str(value)
    guard statuses.get(name) is Some(status) else {
      refuse("selected table is absent from both retained inventories")
    }
    let left = a.get(name)
    let right = b.get(name)
    obj(result)["selected"] = {
      "name": name,
      "change": status,
      "before": table_json(left),
      "after": table_json(right),
      "column_changes": column_changes(left, right),
      "row_navigation": {
        "before": navigation(left, old.source),
        "after": navigation(right, next.source),
      },
    }
  }
  { context, body: pretty(result), }
}
