///|
priv struct Form {
  doc : Value
  platform : Value
  inputs : Value
  arguments : Value
  mut template : Json
  mut preview : String?
  mut epoch : Int32
}

///|
fn Form::el(f : Form, k : String) -> Value {
  call(f.doc, "getElementById", [arg(k)])
}

///|
fn Form::node(f : Form, tag : String) -> Value {
  call(f.doc, "createElement", [arg(tag)])
}

///|
fn Form::status(f : Form, s : String) -> Unit {
  set(f.el("status"), "textContent", s)
}

///|
fn Form::service(f : Form, k : String) -> Value {
  let v = prop(f.platform, k)
  if absent(v) {
    global(k)
  } else {
    v
  }
}

///|
fn Form::entries(f : Form) -> Array[Value] {
  Array::makei(f.arguments.get_with_string("length"), i => {
    f.arguments.get_with_index(i)
  })
}

///|
fn Form::invalidate(f : Form) -> Unit {
  f.preview = None
  set(f.el("preview-json"), "textContent", "")
  set(f.el("download"), "disabled", true)
  f.status(
    if f.template == null {
      "Choose a v3 REQUEST template, then open it."
    } else {
      "Draft changed. Preview the exact request before downloading."
    },
  )
}

///|
fn Form::reset_fields(f : Form) -> Unit {
  for k in ["fields", "arguments"] {
    clear(f.el(k))
  }
  set(f.arguments, "length", 0)
  for k in editable + limits.map(s => "limits." + s) {
    invoke(global("Reflect"), "deleteProperty", [f.inputs, arg(k)])
  }
}

///|
fn Form::discard(f : Form) -> Unit {
  f.epoch += 1
  f.template = null
  f.invalidate()
  for k in ["editor", "reset"] {
    set(f.el(k), "disabled", true)
  }
  set(f.el("authority"), "textContent", "")
  f.reset_fields()
}

///|
fn listen(v : Value, event : String, action : () -> Unit) -> Unit {
  invoke(v, "addEventListener", [arg(event), arg(action)])
}

///|
fn Form::button(f : Form, id : String, action : () -> Unit raise) -> Unit {
  listen(f.el(id), "click", () => {
    action() catch {
      e => {
        f.invalidate()
        f.status(message(e))
      }
    }
  })
}

///|
fn Form::row(f : Form, name : String, s : String) -> (Value, Value, Value) {
  let row = f.node("label")
  set(row, "className", "field")
  let label = f.node("span")
  set(label, "textContent", name)
  let input = f.node("input")
  set(input, "type", "text")
  set(input, "value", s)
  set(input, "autocomplete", "off")
  set(input, "spellcheck", false)
  listen(input, "input", () => f.invalidate())
  append(row, label)
  append(row, input)
  (row, label, input)
}

///|
fn Form::number_args(f : Form) -> Unit {
  for i, e in f.entries() {
    set(prop(e, "title"), "textContent", "Argument \{i} (JSON string)")
    invoke(prop(e, "remove"), "setAttribute", [
      arg("aria-label"),
      arg("Remove argument \{i}"),
    ])
  }
}

///|
fn Form::add(f : Form, s : String) -> Unit raise {
  require(f.template != null, "Open a template first")
  let n : Int32 = f.arguments.get_with_string("length")
  require(n < 256, ArgumentLimit)
  let row = f.node("div")
  set(row, "className", "argument")
  let (label, title, input) = f.row("", pretty(Json::string(s)))
  let remove = f.node("button")
  set(remove, "type", "button")
  set(remove, "textContent", "Remove")
  let entry = obj()
  set(entry, "row", row)
  set(entry, "title", title)
  set(entry, "input", input)
  set(entry, "remove", remove)
  invoke(f.arguments, "push", [entry])
  listen(remove, "click", () => {
    let i : Int32 = call(f.arguments, "indexOf", [entry]).cast()
    if i >= 0 {
      invoke(f.arguments, "splice", [arg(i), arg(1)])
      invoke(row, "remove", [])
      f.number_args()
      f.invalidate()
    }
  })
  append(row, label)
  append(row, remove)
  append(f.el("arguments"), row)
  f.number_args()
}

///|
fn Form::render(f : Form) -> Unit raise {
  f.reset_fields()
  let g = get(f.template, "grant")
  let cmd = array(g, "command")[1]
  for k in editable + limits.map(k => "limits." + k) {
    let numeric = k.has_prefix("limits.")
    let s = if numeric {
      get(get(g, "limits"), k[7:].to_owned()).stringify()
    } else if k == "working_directory" {
      pretty(get(g, k))
    } else {
      field(g, k)
    }
    let (row, _, box) = f.row(k, s)
    set(f.inputs, k, box)
    if numeric {
      set(box, "inputMode", "numeric")
    }
    append(f.el("fields"), row)
  }
  let policy : Map[String, Json] = Map([])
  for k in fixed {
    policy[k] = get(g, k)
  }
  policy["command_tool"] = get(cmd, "tool")
  set(f.el("authority"), "textContent", pretty(Json::object(policy)))
  for a in array(cmd, "args") {
    f.add(str(a))
  }
  for k in ["editor", "reset"] {
    set(f.el(k), "disabled", false)
  }
  f.invalidate()
  f.status(
    "Template opened. These are requested fields, not approval. Edit, then preview.",
  )
}

