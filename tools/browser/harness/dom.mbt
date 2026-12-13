///|
using @js {type Value}

///|
using @dom {
  arg,
  prop,
  global,
  call,
  invoke,
  set,
  absent,
  text,
  obj,
  children,
  value,
  wait,
  json,
}

///|
pub struct Browser {
  context : Value
  nodes : Value
  body : Value
  downloads : Array[(String, Value)]
  timers : Array[Value]
  revoked : Array[String]
}

///|
pub fn argv(i : Int32) -> String {
  text(prop(global("process"), "argv").get_with_index(i))
}

///|
pub fn read(path : String) -> String {
  text(call(@js.require("node:fs"), "readFileSync", [arg(path), arg("utf8")]))
}

///|
pub fn Browser::el(b : Browser, id : String) -> Value {
  let v = prop(b.nodes, id)
  guard !absent(v) else { abort("No such element " + id) }
  v
}

///|
pub fn label(v : Value) -> String {
  text(prop(v, "textContent"))
}

///|
pub fn Browser::content(b : Browser, id : String) -> String {
  label(b.el(id))
}

///|
pub fn Browser::input(b : Browser, id : String, s : String) -> Unit {
  set(b.el(id), "value", s)
}

///|
pub fn Browser::require_text(
  b : Browser,
  id : String,
  s : String,
) -> Unit raise {
  let result = b.content(id)
  assert_true(result.contains(s), msg=id + " expected " + s + " in " + result)
}

///|
pub fn Browser::disabled(b : Browser, id : String) -> Bool {
  prop(b.el(id), "disabled").cast()
}

///|
pub fn Browser::start(
  b : Browser,
  id : String,
  event~ : String = "onclick",
) -> Value {
  call(b.el(id), event, [])
}

///|
pub async fn fire(v : Value, event~ : String = "onclick") -> Unit {
  let result = call(v, event, [])
  if !absent(result) && !absent(prop(result, "then")) {
    ignore(wait(result))
  }
}

///|
pub async fn Browser::click(
  b : Browser,
  id : String,
  event~ : String = "onclick",
) -> Unit {
  fire(b.el(id), event~)
}

///|
pub async fn Browser::download(
  b : Browser,
  id : String,
  name : String,
) -> String {
  let n = b.downloads.length()
  b.click(id)
  assert_eq(b.downloads.length(), n + 1, msg=b.content("status"))
  let (file, blob) = b.downloads[n]
  assert_eq(file, name)
  assert_true(children(b.body).is_empty())
  text(wait(call(blob, "text", [])))
}

///|
pub fn Browser::finish(b : Browser) -> Unit raise {
  assert_eq(b.downloads.length(), b.timers.length())
  for cb in b.timers {
    invoke(cb, "call", [])
  }
  assert_eq(b.revoked.length(), b.downloads.length())
}

///|
pub fn Browser::load(b : Browser, script : String) -> Unit {
  let vm = @js.require("node:vm")
  let context = call(vm, "createContext", [b.context])
  invoke(vm, "runInContext", [arg(script), context, json({ "timeout": 5000 })])
}

///|
pub fn create(html : String) -> Browser {
  let blobs : Map[String, Value] = Map([])
  let downloads = []
  fn node(tag : String) -> Value {
    let e = obj()
    set(e, "tagName", tag)
    set(e, "textContent", "")
    set(e, "disabled", false)
    set(e, "files", json([]))
    set(e, "children", json([]))
    set(e, "attributes", obj())
    let raw = Ref("")
    let descriptor = obj()
    set(descriptor, "get", fn() -> String {
      if raw.val == "" && tag == "select" && children(e).length() > 0 {
        value(children(e)[0])
      } else {
        raw.val
      }
    })
    set(descriptor, "set", fn(s : String) {
      raw.val = if tag == "input" && text(prop(e, "type")) == "text" {
        s.replace_all(old="\r", new="").replace_all(old="\n", new="")
      } else {
        s
      }
    })
    invoke(global("Object"), "defineProperty", [e, arg("value"), descriptor])
    set(e, "setAttribute", fn(k : String, v : String) {
      set(prop(e, "attributes"), k, v)
    })
    set(e, "addEventListener", fn(k : String, f : Value) { set(e, "on" + k, f) })
    set(e, "append", fn(child : Value) {
      set(child, "parent", e)
      invoke(prop(e, "children"), "push", [child])
    })
    set(e, "replaceChildren", fn() {
      set(e, "children", json([]))
      raw.val = ""
    })
    set(e, "remove", fn() {
      let parent = prop(e, "parent")
      if !absent(parent) {
        let list = prop(parent, "children")
        let i : Int32 = call(list, "indexOf", [e]).cast()
        if i >= 0 {
          invoke(list, "splice", [arg(i), arg(1)])
        }
        set(e, "parent", json(null))
      }
    })
    set(e, "click", fn() {
      if tag == "a" {
        downloads.push(
          (text(prop(e, "download")), blobs[text(prop(e, "href"))]),
        )
      }
    })
    e
  }
  let doc = obj()
  let body = node("body")
  let context = obj()
  let nodes = obj()
  let timers = []
  let revoked = []
  let b : Browser = { context, nodes, body, downloads, timers, revoked, }
  let re : Value = global("RegExp").new([
    arg("<(\\w+)[^>]*\\bid=\"([^\"]+)\""),
    arg("g"),
  ])
  while true {
    let m = call(re, "exec", [arg(html)])
    if absent(m) {
      break
    }
    set(nodes, text(m.get_with_index(2)), node(text(m.get_with_index(1))))
  }
  set(doc, "body", body)
  set(doc, "getElementById", fn(id : String) { b.el(id) })
  set(doc, "createElement", node)
  set(context, "document", doc)
  for k in ["Blob", "TextDecoder", "TextEncoder", "console", "structuredClone"] {
    set(context, k, global(k))
  }
  let urls = obj()
  set(urls, "createObjectURL", fn(blob : Value) -> String {
    let id = "blob:test-" + blobs.length().to_string()
    blobs[id] = blob
    id
  })
  set(urls, "revokeObjectURL", fn(id : String) { revoked.push(id) })
  set(context, "URL", urls)
  set(context, "setTimeout", fn(cb : Value) { timers.push(cb) })
  b
}

///|
pub fn resolved(v : Value) -> Value {
  call(global("Promise"), "resolve", [v])
}

///|
pub fn rejected(s : String) -> Value {
  let err : Value = global("Error").new([arg(s)])
  call(global("Promise"), "reject", [err])
}

///|
pub fn deferred() -> (Value, (Value) -> Unit) {
  let callback = Ref(global("undefined"))
  let promise : Value = global("Promise").new([
    arg(fn(resolve : Value) { callback.val = resolve }),
  ])
  (promise, fn(v) { invoke(callback.val, "call", [global("undefined"), v]) })
}

///|
pub fn blob(s : String) -> Value {
  let parts : FixedArray[Value] = [arg(s)]
  global("Blob").new([arg(parts)])
}

///|
pub fn finish_run(f : async () -> Unit) -> Unit {
  ignore(
    @dom.task(() => {
      f() catch {
        e => {
          println(e)
          set(global("process"), "exitCode", 1)
        }
      }
    }),
  )
}
