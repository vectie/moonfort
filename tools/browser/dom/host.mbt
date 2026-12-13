///|
using @js {type Value}

///|
pub fn[T] arg(v : T) -> Value {
  Value::cast_from(v)
}

///|
pub fn prop(v : Value, key : String) -> Value {
  v.get_with_string(key)
}

///|
pub fn global(key : String) -> Value {
  prop(@js.globalThis, key)
}

///|
pub fn call(v : Value, key : String, args : FixedArray[Value]) -> Value {
  v.apply_with_string(key, args)
}

///|
pub fn invoke(v : Value, key : String, args : FixedArray[Value]) -> Unit {
  ignore(call(v, key, args))
}

///|
pub fn[T] set(v : Value, key : String, x : T) -> Unit {
  v.set_with_string(key, x)
}

///|
pub fn absent(v : Value) -> Bool {
  v.is_null() || v.is_undefined()
}

///|
pub fn text(v : Value) -> String {
  if v.is_string() {
    v.cast()
  } else {
    ""
  }
}

///|
pub fn obj() -> Value {
  @js.Object::new().to_value()
}

///|
pub fn el(id : String) -> Value {
  call(global("document"), "getElementById", [arg(id)])
}

///|
pub fn content(id : String, s : String) -> Unit {
  set(el(id), "textContent", s)
}

///|
pub fn node(tag : String, label? : String) -> Value {
  let v = call(global("document"), "createElement", [arg(tag)])
  if label is Some(s) {
    set(v, "textContent", s)
  }
  v
}

///|
pub fn value(v : Value) -> String {
  text(prop(v, "value"))
}

///|
pub fn input(id : String) -> String {
  value(el(id))
}

///|
pub fn append(parent : Value, v : Value) -> Unit {
  invoke(parent, "append", [v])
}

///|
pub fn clear(v : Value) -> Unit {
  invoke(v, "replaceChildren", [])
}

///|
pub fn child(v : Value, i : Int32) -> Value {
  prop(v, "children").get_with_index(i)
}

///|
pub fn children(v : Value) -> Array[Value] {
  let items = prop(v, "children")
  Array::makei(items.get_with_string("length"), i => items.get_with_index(i))
}

///|
pub fn get(j : Json, key : String) -> Json {
  if j is Object(o) {
    o.get(key).unwrap_or(null)
  } else {
    null
  }
}

///|
pub fn str(j : Json) -> String {
  if j is String(s) {
    s
  } else {
    ""
  }
}

///|
pub fn field(j : Json, key : String) -> String {
  str(get(j, key))
}

///|
pub fn number(j : Json) -> Int32 {
  if j is Number(n, ..) {
    n.to_int()
  } else {
    0
  }
}

///|
pub fn items(j : Json) -> Array[Json] {
  if j is Array(a) {
    a
  } else {
    []
  }
}

///|
pub fn array(j : Json, key : String) -> Array[Json] {
  items(get(j, key))
}

///|
pub fn merge(j : Json, v : Json) -> Json {
  let out : Map[String, Json] = Map([])
  for x in [j, v] {
    if x is Object(o) {
      for k, item in o {
        out[k] = item
      }
    }
  }
  Json::object(out)
}

///|
pub fn require(ok : Bool, message : String) -> Unit raise {
  guard ok else { fail(message) }
}

///|
pub fn message(e : Error) -> String {
  match e {
    Failure(msg) => msg
    _ => e.to_string()
  }
}

///|
pub async fn wait(v : Value) -> Value {
  let p : @js.Promise[Value] = v.cast()
  p.wait()
}

///|
pub fn task(f : async () -> Unit) -> Value {
  arg(@js.Promise::from_async(f))
}

///|
pub fn on_async(v : Value, key : String, f : async () -> Unit) -> Unit {
  set(v, key, () => task(f))
}

///|
pub fn disabled(id : String, b : Bool) -> Unit {
  set(el(id), "disabled", b)
}

///|
pub fn json(j : Json) -> Value {
  call(global("JSON"), "parse", [arg(j.stringify())])
}

///|
pub fn pretty(j : Json) -> String {
  call(global("JSON"), "stringify", [json(j), arg(0), arg(2)]).cast()
}