///|
fn string_input(s : String, key : String) -> String raise {
  let v = @json.parse(s) catch {
    _ => fail(key + " must be one JSON string, including quotes")
  }
  guard v is String(t) else { fail(key + " must be one JSON string") }
  t
}

///|
fn Form::current(f : Form) -> Json raise {
  require(f.template != null, "Open a template first")
  let g = get(f.template, "grant")
  let changed : Map[String, Json] = Map([])
  for k in editable {
    let s = value(prop(f.inputs, k))
    changed[k] = Json::string(
      if k == "working_directory" {
        string_input(s, k)
      } else {
        s
      },
    )
  }
  let bounds : Map[String, Json] = Map([])
  for k in limits {
    let raw = value(prop(f.inputs, "limits." + k))
    require(
      decimal(raw, 10),
      "limits." + k + " must be a positive decimal integer",
    )
    bounds[k] = Json::number(@string.parse_int64(raw).to_double())
  }
  changed["limits"] = Json::object(bounds)
  let args : Array[String] = []
  for i, e in f.entries() {
    args.push(string_input(value(prop(e, "input")), "Argument \{i}"))
  }
  let cmd = merge(array(g, "command")[1], { "args": args })
  changed["command"] = ["Exec", cmd]
  let request = merge(f.template, { "grant": merge(g, Json::object(changed)) })
  let clock = if absent(prop(f.platform, "now")) {
    global("Date")
  } else {
    f.platform
  }
  let ms : Double = call(clock, "now", []).cast()
  validate(request, Some(ms.to_int64()))
  request
}

///|
async fn Form::open(f : Form) -> Unit {
  f.discard()
  let epoch = f.epoch
  let files = prop(f.el("template-file"), "files")
  if absent(files) || absent(files.get_with_index(0)) {
    f.status("Choose a v3 REQUEST template first.")
    return
  }
  let file : Value = files.get_with_index(0)
  let size : Double = prop(file, "size").cast()
  if size > 65536.0 {
    f.status("Template exceeds the 64 KiB authoring limit")
    return
  }
  f.status("Reading the selected template locally…")
  try {
    let raw = wait(call(file, "text", []))
    if epoch != f.epoch {
      return
    }
    f.template = parse(text(raw))
    f.render()
  } catch {
    e =>
      if epoch == f.epoch {
        f.discard()
        f.status(message(e))
      }
  }
}

///|
fn Form::download(f : Form) -> Unit raise {
  let s = serialize(f.current())
  require(
    f.preview == Some(s),
    "Preview is stale or missing. Preview the exact request again.",
  )
  let urls = f.service("URL")
  let parts : FixedArray[Value] = [arg(s)]
  let blob : Value = f
    .service("Blob")
    .new([arg(parts), json({ "type": "application/json" })])
  let url = call(urls, "createObjectURL", [blob])
  let a = f.node("a")
  set(a, "href", url)
  set(a, "download", "moonfort-request.json")
  defer {
    invoke(a, "remove", [])
    let timer = f.service("setTimeout")
    invoke(timer, "call", [
      @js.globalThis,
      arg(() => invoke(urls, "revokeObjectURL", [url])),
      arg(0),
    ])
  }
  append(prop(f.doc, "body"), a)
  let _ : Value = @js.Error_::wrap(() => call(a, "click", []))
  f.status(
    "REQUEST download prepared. A trusted operator must separately check policy and obtain named approval. Nothing was published or executed.",
  )
}

///|
pub fn mount(doc : Value, platform : Value) -> Value {
  let entries : FixedArray[Value] = []
  let f : Form = {
    doc,
    platform: if absent(platform) {
      obj()
    } else {
      platform
    },
    inputs: obj(),
    arguments: arg(entries),
    template: null,
    preview: None,
    epoch: 0,
  }
  listen(f.el("template-file"), "change", () => {
    f.discard()
    f.status("File selected. Click Open template to read it locally.")
  })
  invoke(f.el("open"), "addEventListener", [
    arg("click"),
    arg(() => task(() => f.open())),
  ])
  f.button("add-argument", () => {
    f.add("")
    f.invalidate()
  })
  f.button("preview", () => {
    let s = serialize(f.current())
    f.preview = Some(s)
    set(f.el("preview-json"), "textContent", s)
    set(f.el("download"), "disabled", false)
    f.status(
      "Exact REQUEST preview ready. This is not approval, a published grant, or an enforcement check.",
    )
  })
  f.button("download", () => f.download())
  f.button("reset", () => {
    require(f.template != null, "Open a template first")
    f.epoch += 1
    f.render()
    f.status("Restored the opened template. Preview again before downloading.")
  })
  f.button("cancel", () => {
    f.discard()
    set(f.el("template-file"), "value", "")
    f.status(
      "Canceled. Template and preview cleared from this page. Existing downloaded files are unchanged.",
    )
  })
  f.discard()
  set(f.el("template-file"), "value", "")
  let result = obj()
  set(result, "current", () => {
    json(f.current()) catch {
      e => abort(message(e))
    }
  })
  set(result, "inputs", f.inputs)
  set(result, "argInputs", f.arguments)
  result
}
