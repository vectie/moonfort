///|
#export_name("requestAuthoringRuntime")
pub fn runtime() -> @js.Value {
  @form.runtime()
}

///|
let page : String = "__MOONFORT_PAGE__"

///|
#export_name("generateHtml")
pub fn html() -> String {
  page
}

///|
fn init {
  let process = @dom.global("process")
  if @dom.absent(process) {
    return
  }
  let args = @dom.prop(process, "argv")
  let script = @dom.text(args.get_with_index(1))
  if !script.has_suffix("/grant-request-form.mjs") {
    return
  }
  let n : Int32 = args.get_with_string("length")
  if n != 2 {
    @dom.invoke(@dom.prop(process, "stderr"), "write", [
      @dom.arg(
        "Usage: node tools/grant-request-form.mjs > /private/path/grant-request-form.html\n",
      ),
    ])
    @dom.set(process, "exitCode", 2)
  } else {
    @dom.invoke(@dom.prop(process, "stdout"), "write", [@dom.arg(html())])
  }
}
