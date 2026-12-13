// Generated from MoonBit in tools/browser/grant_test. See tools/browser/README.md.
(() => {
  var $reinterpret_view = new DataView(new ArrayBuffer(8));
  function $i64_reinterpret_f64(a) {
    $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
    return $reinterpret_view.getFloat64(0, false);
  }
  function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
    this.mantissa_bits = param0;
    this.exponent_bits = param1;
    this.bias = param2;
  }
  function _M0DTPC14json4Json4Null() {}
  _M0DTPC14json4Json4Null.prototype.$tag = 0;
  var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
  function _M0DTPC14json4Json4True() {}
  _M0DTPC14json4Json4True.prototype.$tag = 1;
  var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
  function _M0DTPC14json4Json5False() {}
  _M0DTPC14json4Json5False.prototype.$tag = 2;
  var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
  function _M0DTPC14json4Json6Number(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json4Json6Number.prototype.$tag = 3;
  function _M0DTPC14json4Json6String(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json6String.prototype.$tag = 4;
  function _M0DTPC14json4Json5Array(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json5Array.prototype.$tag = 5;
  function _M0DTPC14json4Json6Object(param0) {
    this._0 = param0;
  }
  _M0DTPC14json4Json6Object.prototype.$tag = 6;
  function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
    this.coro_id = param0;
    this.curr_coro = param1;
    this.run_later = param2;
    this.all_coros = param3;
  }
  function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPC16string10StringView(param0, param1, param2) {
    this.str = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function $oob() {
    throw new Error("Index out of bounds");
  }
  class $PanicError extends Error {}
  function $panic(message) {
    throw new $PanicError(message);
  }
  function _M0TPB13StringBuilder(param0) {
    this.val = param0;
  }
  var _M0FPB12random__seed = () => {
    const cryptoObj = globalThis.crypto;
    if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
      try {
        const array = new Uint32Array(1);
        cryptoObj.getRandomValues(array);
        return array[0] | 0; // Convert to signed 32
      } catch (_) {
        // The host refuses Web Crypto here, e.g. Workers at module load
      }
    }
    return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
  };
  function _M0TPB6Hasher(param0) {
    this.acc = param0;
  }
  var _M0FPB19int__to__string__js = (x, radix) => {
    return x.toString(radix);
  };
  var _M0FPB20uint__to__string__js = (x, radix) => {
    return (x >>> 0).toString(radix);
  };
  var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
  function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
  _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 8;
  var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
  function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 7;
  function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 6;
  function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
  _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 5;
  var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
  function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 4;
  function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 3;
  function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 2;
  function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
  _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
  function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
    this._0 = param0;
  }
  _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function _M0TPB4IterGcE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  function _M0TPB9ArrayViewGkE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function $makebytes(a, b) {
    const arr = new Uint8Array(a);
    if (b !== 0) {
      arr.fill(b);
    }
    return arr;
  }
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
  }
  var _M0FPB13js__index__of = (s, start, end, p) => {
    if (end - start < p.length) return -1;
    if (end === s.length) return s.indexOf(p, start);
    const i = s.substring(start, end).indexOf(p);
    return i < 0 ? i : start + i;
  };
  var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
  var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
  function _M0TPB5ArrayGRPC16string10StringViewE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
    this.val = param0;
  }
  function _M0TPB9ArrayViewGsE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGRPC15debug13ContentParensE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGsE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
    this.value = param5;
  }
  function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
    this.val = param0;
  }
  function _M0TPB9ArrayViewGRPC16string10StringViewE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPC15float17FloatingDecimal32(param0, param1) {
    this.mantissa = param0;
    this.exponent = param1;
  }
  function $i32_reinterpret_f32(a) {
    $reinterpret_view.setFloat32(0, a, true);
    return $reinterpret_view.getInt32(0, true);
  }
  function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
    this.exponent = param0;
    this.mantissa = param1;
    this.negative = param2;
    this.many_digits = param3;
  }
  function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function $i64_clz(a) {
    a = BigInt.asUintN(64, a);
    if (a === 0n) return 64;
    const hi = Number(a >> 32n);
    if (hi !== 0) {
      return Math.clz32(hi);
    }
    return 32 + Math.clz32(Number(a & 0xffffffffn));
  }
  function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
    this.lo = param0;
    this.hi = param1;
  }
  function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
    this.digits = param0;
    this.digits_num = param1;
    this.decimal_point = param2;
    this.negative = param3;
    this.truncated = param4;
    this.overflowed = param5;
  }
  function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function $f64_convert_i64_u(a) {
    return Number(a);
  }
  function _M0DTPC16option6OptionGdE4None() {}
  _M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
  function _M0DTPC16option6OptionGdE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
  function _M0TPC14json8Position(param0, param1) {
    this.line = param0;
    this.column = param1;
  }
  function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function $f64_convert_i64(a) {
    return Number(BigInt.asIntN(64, a));
  }
  function _M0TPC14json11LexedNumber(param0, param1) {
    this.repr = param0;
    this.value = param1;
  }
  function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
    this.negative = param0;
    this.is_integer = param1;
    this.mantissa = param2;
    this.exponent = param3;
    this.many_digits = param4;
  }
  function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
    this.offset = param0;
    this.input = param1;
    this.end_offset = param2;
    this.reject_duplicate_keys = param3;
    this.preserve_number_repr = param4;
  }
  function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
  function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC14json11ParserStack9Outermost() {}
  _M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
  var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
  function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
  function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
  function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC14json10WriteFrame5Array(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
  function _M0DTPC14json10WriteFrame6Object(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
  function _M0TPB5ArrayGRPC15debug4ReprE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC15debug4Repr7UnitLit() {}
  _M0DTPC15debug4Repr7UnitLit.prototype.$tag = 0;
  function _M0DTPC15debug4Repr7Integer(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr7Integer.prototype.$tag = 1;
  function _M0DTPC15debug4Repr9DoubleLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr9DoubleLit.prototype.$tag = 2;
  function _M0DTPC15debug4Repr8FloatLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr8FloatLit.prototype.$tag = 3;
  function _M0DTPC15debug4Repr7BoolLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr7BoolLit.prototype.$tag = 4;
  function _M0DTPC15debug4Repr7CharLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr7CharLit.prototype.$tag = 5;
  function _M0DTPC15debug4Repr9StringLit(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr9StringLit.prototype.$tag = 6;
  function _M0DTPC15debug4Repr5Tuple(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr5Tuple.prototype.$tag = 7;
  function _M0DTPC15debug4Repr5Array(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr5Array.prototype.$tag = 8;
  function _M0DTPC15debug4Repr6Record(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr6Record.prototype.$tag = 9;
  function _M0DTPC15debug4Repr4Enum(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr4Enum.prototype.$tag = 10;
  function _M0DTPC15debug4Repr3Map(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr3Map.prototype.$tag = 11;
  function _M0DTPC15debug4Repr11RecordField(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr11RecordField.prototype.$tag = 12;
  function _M0DTPC15debug4Repr14EnumLabeledArg(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr14EnumLabeledArg.prototype.$tag = 13;
  function _M0DTPC15debug4Repr6Opaque(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr6Opaque.prototype.$tag = 14;
  function _M0DTPC15debug4Repr7Literal(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug4Repr7Literal.prototype.$tag = 15;
  function _M0DTPC15debug4Repr8MapEntry(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug4Repr8MapEntry.prototype.$tag = 16;
  function _M0DTPC15debug4Repr7Omitted() {}
  _M0DTPC15debug4Repr7Omitted.prototype.$tag = 17;
  var _M0DTPC15debug4Repr7Omitted__ = new _M0DTPC15debug4Repr7Omitted();
  function _M0TPC15debug13ContentParens(param0, param1) {
    this.size = param0;
    this.lines = param1;
  }
  function _M0TPC15debug7Content(param0, param1, param2) {
    this.size = param0;
    this.lines = param1;
    this.needs_parens = param2;
  }
  function _M0TPB5ArrayGUOsRPC15debug4ReprEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPB5ArrayGRPC15debug9ReprDeltaE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0DTPC15debug9ReprDelta4Same(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug9ReprDelta4Same.prototype.$tag = 0;
  function _M0DTPC15debug9ReprDelta9Different(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC15debug9ReprDelta9Different.prototype.$tag = 1;
  function _M0DTPC15debug9ReprDelta6Extra1(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug9ReprDelta6Extra1.prototype.$tag = 2;
  function _M0DTPC15debug9ReprDelta6Extra2(param0) {
    this._0 = param0;
  }
  _M0DTPC15debug9ReprDelta6Extra2.prototype.$tag = 3;
  function _M0TPB5ArrayGURPC15debug4ReprRPC15debug4ReprEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
    this.buf = param0;
    this.len = param1;
    this.head = param2;
  }
  function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
  }
  function _M0TPB8MutLocalGORPC13set5EntryGRPC35async8internal9coroutine9CoroutineEE(param0) {
    this.val = param0;
  }
  function _M0DTPC35async8internal9coroutine5State4Done() {}
  _M0DTPC35async8internal9coroutine5State4Done.prototype.$tag = 0;
  var _M0DTPC35async8internal9coroutine5State4Done__ = new _M0DTPC35async8internal9coroutine5State4Done();
  function _M0DTPC35async8internal9coroutine5State4Fail(param0) {
    this._0 = param0;
  }
  _M0DTPC35async8internal9coroutine5State4Fail.prototype.$tag = 1;
  function _M0DTPC35async8internal9coroutine5State9Cancelled() {}
  _M0DTPC35async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
  var _M0DTPC35async8internal9coroutine5State9Cancelled__ = new _M0DTPC35async8internal9coroutine5State9Cancelled();
  function _M0DTPC35async8internal9coroutine5State7Running() {}
  _M0DTPC35async8internal9coroutine5State7Running.prototype.$tag = 3;
  var _M0DTPC35async8internal9coroutine5State7Running__ = new _M0DTPC35async8internal9coroutine5State7Running();
  function _M0DTPC35async8internal9coroutine5State7Suspend(param0) {
    this._0 = param0;
  }
  _M0DTPC35async8internal9coroutine5State7Suspend.prototype.$tag = 4;
  function _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
  function _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
  function _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
  function _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
  function _M0TPC35async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
    this.coro_id = param0;
    this.state = param1;
    this.shielded = param2;
    this.cancelled = param3;
    this.ready = param4;
    this.downstream = param5;
    this.loc = param6;
  }
  function _M0TPC13ref3RefGsE(param0) {
    this.val = param0;
  }
  function _M0TPC13ref3RefGiE(param0) {
    this.val = param0;
  }
  function _M0TPC13ref3RefGdE(param0) {
    this.val = param0;
  }
  function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
    this.val = param0;
  }
  var _M0FPC35async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
  function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTPC15async48_24moonbitlang_2fcore_2fasync_2erun__async__mainL5StateS107912_2atry_2f563(param0) {
    this._0 = param0;
  }
  _M0DTPC15async48_24moonbitlang_2fcore_2fasync_2erun__async__mainL5StateS107912_2atry_2f563.prototype.$tag = 0;
  function _M0DTP411moonbitlang5async8internal9coroutine5State4Done() {}
  _M0DTP411moonbitlang5async8internal9coroutine5State4Done.prototype.$tag = 0;
  function _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine5State4Fail.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled() {}
  _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
  function _M0DTP411moonbitlang5async8internal9coroutine5State7Running() {}
  _M0DTP411moonbitlang5async8internal9coroutine5State7Running.prototype.$tag = 3;
  var _M0DTP411moonbitlang5async8internal9coroutine5State7Running__ = new _M0DTP411moonbitlang5async8internal9coroutine5State7Running();
  function _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend.prototype.$tag = 4;
  function _M0DTPC16result6ResultGOuRPB9CancelledE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPB9CancelledE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOuRPB9CancelledE2Ok.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0.prototype.$tag = 0;
  function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(param0) {
    this._0 = param0;
  }
  _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167.prototype.$tag = 0;
  function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162.prototype.$tag = 1;
  function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2.prototype.$tag = 2;
  var _M0FP411moonbitlang5async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
  var _M0MP311moonbitlang5async9js__async15AbortController5abort = (controller) => controller.abort();
  var _M0MP311moonbitlang5async9js__async7JsValue4then = (p, resolve, reject) => p.then(resolve, reject);
  function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94.prototype.$tag = 0;
  function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
  function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95.prototype.$tag = 2;
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
  function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
  function _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
    this.coro = param0;
    this.ret = param1;
    this.err = param2;
  }
  var _M0MP311moonbitlang5async9js__async7JsValue10to__string = (v) => v.toString();
  var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
  var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
  var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
  var _M0FP319moonbit_2dcommunity7rabbita2js12require__ffi = (path) => require(path);
  function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None() {}
  _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None.prototype.$tag = 0;
  var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None();
  function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some(param0) {
    this._0 = param0;
  }
  _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some.prototype.$tag = 1;
  function _M0DTP36vectie18moonfort_2dbrowser7harness55_24vectie_2fmoonfort_2dbrowser_2fharness_2efire_2einnerL5StateS1298State__0(param0) {
    this._0 = param0;
  }
  _M0DTP36vectie18moonfort_2dbrowser7harness55_24vectie_2fmoonfort_2dbrowser_2fharness_2efire_2einnerL5StateS1298State__0.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOsRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOsRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGOsRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGOsRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTP36vectie18moonfort_2dbrowser7harness64_40vectie_2fmoonfort_2dbrowser_2fharness_2eBrowser_3a_3adownloadL5StateS1588State__0(param0) {
    this._0 = param0;
  }
  _M0DTP36vectie18moonfort_2dbrowser7harness64_40vectie_2fmoonfort_2dbrowser_2fharness_2eBrowser_3a_3adownloadL5StateS1588State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moonfort_2dbrowser7harness64_40vectie_2fmoonfort_2dbrowser_2fharness_2eBrowser_3a_3adownloadL5StateS1588State__1(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser7harness64_40vectie_2fmoonfort_2dbrowser_2fharness_2eBrowser_3a_3adownloadL5StateS1588State__1.prototype.$tag = 1;
  function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
    this.buf = param0;
    this.start = param1;
    this.end = param2;
  }
  function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function _M0TP36vectie18moonfort_2dbrowser7harness7Browser(param0, param1, param2, param3, param4, param5) {
    this.context = param0;
    this.nodes = param1;
    this.body = param2;
    this.downloads = param3;
    this.timers = param4;
    this.revoked = param5;
  }
  function $i64_trunc_f64(a) {
    if (Number.isNaN(a)) return 0n;
    if (a >= 9223372036854775807) return 9223372036854775807n;
    if (a <= -9223372036854775808) return 9223372036854775808n;
    return BigInt.asUintN(64, BigInt(Math.trunc(a)));
  }
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test51_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eopenL5StateS3738State__0(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test51_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eopenL5StateS3738State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2epreviewL5StateS3908State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2epreviewL5StateS3908State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__0(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__1(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__2(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__3(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__4(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__4.prototype.$tag = 4;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__5(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__5.prototype.$tag = 5;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__6(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__6.prototype.$tag = 6;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__7(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__7.prototype.$tag = 7;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__8(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__8.prototype.$tag = 8;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__9(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__9.prototype.$tag = 9;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__10(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__10.prototype.$tag = 10;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__11(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__11.prototype.$tag = 11;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__12(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__12.prototype.$tag = 12;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__13(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__13.prototype.$tag = 13;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__14(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__14.prototype.$tag = 14;
  function _M0DTPC16result6ResultGRP36vectie18moonfort_2dbrowser7harness7BrowserRPC15error5ErrorE3Err(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP36vectie18moonfort_2dbrowser7harness7BrowserRPC15error5ErrorE3Err.prototype.$tag = 0;
  function _M0DTPC16result6ResultGRP36vectie18moonfort_2dbrowser7harness7BrowserRPC15error5ErrorE2Ok(param0) {
    this._0 = param0;
  }
  _M0DTPC16result6ResultGRP36vectie18moonfort_2dbrowser7harness7BrowserRPC15error5ErrorE2Ok.prototype.$tag = 1;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eblockedL5StateS6298State__0(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eblockedL5StateS6298State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__0(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__1(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__2(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__3(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__4(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__4.prototype.$tag = 4;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__5(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__5.prototype.$tag = 5;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__6(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__6.prototype.$tag = 6;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__7(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__7.prototype.$tag = 7;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__8(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__8.prototype.$tag = 8;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__9(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__9.prototype.$tag = 9;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__10(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__10.prototype.$tag = 10;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__11(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__11.prototype.$tag = 11;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__12(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__12.prototype.$tag = 12;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__13(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__13.prototype.$tag = 13;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__14(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__14.prototype.$tag = 14;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__15(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__15.prototype.$tag = 15;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__16(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__16.prototype.$tag = 16;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__17(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__17.prototype.$tag = 17;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__18(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__18.prototype.$tag = 18;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__19(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__19.prototype.$tag = 19;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__20(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__20.prototype.$tag = 20;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__21(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__21.prototype.$tag = 21;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__22(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__22.prototype.$tag = 22;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__23(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__23.prototype.$tag = 23;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__24(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__24.prototype.$tag = 24;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__25(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__25.prototype.$tag = 25;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__26(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__26.prototype.$tag = 26;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__27(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__27.prototype.$tag = 27;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__28(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__28.prototype.$tag = 28;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__29(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__29.prototype.$tag = 29;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__30(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__30.prototype.$tag = 30;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__31(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__31.prototype.$tag = 31;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__32(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__32.prototype.$tag = 32;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__33(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__33.prototype.$tag = 33;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__34(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__34.prototype.$tag = 34;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__35(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__35.prototype.$tag = 35;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__36(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__36.prototype.$tag = 36;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__37(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__37.prototype.$tag = 37;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__38(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__38.prototype.$tag = 38;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__39(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__39.prototype.$tag = 39;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__40(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__40.prototype.$tag = 40;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__41(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__41.prototype.$tag = 41;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__42(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__42.prototype.$tag = 42;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__43(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__43.prototype.$tag = 43;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__44(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__44.prototype.$tag = 44;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__45(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__45.prototype.$tag = 45;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__46(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__46.prototype.$tag = 46;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__47(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__47.prototype.$tag = 47;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__48(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__48.prototype.$tag = 48;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__49(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
    this._9 = param9;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__49.prototype.$tag = 49;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__50(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__50.prototype.$tag = 50;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__51(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__51.prototype.$tag = 51;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__52(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__52.prototype.$tag = 52;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__53(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__53.prototype.$tag = 53;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__54(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__54.prototype.$tag = 54;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__55(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__55.prototype.$tag = 55;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__56(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__56.prototype.$tag = 56;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__57(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__57.prototype.$tag = 57;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__58(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__58.prototype.$tag = 58;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__59(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__59.prototype.$tag = 59;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__60(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__60.prototype.$tag = 60;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__0(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__0.prototype.$tag = 0;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__1(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__1.prototype.$tag = 1;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__2(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__2.prototype.$tag = 2;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__3(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__3.prototype.$tag = 3;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__4(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__4.prototype.$tag = 4;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__5(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__5.prototype.$tag = 5;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__6(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__6.prototype.$tag = 6;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__7(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__7.prototype.$tag = 7;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__8(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__8.prototype.$tag = 8;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__9(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__9.prototype.$tag = 9;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__10(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__10.prototype.$tag = 10;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__11(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__11.prototype.$tag = 11;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__12.prototype.$tag = 12;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__13(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__13.prototype.$tag = 13;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__14(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__14.prototype.$tag = 14;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__15(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__15.prototype.$tag = 15;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__16(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__16.prototype.$tag = 16;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__17(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__17.prototype.$tag = 17;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__18(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__18.prototype.$tag = 18;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__19(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__19.prototype.$tag = 19;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__20(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__20.prototype.$tag = 20;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__21(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__21.prototype.$tag = 21;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__22(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__22.prototype.$tag = 22;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__23(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__23.prototype.$tag = 23;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__24(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__24.prototype.$tag = 24;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__25(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__25.prototype.$tag = 25;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__26(param0, param1, param2, param3, param4, param5, param6) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__26.prototype.$tag = 26;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__27(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__27.prototype.$tag = 27;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__28(param0, param1, param2, param3, param4, param5) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__28.prototype.$tag = 28;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__29(param0, param1, param2, param3, param4, param5, param6, param7) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__29.prototype.$tag = 29;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__30(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__30.prototype.$tag = 30;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__31(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__31.prototype.$tag = 31;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__32(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__32.prototype.$tag = 32;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__33(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
    this._9 = param9;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__33.prototype.$tag = 33;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__34(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
    this._9 = param9;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__34.prototype.$tag = 34;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__35(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
    this._5 = param5;
    this._6 = param6;
    this._7 = param7;
    this._8 = param8;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__35.prototype.$tag = 35;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__36(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__36.prototype.$tag = 36;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__37(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__37.prototype.$tag = 37;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__38(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__38.prototype.$tag = 38;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__39(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__39.prototype.$tag = 39;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__40(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__40.prototype.$tag = 40;
  function _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__41(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__41.prototype.$tag = 41;
  var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
  var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
  var _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGiE, method_1: _M0IPC13int3IntPB4Show10to__string };
  function _M0FP15Error22_2ato__string__default(_e) {
    return _M0FP15Error10_2amethods[_e.$tag]._0;
  }
  function _M0FP15Error10to__string(_e) {
    const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
    return _f(_e);
  }
  var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE };
  var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
  var _M0FP15Error13_2amethods__2 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
  var _M0FP15Error13_2amethods__3 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
  var _M0FP15Error13_2amethods__4 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
  var _M0FP15Error13_2amethods__5 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
  var _M0FP15Error13_2amethods__6 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
  var _M0FP15Error13_2amethods__7 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE };
  var _M0FP15Error13_2amethods__8 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
  var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3, _M0FP15Error13_2amethods__4, _M0FP15Error13_2amethods__5, _M0FP15Error13_2amethods__6, _M0FP15Error13_2amethods__7, _M0FP15Error13_2amethods__8];
  var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
  var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
  var _M0MPB4Iter4nextN6constrS455GUsRPC14json4JsonEE = 0;
  var _M0MPB4Iter4nextN6constrS456GUsRPC14json4JsonEE = 0;
  var _M0MPB4Iter4nextN6constrS471GcE = 0;
  var _M0MPB4Iter4nextN6constrS472GcE = 0;
  var _M0MPB4Iter4IterN6constrS515GUsRPC14json4JsonEE = 0;
  var _M0MPB4Iter4IterN6constrS527GcE = 0;
  var _M0FPC15float25f2s__pow5__inv__split__hi = [2305843009213693952n, 1844674407370955161n, 1475739525896764129n, 1180591620717411303n, 1888946593147858085n, 1511157274518286468n, 1208925819614629174n, 1934281311383406679n, 1547425049106725343n, 1237940039285380274n, 1980704062856608439n, 1584563250285286751n, 1267650600228229401n, 2028240960365167042n, 1622592768292133633n, 1298074214633706907n, 2076918743413931051n, 1661534994731144841n, 1329227995784915872n, 2126764793255865396n, 1701411834604692317n, 1361129467683753853n, 2177807148294006166n, 1742245718635204932n, 1393796574908163946n, 2230074519853062314n, 1784059615882449851n, 1427247692705959881n, 2283596308329535809n, 1826877046663628647n, 1461501637330902918n];
  var _M0FPC15float20f2s__pow5__split__hi = [1152921504606846976n, 1441151880758558720n, 1801439850948198400n, 2251799813685248000n, 1407374883553280000n, 1759218604441600000n, 2199023255552000000n, 1374389534720000000n, 1717986918400000000n, 2147483648000000000n, 1342177280000000000n, 1677721600000000000n, 2097152000000000000n, 1310720000000000000n, 1638400000000000000n, 2048000000000000000n, 1280000000000000000n, 1600000000000000000n, 2000000000000000000n, 1250000000000000000n, 1562500000000000000n, 1953125000000000000n, 1220703125000000000n, 1525878906250000000n, 1907348632812500000n, 1192092895507812500n, 1490116119384765625n, 1862645149230957031n, 1164153218269348144n, 1455191522836685180n, 1818989403545856475n, 2273736754432320594n, 1421085471520200371n, 1776356839400250464n, 2220446049250313080n, 1387778780781445675n, 1734723475976807094n, 2168404344971008868n, 1355252715606880542n, 1694065894508600678n, 2117582368135750847n, 1323488980084844279n, 1654361225106055349n, 2067951531382569187n, 1292469707114105741n, 1615587133892632177n, 2019483917365790221n, 1262177448353618888n];
  var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
  var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
  var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
  var _M0FPC28internal7strconv15range__err__str = "value out of range";
  var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
  var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
  var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
  var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
  var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
  var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
  var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
  var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
  var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1738 = { _0: 0, _1: "" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1739 = { _0: 1, _1: "5" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1740 = { _0: 1, _1: "25" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1741 = { _0: 1, _1: "125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1742 = { _0: 2, _1: "625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1743 = { _0: 2, _1: "3125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1744 = { _0: 2, _1: "15625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1745 = { _0: 3, _1: "78125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1746 = { _0: 3, _1: "390625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1747 = { _0: 3, _1: "1953125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1748 = { _0: 4, _1: "9765625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1749 = { _0: 4, _1: "48828125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1750 = { _0: 4, _1: "244140625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1751 = { _0: 4, _1: "1220703125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1752 = { _0: 5, _1: "6103515625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1753 = { _0: 5, _1: "30517578125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1754 = { _0: 5, _1: "152587890625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1755 = { _0: 6, _1: "762939453125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1756 = { _0: 6, _1: "3814697265625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1757 = { _0: 6, _1: "19073486328125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1758 = { _0: 7, _1: "95367431640625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1759 = { _0: 7, _1: "476837158203125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1760 = { _0: 7, _1: "2384185791015625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1761 = { _0: 7, _1: "11920928955078125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1762 = { _0: 8, _1: "59604644775390625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1763 = { _0: 8, _1: "298023223876953125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1764 = { _0: 8, _1: "1490116119384765625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1765 = { _0: 9, _1: "7450580596923828125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1766 = { _0: 9, _1: "37252902984619140625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1767 = { _0: 9, _1: "186264514923095703125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1768 = { _0: 10, _1: "931322574615478515625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1769 = { _0: 10, _1: "4656612873077392578125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1770 = { _0: 10, _1: "23283064365386962890625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1771 = { _0: 10, _1: "116415321826934814453125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1772 = { _0: 11, _1: "582076609134674072265625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1773 = { _0: 11, _1: "2910383045673370361328125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1774 = { _0: 11, _1: "14551915228366851806640625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1775 = { _0: 12, _1: "72759576141834259033203125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1776 = { _0: 12, _1: "363797880709171295166015625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1777 = { _0: 12, _1: "1818989403545856475830078125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1778 = { _0: 13, _1: "9094947017729282379150390625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1779 = { _0: 13, _1: "45474735088646411895751953125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1780 = { _0: 13, _1: "227373675443232059478759765625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1781 = { _0: 13, _1: "1136868377216160297393798828125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1782 = { _0: 14, _1: "5684341886080801486968994140625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1783 = { _0: 14, _1: "28421709430404007434844970703125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1784 = { _0: 14, _1: "142108547152020037174224853515625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1785 = { _0: 15, _1: "710542735760100185871124267578125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1786 = { _0: 15, _1: "3552713678800500929355621337890625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1787 = { _0: 15, _1: "17763568394002504646778106689453125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1788 = { _0: 16, _1: "88817841970012523233890533447265625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1789 = { _0: 16, _1: "444089209850062616169452667236328125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1790 = { _0: 16, _1: "2220446049250313080847263336181640625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1791 = { _0: 16, _1: "11102230246251565404236316680908203125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1792 = { _0: 17, _1: "55511151231257827021181583404541015625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1793 = { _0: 17, _1: "277555756156289135105907917022705078125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1794 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1795 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1796 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1797 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
  var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1798 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
  var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1738, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1739, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1740, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1741, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1742, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1743, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1744, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1745, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1746, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1747, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1748, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1749, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1750, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1751, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1752, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1753, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1754, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1755, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1756, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1757, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1758, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1759, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1760, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1761, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1762, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1763, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1764, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1765, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1766, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1767, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1768, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1769, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1770, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1771, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1772, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1773, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1774, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1775, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1776, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1777, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1778, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1779, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1780, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1781, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1782, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1783, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1784, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1785, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1786, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1787, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1788, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1789, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1790, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1791, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1792, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1793, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1794, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1795, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1796, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1797, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1798];
  var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
  var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  var _M0FPC28internal7strconv12checked__mulN6constrS1964 = 0n;
  var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
  var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
  var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  var _M0FPC14json12checked__mulN6constrS2288 = 0n;
  var _M0FPB4seed = _M0FPB12random__seed();
  const _bind = [];
  const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
  var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
  var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS3544 = 1;
  var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
  var _M0FPC17prelude4null = _M0FPC14json4null;
  var _M0FP36vectie18moonfort_2dbrowser11grant__test3now = _M0MPC13ref3Ref3RefGdE(_M0FP36vectie18moonfort_2dbrowser3dom4call(_M0FP36vectie18moonfort_2dbrowser3dom6global("Date"), "now", []));
  var _M0FPC15debug14print__contentN6recordS2989 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0MPC16string6String4trimN6recordS1006 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
  var _M0FPC15debug15compact__middleN6recordS2871 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug15compact__middleN6recordS2872 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug15compact__middleN6recordS2873 = new _M0TPC16string10StringView(",", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS2882 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS2883 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS2884 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug14compact__linesN6recordS2885 = new _M0TPC16string10StringView("(", 0, 1);
  var _M0FPC15debug14compact__linesN6recordS2886 = new _M0TPC16string10StringView(" ", 0, 1);
  var _M0IPC15float5FloatPB4Show10to__stringN6constrS1718 = 1;
  var _M0FPC15debug19bracket__seq__linesN6recordS2934 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FPC15debug10assert__eqN6constrS3240GiE = false;
  var _M0IPC14json4JsonPC15debug5Debug8to__reprN6constrS3094 = "repr";
  var _M0FPC15debug10assert__eqN6constrS3251GRPC14json4JsonE = false;
  var _M0FPC15debug10assert__eqN6constrS3262GsE = false;
  var _M0FPC28internal7strconv17parse__scientificN8exp__numS1836 = 0n;
  var _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN5tupleS4067 = { _0: "workspace_id", _1: "unregistered" };
  var _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN5tupleS4068 = { _0: "expires_at_ms", _1: "1" };
  var _M0MPC16string10StringView4findN6constrS728 = 0;
  var _M0FP36vectie18moonfort_2dbrowser7harness6createN6recordS3926 = new _M0TPC16string10StringView("\r", 0, 1);
  var _M0FP36vectie18moonfort_2dbrowser7harness6createN6recordS3927 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FP36vectie18moonfort_2dbrowser7harness6createN6recordS3928 = new _M0TPC16string10StringView("\n", 0, 1);
  var _M0FP36vectie18moonfort_2dbrowser7harness6createN6recordS3929 = new _M0TPC16string10StringView("", 0, 0);
  var _M0FP36vectie18moonfort_2dbrowser11grant__test4pageN6recordS4348 = new _M0TPC16string10StringView("connect-src 'none'", 0, 18);
  var _M0FP36vectie18moonfort_2dbrowser11grant__test4pageN6recordS4349 = new _M0TPC16string10StringView("innerHTML", 0, 9);
  var _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5151 = { _0: "approval_id", _1: "edited-approval" };
  var _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5152 = { _0: "request_id", _1: "edited-request" };
  var _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5153 = { _0: "workspace_id", _1: "other-workspace" };
  var _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5154 = { _0: "working_directory", _1: "\"src/check\"" };
  var _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5155 = { _0: "expires_at_ms", _1: "9223372036854775807" };
  function _M0MPC16string10StringView12unsafe__view(self, start, end) {
    return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
  }
  function _M0FPB13consume4__acc(acc, input) {
    const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
  }
  function _M0MPB6Hasher8consume4(self, input) {
    self.acc = _M0FPB13consume4__acc(self.acc, input);
  }
  function _M0MPB6Hasher13combine__uint(self, value) {
    self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
    _M0MPB6Hasher8consume4(self, value);
  }
  function _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, start, end) {
    const len = self.length;
    const lo = start < 0 ? 0 : start > len ? len : start;
    let hi;
    if (end === undefined) {
      hi = len;
    } else {
      const _Some = end;
      const _end = _Some;
      hi = _end < 0 ? 0 : _end > len ? len : _end;
    }
    const hi$2 = hi > lo ? hi : lo;
    return new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, lo, hi$2);
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < len) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp$2 = len - 1 | 0;
      let _tmp$3 = len > 0;
      while (true) {
        const i = _tmp$2;
        const _more = _tmp$3;
        if (_more) {
          const _tmp$4 = dst_offset + i | 0;
          const _tmp$5 = src_offset + i | 0;
          if (_tmp$4 >>> 0 < dst.length) {
            dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i - 1 | 0;
          _tmp$3 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len) {
    if (dst === src && dst_offset < src_offset) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < len) {
          const _tmp$3 = dst_offset + i | 0;
          const _tmp$4 = src_offset + i | 0;
          if (_tmp$3 >>> 0 < dst.length) {
            dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      let _tmp$2 = len - 1 | 0;
      let _tmp$3 = len > 0;
      while (true) {
        const i = _tmp$2;
        const _more = _tmp$3;
        if (_more) {
          const _tmp$4 = dst_offset + i | 0;
          const _tmp$5 = src_offset + i | 0;
          if (_tmp$4 >>> 0 < dst.length) {
            dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
          } else {
            $oob();
          }
          _tmp$2 = i - 1 | 0;
          _tmp$3 = i > 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
  function _M0MPB18UninitializedArray12unsafe__blitGURPC15debug4ReprRPC15debug4ReprEE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRPC16string10StringViewEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
    _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGURPC15debug4ReprRPC15debug4ReprEE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGURPC15debug4ReprRPC15debug4ReprEE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
    const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
    _p.method_table.method_2(_p.self, obj);
  }
  function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(self, obj) {
    const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
    _p.method_table.method_0(_p.self, obj);
  }
  function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB13StringBuilder13write__objectGbE(self, obj) {
    _M0IP016_24default__implPB4Show6outputGbE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGURPC15debug4ReprRPC15debug4ReprEE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp$2;
    if (allocate_len >= 0) {
      let _tmp$3;
      if (len >= 0) {
        let _tmp$4;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGURPC15debug4ReprRPC15debug4ReprEE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$2 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$3 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$4 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$5 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, len, src_offset, dst_offset) {
    let _tmp$2;
    if (allocate_len >= 0) {
      let _tmp$3;
      if (len >= 0) {
        let _tmp$4;
        const _p = src.length;
        if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
          _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
        } else {
          _tmp$4 = false;
        }
        _tmp$3 = _tmp$4;
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
      const _p$2 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
      const _p$3 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
      const _p$4 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
      const _p$5 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
    return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
  }
  function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
    self.val = `${self.val}${String.fromCodePoint(ch)}`;
  }
  function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
    self.val = `${self.val}${str}`;
  }
  function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
    return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
  }
  function _M0MPC16string6String16unsafe__char__at(self, index) {
    const c1 = self.charCodeAt(index);
    if (c1 >= 55296 && c1 <= 56319) {
      const c2 = self.charCodeAt(index + 1 | 0);
      return _M0FPB32code__point__of__surrogate__pair(c1, c2);
    } else {
      return c1;
    }
  }
  function _M0MPC14byte4Byte7to__hexN14to__hex__digitS364(i) {
    if (i < 10) {
      const _p = (i + 48 | 0) & 255;
      return _p;
    } else {
      const _p = (i + 97 | 0) & 255;
      const _p$2 = (_p - 10 | 0) & 255;
      return _p$2;
    }
  }
  function _M0MPC14byte4Byte7to__hex(b) {
    const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS364((b / 16 | 0) & 255));
    _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS364((b % 16 | 0) & 255));
    const _p = _self;
    return _p.val;
  }
  function _M0MPC16string10StringView21clamped__view_2einner(self, start, end) {
    const len = self.end - self.start | 0;
    const str = self.str;
    const base = self.start;
    let lo;
    if (start <= 0) {
      lo = 0;
    } else {
      if (start >= len) {
        lo = len;
      } else {
        let _tmp$2;
        const _p = str.charCodeAt(base + start | 0);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = str.charCodeAt((base + start | 0) - 1 | 0);
          _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          lo = start + 1 | 0;
        } else {
          lo = start;
        }
      }
    }
    let hi;
    if (end === undefined) {
      hi = len;
    } else {
      const _Some = end;
      const _e = _Some;
      if (_e <= 0) {
        hi = 0;
      } else {
        if (_e >= len) {
          hi = len;
        } else {
          let _tmp$2;
          const _p = str.charCodeAt(base + _e | 0);
          if (_p >= 56320 && _p <= 57343) {
            const _p$2 = str.charCodeAt((base + _e | 0) - 1 | 0);
            _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            hi = _e - 1 | 0;
          } else {
            hi = _e;
          }
        }
      }
    }
    return lo >= hi ? new _M0TPC16string10StringView(str, base + lo | 0, base + lo | 0) : new _M0TPC16string10StringView(str, base + lo | 0, base + hi | 0);
  }
  function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS378(_env, seg, i) {
    const logger = _env._1;
    const self = _env._0;
    if (i > seg) {
      logger.method_table.method_2(logger.self, _M0MPC16string10StringView21clamped__view_2einner(self, seg, i));
      return;
    } else {
      return;
    }
  }
  function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
    if (quote) {
      logger.method_table.method_3(logger.self, 34);
    }
    const len = self.end - self.start | 0;
    const _env = { _0: self, _1: logger };
    let _tmp$2 = 0;
    let _tmp$3 = 0;
    _L: while (true) {
      const i = _tmp$2;
      const seg = _tmp$3;
      if (i >= len) {
        _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS378(_env, seg, i);
        break;
      }
      const code = self.str.charCodeAt(self.start + i | 0);
      let c;
      _L$2: {
        switch (code) {
          case 34: {
            c = code;
            break _L$2;
          }
          case 92: {
            c = code;
            break _L$2;
          }
          case 10: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS378(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\n");
            _tmp$2 = i + 1 | 0;
            _tmp$3 = i + 1 | 0;
            continue _L;
          }
          case 13: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS378(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\r");
            _tmp$2 = i + 1 | 0;
            _tmp$3 = i + 1 | 0;
            continue _L;
          }
          case 8: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS378(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\b");
            _tmp$2 = i + 1 | 0;
            _tmp$3 = i + 1 | 0;
            continue _L;
          }
          case 9: {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS378(_env, seg, i);
            logger.method_table.method_0(logger.self, "\\t");
            _tmp$2 = i + 1 | 0;
            _tmp$3 = i + 1 | 0;
            continue _L;
          }
          default: {
            if (code < 32) {
              _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS378(_env, seg, i);
              logger.method_table.method_0(logger.self, "\\u{");
              logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
              logger.method_table.method_0(logger.self, "}");
              _tmp$2 = i + 1 | 0;
              _tmp$3 = i + 1 | 0;
              continue _L;
            } else {
              _tmp$2 = i + 1 | 0;
              continue _L;
            }
          }
        }
      }
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS378(_env, seg, i);
      logger.method_table.method_3(logger.self, 92);
      logger.method_table.method_3(logger.self, c);
      _tmp$2 = i + 1 | 0;
      _tmp$3 = i + 1 | 0;
      continue;
    }
    if (quote) {
      logger.method_table.method_3(logger.self, 34);
      return;
    } else {
      return;
    }
  }
  function _M0MPC16string6String14escape_2einner(self, quote) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
    return buf.val;
  }
  function _M0MPB6Hasher12combine__int(self, value) {
    _M0MPB6Hasher13combine__uint(self, value);
  }
  function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
    _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
  }
  function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
    return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
  }
  function _M0IP016_24default__implPB2Eq10not__equalGRPC14json4JsonE(x, y) {
    return !_M0IPC14json4JsonPB2Eq5equal(x, y);
  }
  function _M0MPB6Hasher14Hasher_2einner(seed) {
    return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
  }
  function _M0MPB6Hasher6Hasher(seed$46$opt) {
    let seed;
    if (seed$46$opt === undefined) {
      seed = _M0FPB4seed;
    } else {
      const _Some = seed$46$opt;
      seed = _Some;
    }
    return _M0MPB6Hasher14Hasher_2einner(seed);
  }
  function _M0FPB14avalanche__acc(acc) {
    let acc$2 = acc;
    acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
    acc$2 = Math.imul(acc$2, -2048144777) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
    acc$2 = Math.imul(acc$2, -1028477379) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
    return acc$2;
  }
  function _M0FPB13finalize__acc(acc) {
    return _M0FPB14avalanche__acc(acc);
  }
  function _M0MPB6Hasher8finalize(self) {
    return _M0FPB13finalize__acc(self.acc);
  }
  function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
    const h = _M0MPB6Hasher6Hasher(undefined);
    _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
    return _M0MPB6Hasher8finalize(h);
  }
  function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  }
  function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
    const len = self.length;
    let lo;
    if (start <= 0) {
      lo = 0;
    } else {
      if (start >= len) {
        lo = len;
      } else {
        let _tmp$2;
        const _p = self.charCodeAt(start);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(start - 1 | 0);
          _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          lo = start + 1 | 0;
        } else {
          lo = start;
        }
      }
    }
    let hi;
    if (end === undefined) {
      hi = len;
    } else {
      const _Some = end;
      const _e = _Some;
      if (_e <= 0) {
        hi = 0;
      } else {
        if (_e >= len) {
          hi = len;
        } else {
          let _tmp$2;
          const _p = self.charCodeAt(_e);
          if (_p >= 56320 && _p <= 57343) {
            const _p$2 = self.charCodeAt(_e - 1 | 0);
            _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            hi = _e - 1 | 0;
          } else {
            hi = _e;
          }
        }
      }
    }
    return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
  }
  function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
    _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
  }
  function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
  }
  function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
  }
  function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
    logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
  }
  function _M0IP016_24default__implPB4Show6outputGbE(self, logger) {
    logger.method_table.method_0(logger.self, self ? "true" : "false");
  }
  function _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE(self) {
    const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
    return logger.val;
  }
  function _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(self) {
    const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPC14json10ParseErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
    return logger.val;
  }
  function _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE(self) {
    const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB7FailurePB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
    return logger.val;
  }
  function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
    const _func = self.f;
    const result = _func();
    const _bind$3 = self.size_hint;
    if (result === undefined) {
      self.size_hint = _M0MPB4Iter4nextN6constrS456GUsRPC14json4JsonEE;
    } else {
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS455GUsRPC14json4JsonEE;
      }
    }
    return result;
  }
  function _M0MPB4Iter4nextGcE(self) {
    const _func = self.f;
    const result = _func();
    const _bind$3 = self.size_hint;
    if (result === -1) {
      self.size_hint = _M0MPB4Iter4nextN6constrS472GcE;
    } else {
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS471GcE;
      }
    }
    return result;
  }
  function _M0MPC13int3Int18to__string_2einner(self, radix) {
    return _M0FPB19int__to__string__js(self, radix);
  }
  function _M0MPC14uint4UInt18to__string_2einner(self, radix) {
    return _M0FPB20uint__to__string__js(self, radix);
  }
  function _M0MPC15int645Int6418to__string_2einner(self, radix) {
    return _M0FPB21int64__to__string__js(self, radix);
  }
  function _M0FPB4failGuE(msg, loc) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
    const _p = " FAILED: ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
    return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
  }
  function _M0FPB12assert__true(x, msg, loc) {
    if (!x) {
      let fail_msg;
      if (msg === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGbE(_string_builder, x);
        const _p$2 = "` is not true";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const _bind$3 = _string_builder.val;
        const msg$2 = new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length);
        fail_msg = msg$2;
      } else {
        const _Some = msg;
        const _msg = _Some;
        fail_msg = _msg;
      }
      return _M0FPB4failGuE(fail_msg, loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS515GUsRPC14json4JsonEE;
    }
    return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
  }
  function _M0MPB4Iter4IterGcE(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS527GcE;
    }
    return new _M0TPB4IterGcE(f, size_hint$2);
  }
  function _M0MPC16string10StringView11code__units(self) {
    const _p = self.str.length;
    let _bind$3;
    if (_p <= 0) {
      _bind$3 = [];
    } else {
      const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
      let _tmp$2 = 1;
      while (true) {
        const _p$3 = _tmp$2;
        if (_p$3 < _p) {
          if (_p$3 >>> 0 < _p$2.length) {
            _p$2[_p$3] = self.str.charCodeAt(_p$3);
          } else {
            $oob();
          }
          _tmp$2 = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _bind$3 = _p$2;
    }
    const _bind$4 = self.start;
    const _bind$5 = self.end;
    const _bind$6 = _bind$3.length;
    const _bind$7 = _bind$4 < 0 ? 0 : _bind$4 > _bind$6 ? _bind$6 : _bind$4;
    const _bind$8 = _bind$5 < 0 ? 0 : _bind$5 > _bind$6 ? _bind$6 : _bind$5;
    return new _M0TPB9ArrayViewGkE(_bind$3, _bind$7, _bind$8 > _bind$7 ? _bind$8 : _bind$7);
  }
  function _M0MPC16string10StringView9to__owned(self) {
    return self.str.substring(self.start, self.end);
  }
  function _M0MPC16string10StringView4iter(self) {
    const start = self.start;
    const end = self.end;
    const index = new _M0TPB8MutLocalGiE(start);
    return _M0MPB4Iter4IterGcE(() => {
      if (index.val < end) {
        const c1 = self.str.charCodeAt(index.val);
        if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
          const c2 = self.str.charCodeAt(index.val + 1 | 0);
          if (c2 >= 56320 && c2 <= 57343) {
            index.val = index.val + 2 | 0;
            return _M0FPB32code__point__of__surrogate__pair(c1, c2);
          }
        }
        index.val = index.val + 1 | 0;
        return c1;
      } else {
        return -1;
      }
    }, undefined);
  }
  function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
        } else {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
    const len = self.end - self.start | 0;
    if (len === (other.end - other.start | 0)) {
      if (self.str === other.str && self.start === other.start) {
        return true;
      }
      return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
    } else {
      return false;
    }
  }
  function _M0MPC16string6String19exact__view_2einner(self, start, end) {
    const len = self.length;
    let end$2;
    if (end === undefined) {
      end$2 = len;
    } else {
      const _Some = end;
      const _end = _Some;
      end$2 = _end;
    }
    if (start >= 0 && (start <= end$2 && end$2 <= len)) {
      if (start < len) {
        const _p = self.charCodeAt(start);
        if (!(_p >= 56320 && _p <= 57343)) {
        } else {
          $panic();
        }
      }
      if (end$2 < len) {
        const _p = self.charCodeAt(end$2);
        if (!(_p >= 56320 && _p <= 57343)) {
        } else {
          $panic();
        }
      }
      return new _M0TPC16string10StringView(self, start, end$2);
    } else {
      return $panic();
    }
  }
  function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
    let end$2;
    if (end === undefined) {
      end$2 = self.length;
    } else {
      const _Some = end;
      end$2 = _Some;
    }
    let _tmp$2 = start;
    let _tmp$3 = 0;
    while (true) {
      const index = _tmp$2;
      const count = _tmp$3;
      if (index < end$2 && count < len) {
        const c1 = self.charCodeAt(index);
        if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
          const c2 = self.charCodeAt(index + 1 | 0);
          if (c2 >= 56320 && c2 <= 57343) {
            _tmp$2 = index + 2 | 0;
            _tmp$3 = count + 1 | 0;
            continue;
          } else {
            $panic("invalid surrogate pair");
          }
        }
        _tmp$2 = index + 1 | 0;
        _tmp$3 = count + 1 | 0;
        continue;
      } else {
        return count >= len;
      }
    }
  }
  function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
    let _tmp$2 = end_offset;
    let _tmp$3 = 0;
    while (true) {
      const utf16_offset = _tmp$2;
      const char_count = _tmp$3;
      if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset - 1 | 0);
        if (c >= 56320 && c <= 57343) {
          _tmp$2 = utf16_offset - 2 | 0;
          _tmp$3 = char_count + 1 | 0;
          continue;
        } else {
          _tmp$2 = utf16_offset - 1 | 0;
          _tmp$3 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
      }
    }
  }
  function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
    if (start_offset >= 0 && start_offset <= end_offset) {
      let _tmp$2 = start_offset;
      let _tmp$3 = 0;
      while (true) {
        const utf16_offset = _tmp$2;
        const char_count = _tmp$3;
        if (utf16_offset < end_offset && char_count < n) {
          const c = self.charCodeAt(utf16_offset);
          if (c >= 55296 && c <= 56319) {
            _tmp$2 = utf16_offset + 2 | 0;
            _tmp$3 = char_count + 1 | 0;
            continue;
          } else {
            _tmp$2 = utf16_offset + 1 | 0;
            _tmp$3 = char_count + 1 | 0;
            continue;
          }
        } else {
          return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
        }
      }
    } else {
      return $panic("Invalid start index");
    }
  }
  function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
    let end$2;
    if (end === undefined) {
      end$2 = self.length;
    } else {
      const _Some = end;
      end$2 = _Some;
    }
    return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
  }
  function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
    self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
  }
  function _M0FPB19kmp__failure__table(pattern) {
    const m = pattern.end - pattern.start | 0;
    const table = $make_array_len_and_init(m, 0);
    let k = 0;
    let _tmp$2 = 1;
    while (true) {
      const i = _tmp$2;
      if (i < m) {
        const c = pattern.str.charCodeAt(pattern.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$3 = k - 1 | 0;
            k = _tmp$3 >>> 0 < table.length ? table[_tmp$3] : $oob();
            continue;
          } else {
            break;
          }
        }
        if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
          k = k + 1 | 0;
        }
        if (i >>> 0 < table.length) {
          table[i] = k;
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return table;
  }
  function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
    const n = target.end - target.start | 0;
    const m = pattern.end - pattern.start | 0;
    const table = _M0FPB19kmp__failure__table(pattern);
    let k = 0;
    let _tmp$2 = start;
    while (true) {
      const i = _tmp$2;
      if (i < n) {
        const c = target.str.charCodeAt(target.start + i | 0);
        while (true) {
          if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
            const _tmp$3 = k - 1 | 0;
            k = _tmp$3 >>> 0 < table.length ? table[_tmp$3] : $oob();
            continue;
          } else {
            break;
          }
        }
        if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
          k = k + 1 | 0;
        }
        if (k === m) {
          return (i - m | 0) + 1 | 0;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return undefined;
  }
  function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
    let _tmp$2 = start;
    while (true) {
      const pos = _tmp$2;
      if (pos < candidate_end) {
        if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
          return pos;
        }
        _tmp$2 = pos + 1 | 0;
        continue;
      } else {
        return -1;
      }
    }
  }
  function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
    return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
  }
  function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < length) {
        if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  function _M0FPB22find__by__two__anchors(target, pattern) {
    const target_len = target.end - target.start | 0;
    const pattern_len = pattern.end - pattern.start | 0;
    const target_start = target.start;
    const pattern_start = pattern.start;
    const last_offset = pattern_len - 1 | 0;
    const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
    const first = pattern.str.charCodeAt(pattern.start);
    const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
    const middle_len = last_offset - 1 | 0;
    let _tmp$2 = target_start;
    let _tmp$3 = 0;
    while (true) {
      const pos = _tmp$2;
      const failures = _tmp$3;
      if (pos < candidate_end) {
        const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
        if (found < 0) {
          return undefined;
        }
        if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
          return found - target_start | 0;
        }
        const failures$2 = failures + 1 | 0;
        const scanned = found - target_start | 0;
        if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
          return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
        }
        _tmp$2 = found + 1 | 0;
        _tmp$3 = failures$2;
        continue;
      } else {
        return undefined;
      }
    }
  }
  function _M0FPB13find__pattern(target, pattern) {
    if ((pattern.end - pattern.start | 0) <= 250) {
      const target_start = target.start;
      const pattern_start = pattern.start;
      const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
      return found < 0 ? undefined : found - target_start | 0;
    } else {
      return _M0FPB22find__by__two__anchors(target, pattern);
    }
  }
  function _M0FPB24find__code__unit__scalar(data, start, end, code) {
    let _tmp$2 = start;
    while (true) {
      const pos = _tmp$2;
      if (pos < end) {
        if (data.charCodeAt(pos) === code) {
          return pos;
        }
        _tmp$2 = pos + 1 | 0;
        continue;
      } else {
        return -1;
      }
    }
  }
  function _M0FPB30find__code__unit__from__string(data, start, end, code) {
    return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
  }
  function _M0FPB28find__code__unit__from__view(target, start, end, code) {
    const target_start = target.start;
    const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
    return found < 0 ? -1 : found - target_start | 0;
  }
  function _M0MPC16string10StringView16find__code__unit(self, code) {
    const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
    return found < 0 ? undefined : found;
  }
  function _M0MPC16string10StringView4find(self, str) {
    const pattern_len = str.end - str.start | 0;
    switch (pattern_len) {
      case 0: {
        return _M0MPC16string10StringView4findN6constrS728;
      }
      case 1: {
        return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
      }
    }
  }
  function _M0MPC16string6String4find(self, str) {
    return _M0MPC16string10StringView4find(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0IPC16string6StringPB4Show10to__string(self) {
    return self;
  }
  function _M0MPC16string6String6repeat(self, n) {
    if (n < 0) {
      return $panic("negative repeat count");
    } else {
      if (n === 0) {
        return "";
      } else {
        if (n === 1) {
          return self;
        } else {
          const len = self.length;
          const total = Math.imul(len, n) | 0;
          if (len === 0 || (total / n | 0) === len) {
            const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
            const str = self;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < n) {
                buf.val = `${buf.val}${str}`;
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return buf.val;
          } else {
            return $panic("repeat result too large");
          }
        }
      }
    }
  }
  function _M0MPC16string10StringView11has__suffix(self, str) {
    const self_len = self.end - self.start | 0;
    const str_len = str.end - str.start | 0;
    if (str_len <= self_len) {
      const start = self_len - str_len | 0;
      return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
    } else {
      return false;
    }
  }
  function _M0MPC16string6String11has__suffix(self, str) {
    return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0FPB13assert__false(x, msg, loc) {
    if (x) {
      let fail_msg;
      if (msg === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGbE(_string_builder, x);
        const _p$2 = "` is not false";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        const _bind$3 = _string_builder.val;
        const msg$2 = new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length);
        fail_msg = msg$2;
      } else {
        const _Some = msg;
        const _msg = _Some;
        fail_msg = _msg;
      }
      return _M0FPB4failGuE(fail_msg, loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0MPC16string10StringView13strip__suffix(self, suffix) {
    const self_len = self.end - self.start | 0;
    const suffix_len = suffix.end - suffix.start | 0;
    return self_len >= suffix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, self_len - suffix_len | 0, self.end - self.start | 0), suffix) ? _M0MPC16string10StringView12unsafe__view(self, 0, self_len - suffix_len | 0) : undefined;
  }
  function _M0MPC16string6String13strip__suffix(self, suffix) {
    return _M0MPC16string10StringView13strip__suffix(new _M0TPC16string10StringView(self, 0, self.length), suffix);
  }
  function _M0MPC16string10StringView13strip__prefix(self, prefix) {
    const prefix_len = prefix.end - prefix.start | 0;
    return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
  }
  function _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(capacity) {
    return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRPC16string10StringViewE([], 0) : new _M0TPB5ArrayGRPC16string10StringViewE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
  }
  function _M0FPB23array__growth__capacity(current, len, required) {
    if (required < len) {
      $panic("Array capacity overflow");
    }
    const start = current === 0 ? 8 : current;
    let _tmp$2 = start;
    while (true) {
      const space = _tmp$2;
      if (space < required) {
        const next = Math.imul(space, 2) | 0;
        if (next <= space) {
          return required;
        }
        _tmp$2 = next;
        continue;
      } else {
        return space;
      }
    }
  }
  function _M0MPC15array5Array8capacityGURPC15debug4ReprRPC15debug4ReprEE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    return self.buf.length;
  }
  function _M0MPC15array5Array14resize__bufferGURPC15debug4ReprRPC15debug4ReprEE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGURPC15debug4ReprRPC15debug4ReprEE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_capacity) {
    const old_buf = self.buf;
    self.buf = [];
    const len = self.len;
    const copy_len = len < new_capacity ? len : new_capacity;
    const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(old_buf, new_capacity, copy_len, 0, 0);
    self.buf = new_buf;
  }
  function _M0MPC15array5Array7reallocGURPC15debug4ReprRPC15debug4ReprEE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGURPC15debug4ReprRPC15debug4ReprEE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGURPC15debug4ReprRPC15debug4ReprEE(self, new_cap);
  }
  function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
    const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
    const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
    _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
  }
  function _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGURPC15debug4ReprRPC15debug4ReprEE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, value) {
    if (self.len === self.buf.length) {
      _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, self.len + 1 | 0);
    }
    const length = self.len;
    self.buf[length] = value;
    self.len = length + 1 | 0;
  }
  function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
    let _tmp$2 = start;
    while (true) {
      const i = _tmp$2;
      if (i < end) {
        if (str.charCodeAt(i) === code) {
          return true;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return false;
  }
  function _M0FPB28string__contains__code__unit(str, start, end, code) {
    return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
  }
  function _M0MPC16string10StringView20contains__code__unit(self, code) {
    return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
  }
  function _M0MPC16string10StringView8contains(self, str) {
    const _bind$3 = str.end - str.start | 0;
    switch (_bind$3) {
      case 0: {
        return true;
      }
      case 1: {
        return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
      }
      default: {
        const _bind$4 = _M0MPC16string10StringView4find(self, str);
        return !(_bind$4 === undefined);
      }
    }
  }
  function _M0MPC16string6String8contains(self, str) {
    return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
  }
  function _M0FPB23build__ascii__char__set(chars) {
    let bits0 = 0;
    let bits1 = 0;
    let bits2 = 0;
    let bits3 = 0;
    const _bind$3 = chars.str;
    const _bind$4 = chars.start;
    const _bind$5 = chars.end;
    let _tmp$2 = _bind$4;
    while (true) {
      const _string_index = _tmp$2;
      if (_string_index < _bind$5) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$6 = _bind$3.charCodeAt(_string_index);
          if (_bind$6 >= 55296 && _bind$6 <= 56319 && (_string_index + 1 | 0) < _bind$5) {
            const _bind$7 = _bind$3.charCodeAt(_string_index + 1 | 0);
            if (_bind$7 >= 56320 && _bind$7 <= 57343) {
              const _tmp$3 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$6 - 55296 | 0, 1024) | 0) + _bind$7 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$3;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$3 = _string_index + 1 | 0;
              const _p = _bind$6;
              _decoded_next_string_index = _tmp$3;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$6;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        }
        const code = _decoded_char;
        if (code >>> 0 < 128 >>> 0) {
          const bit = 1 << (code & 31);
          const _bind$6 = code >>> 5 | 0;
          switch (_bind$6) {
            case 0: {
              bits0 = bits0 | bit;
              break;
            }
            case 1: {
              bits1 = bits1 | bit;
              break;
            }
            case 2: {
              bits2 = bits2 | bit;
              break;
            }
            default: {
              bits3 = bits3 | bit;
            }
          }
        } else {
          return undefined;
        }
        _tmp$2 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
  }
  function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
    if (code >>> 0 < 128 >>> 0) {
      const bit = 1 << (code & 31);
      const _bind$3 = code >>> 5 | 0;
      switch (_bind$3) {
        case 0: {
          return (bits0 & bit) !== 0;
        }
        case 1: {
          return (bits1 & bit) !== 0;
        }
        case 2: {
          return (bits2 & bit) !== 0;
        }
        default: {
          return (bits3 & bit) !== 0;
        }
      }
    } else {
      return false;
    }
  }
  function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
    let _tmp$2 = start;
    while (true) {
      const pos = _tmp$2;
      let _tmp$3;
      if (pos < end) {
        const _p = str.charCodeAt(pos);
        _tmp$3 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _tmp$2 = pos + 1 | 0;
        continue;
      } else {
        return pos;
      }
    }
  }
  function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
    let _tmp$2 = end;
    while (true) {
      const pos = _tmp$2;
      let _tmp$3;
      if (pos > start) {
        const _p = str.charCodeAt(pos - 1 | 0);
        _tmp$3 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _tmp$2 = pos - 1 | 0;
        continue;
      } else {
        return pos;
      }
    }
  }
  function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
    return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
  }
  function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
    return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
  }
  function _M0MPC16string10StringView14contains__char(self, c) {
    const len = self.end - self.start | 0;
    if (len > 0) {
      const c$2 = c;
      if (c$2 >= 0 && c$2 <= 65535) {
        return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
      } else {
        if (c$2 < 0) {
          return false;
        } else {
          if (len >= 2) {
            const adj = c$2 - 65536 | 0;
            const high = 55296 + (adj >> 10) | 0;
            if (high <= 65535) {
              const high$2 = high & 65535;
              const low = (56320 + (adj & 1023) | 0) & 65535;
              let _tmp$2 = 0;
              while (true) {
                const i = _tmp$2;
                if (i < (len - 1 | 0)) {
                  if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                    if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                      return true;
                    }
                    _tmp$2 = i + 2 | 0;
                    continue;
                  }
                  _tmp$2 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            } else {
              return false;
            }
          } else {
            return false;
          }
        }
      }
      return false;
    } else {
      return false;
    }
  }
  function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
    let _tmp$2 = self;
    while (true) {
      const x = _tmp$2;
      if ((x.end - x.start | 0) === 0) {
        return x;
      } else {
        const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
        const _tmp$3 = x.str;
        const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
        let _tmp$4;
        if (_bind$3 === undefined) {
          _tmp$4 = x.end;
        } else {
          const _Some = _bind$3;
          _tmp$4 = _Some;
        }
        const _x = new _M0TPC16string10StringView(_tmp$3, _tmp$4, x.end);
        if (_M0MPC16string10StringView14contains__char(chars, _c)) {
          _tmp$2 = _x;
          continue;
        } else {
          return x;
        }
      }
    }
  }
  function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
    let _tmp$2 = self;
    while (true) {
      const x = _tmp$2;
      if ((x.end - x.start | 0) === 0) {
        return x;
      } else {
        const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
        const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
        if (_M0MPC16string10StringView14contains__char(chars, _c)) {
          _tmp$2 = _x;
          continue;
        } else {
          return x;
        }
      }
    }
  }
  function _M0MPC16string10StringView12trim_2einner(self, chars) {
    const _bind$3 = _M0FPB23build__ascii__char__set(chars);
    if (_bind$3 === undefined) {
      return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      const _bits0 = _x._0;
      const _bits1 = _x._1;
      const _bits2 = _x._2;
      const _bits3 = _x._3;
      const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
      const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
      return new _M0TPC16string10StringView(self.str, start, end);
    }
  }
  function _M0MPC16string6String12trim_2einner(self, chars) {
    return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
  }
  function _M0MPC16string6String4trim(self, chars$46$opt) {
    let chars;
    if (chars$46$opt === undefined) {
      chars = _M0MPC16string6String4trimN6recordS1006;
    } else {
      const _Some = chars$46$opt;
      chars = _Some;
    }
    return _M0MPC16string6String12trim_2einner(self, chars);
  }
  function _M0MPC16string6String4iter(self) {
    const len = self.length;
    const index = new _M0TPB8MutLocalGiE(0);
    return _M0MPB4Iter4IterGcE(() => {
      if (index.val < len) {
        const c1 = self.charCodeAt(index.val);
        if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < len) {
          const c2 = self.charCodeAt(index.val + 1 | 0);
          if (c2 >= 56320 && c2 <= 57343) {
            const c = _M0FPB32code__point__of__surrogate__pair(c1, c2);
            index.val = index.val + 2 | 0;
            return c;
          }
        }
        index.val = index.val + 1 | 0;
        return c1;
      } else {
        return -1;
      }
    }, undefined);
  }
  function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
    return new _M0TPB4IterGRPC16string10StringViewE(() => {
      const _bind$3 = _M0MPB4Iter4nextGcE(self);
      if (_bind$3 === -1) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        return f(_x);
      }
    }, self.size_hint);
  }
  function _M0IPC14char4CharPB4Show10to__string(self) {
    return String.fromCodePoint(self);
  }
  function _M0MPC16string10StringView5split(self, sep) {
    const sep_len = sep.end - sep.start | 0;
    if (sep_len === 0) {
      return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
        const _bind$3 = _M0IPC14char4CharPB4Show10to__string(c);
        return new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length);
      });
    }
    const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
    return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
      const _bind$3 = remaining.val;
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _view = _Some;
        const _bind$4 = _M0MPC16string10StringView4find(_view, sep);
        if (_bind$4 === undefined) {
          remaining.val = undefined;
          return _view;
        } else {
          const _Some$2 = _bind$4;
          const _end = _Some$2;
          remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
          return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
        }
      }
    }, undefined);
  }
  function _M0MPC16string6String5split(self, sep) {
    return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
  }
  function _M0MPB4Iter9to__arrayGRPC16string10StringViewE(self) {
    const _bind$3 = self.size_hint;
    let result;
    if (_bind$3 === undefined) {
      result = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      result = _M0MPC15array5Array13Array_2einnerGRPC16string10StringViewE(_n);
    }
    while (true) {
      const _bind$4 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
      if (_bind$4 === undefined) {
        break;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(result, _x);
        continue;
      }
    }
    return result;
  }
  function _M0MPC16string6String12replace__all(self, old, new$$) {
    const len = self.length;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(len);
    const old_len = old.end - old.start | 0;
    const new$2 = _M0MPC16string10StringView9to__owned(new$$);
    if (old_len === 0) {
      buf.val = `${buf.val}${new$2}`;
      const _bind$3 = self.length;
      let _tmp$2 = 0;
      while (true) {
        const _string_index = _tmp$2;
        if (_string_index < _bind$3) {
          let _decoded_next_string_index;
          let _decoded_char;
          _L: {
            const _bind$4 = self.charCodeAt(_string_index);
            if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
              const _bind$5 = self.charCodeAt(_string_index + 1 | 0);
              if (_bind$5 >= 56320 && _bind$5 <= 57343) {
                const _tmp$3 = _string_index + 2 | 0;
                const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
                _decoded_next_string_index = _tmp$3;
                _decoded_char = _p;
                break _L;
              } else {
                const _tmp$3 = _string_index + 1 | 0;
                const _p = _bind$4;
                _decoded_next_string_index = _tmp$3;
                _decoded_char = _p;
                break _L;
              }
            } else {
              const _tmp$3 = _string_index + 1 | 0;
              const _p = _bind$4;
              _decoded_next_string_index = _tmp$3;
              _decoded_char = _p;
              break _L;
            }
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
          buf.val = `${buf.val}${new$2}`;
          _tmp$2 = _decoded_next_string_index;
          continue;
        } else {
          break;
        }
      }
      return buf.val;
    } else {
      const first_end = _M0MPC16string6String4find(self, old);
      if (first_end === undefined) {
        return self;
      } else {
        const _Some = first_end;
        const _end = _Some;
        let _tmp$2 = new _M0TPC16string10StringView(self, 0, self.length);
        let _tmp$3 = _end;
        while (true) {
          const view = _tmp$2;
          const end = _tmp$3;
          const seg = _M0MPC16string10StringView12unsafe__view(view, 0, end);
          _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, seg.str, seg.start, seg.end - seg.start | 0);
          buf.val = `${buf.val}${new$2}`;
          if ((end + old_len | 0) <= len) {
            const next_view = _M0MPC16string10StringView12unsafe__view(view, end + old_len | 0, view.end - view.start | 0);
            const _bind$3 = _M0MPC16string10StringView4find(next_view, old);
            if (_bind$3 === undefined) {
              _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
              break;
            } else {
              const _Some$2 = _bind$3;
              const _next_end = _Some$2;
              _tmp$2 = next_view;
              _tmp$3 = _next_end;
              continue;
            }
          } else {
            break;
          }
        }
        return buf.val;
      }
    }
  }
  function _M0MPC16string10StringView3get(self, idx) {
    return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
  }
  function _M0MPC16string10StringView9get__char(self, idx) {
    if (idx >= 0 && idx < (self.end - self.start | 0)) {
      const c = self.str.charCodeAt(self.start + idx | 0);
      if (c >= 55296 && c <= 56319) {
        if ((idx + 1 | 0) < (self.end - self.start | 0)) {
          const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
          return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
        } else {
          return -1;
        }
      } else {
        return c >= 56320 && c <= 57343 ? -1 : c;
      }
    } else {
      return -1;
    }
  }
  function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
    return new _M0TPC16string10StringView(self, 0, self.length);
  }
  function _M0FPB19join__string__viewsGRPC16string10StringViewE(parts, separator) {
    if ((parts.end - parts.start | 0) === 0) {
      return "";
    } else {
      if ((parts.end - parts.start | 0) === 1) {
        const _one = parts.buf[parts.start];
        return _M0MPC16string10StringView9to__owned(_one);
      } else {
        const _first = parts.buf[parts.start];
        const _x_buf = parts.buf;
        const _x_start = 1 + parts.start | 0;
        const _x_end = parts.end;
        const separator$2 = _M0MPC16string10StringView9to__owned(separator);
        let result = _M0MPC16string10StringView9to__owned(_first);
        const _bind$3 = _x_end - _x_start | 0;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const part = _x_buf[_x_start + _ | 0];
            result = `${result}${separator$2}`;
            result = `${result}${_M0MPC16string10StringView9to__owned(part)}`;
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return result;
      }
    }
  }
  function _M0FPB19join__string__viewsGsE(parts, separator) {
    if ((parts.end - parts.start | 0) === 0) {
      return "";
    } else {
      if ((parts.end - parts.start | 0) === 1) {
        const _one = parts.buf[parts.start];
        return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
      } else {
        const _first = parts.buf[parts.start];
        const _x_buf = parts.buf;
        const _x_start = 1 + parts.start | 0;
        const _x_end = parts.end;
        const separator$2 = _M0MPC16string10StringView9to__owned(separator);
        let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
        const _bind$3 = _x_end - _x_start | 0;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            const part = _x_buf[_x_start + _ | 0];
            result = `${result}${separator$2}`;
            result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return result;
      }
    }
  }
  function _M0IPC13int3IntPB4Show10to__string(self) {
    return _M0MPC13int3Int18to__string_2einner(self, 10);
  }
  function _M0MPC15array9ArrayView4iterGsE(self) {
    const i = new _M0TPB8MutLocalGiE(0);
    const len = self.end - self.start | 0;
    return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
      if (i.val < len) {
        const elem = self.buf[self.start + i.val | 0];
        i.val = i.val + 1 | 0;
        return elem;
      } else {
        return undefined;
      }
    }, len);
  }
  function _M0MPC15array5Array4iterGsE(self) {
    return _M0MPC15array9ArrayView4iterGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len));
  }
  function _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(len) {
    return new _M0TPB5ArrayGRPC15debug13ContentParensE(new Array(len), len);
  }
  function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
  }
  function _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(self, separator) {
    return _M0FPB19join__string__viewsGRPC16string10StringViewE(self, separator);
  }
  function _M0MPC15array9ArrayView4joinGsE(self, separator) {
    return _M0FPB19join__string__viewsGsE(self, separator);
  }
  function _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    if (self.$tag === 0) {
      return $panic();
    } else {
      const _Some = self;
      return _Some._0;
    }
  }
  function _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(self, default$$) {
    if (self === undefined) {
      return default$$;
    } else {
      const _Some = self;
      const _t = _Some;
      return _t;
    }
  }
  function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
    if (self === -1) {
      return default$$;
    } else {
      const _Some = self;
      const _t = _Some;
      return _t;
    }
  }
  function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
    if (self === undefined) {
      return undefined;
    } else {
      const _Some = self;
      const _t = _Some;
      return f(_t);
    }
  }
  function _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
    return new _M0TPB5ArrayGsE(_M0MPB18UninitializedArray23make__and__blit_2einnerGURPC15debug4ReprRPC15debug4ReprEE(src, allocate_len, len, src_offset, dst_offset), allocate_len);
  }
  function _M0FPB21calc__grow__threshold(capacity) {
    return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
  }
  function _M0MPC13int3Int20next__power__of__two(self) {
    if (self >= 0) {
      if (self <= 1) {
        return 1;
      }
      if (self > 1073741824) {
        return 1073741824;
      }
      return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
    } else {
      return $panic();
    }
  }
  function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind$3 = capacity$2 - 1 | 0;
    const _bind$4 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$6 = undefined;
    return new _M0TPB3MapGsRPC14json4JsonE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
  }
  function _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind$3 = capacity$2 - 1 | 0;
    const _bind$4 = _M0FPB21calc__grow__threshold(capacity$2);
    const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$6 = undefined;
    return new _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
  }
  function _M0FPB21capacity__for__length(length) {
    if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
      let capacity = _M0MPC13int3Int20next__power__of__two(length);
      if (length > _M0FPB21calc__grow__threshold(capacity)) {
        capacity = Math.imul(capacity, 2) | 0;
      }
      return capacity;
    } else {
      return $panic("Map capacity overflow");
    }
  }
  function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
    const _bind$3 = self.tail;
    if (_bind$3 === -1) {
      self.head = entry;
    } else {
      const _tmp$2 = self.entries;
      const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$3 = _p$2;
      }
      _tmp$3.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
    const _bind$3 = self.tail;
    if (_bind$3 === -1) {
      self.head = entry;
    } else {
      const _tmp$2 = self.entries;
      const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$3 = _p$2;
      }
      _tmp$3.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
    const _bind$3 = entry.next;
    if (_bind$3 === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind$3;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry, new_idx) {
    const _bind$3 = entry.next;
    if (_bind$3 === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind$3;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
    let _tmp$2 = entry.psl + 1 | 0;
    let _tmp$3 = idx + 1 & self.capacity_mask;
    let _tmp$4 = entry;
    while (true) {
      const psl = _tmp$2;
      const idx$2 = _tmp$3;
      const entry$2 = _tmp$4;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
          _tmp$2 = _curr_entry.psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          _tmp$4 = _curr_entry;
          continue;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
    let _tmp$2 = entry.psl + 1 | 0;
    let _tmp$3 = idx + 1 & self.capacity_mask;
    let _tmp$4 = entry;
    while (true) {
      const psl = _tmp$2;
      const idx$2 = _tmp$3;
      const entry$2 = _tmp$4;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
          _tmp$2 = _curr_entry.psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          _tmp$4 = _curr_entry;
          continue;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
    const hash = outer.hash;
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
          return undefined;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map20rehash__place__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, outer) {
    const hash = outer.hash;
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
          return undefined;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPB3Map4growGsRPC14json4JsonE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp$2 = old_head;
    while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
        _tmp$2 = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp$2 = old_head;
    while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPB3Map20rehash__place__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, _e);
        _tmp$2 = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGsRPC14json4JsonE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        const _bind$4 = self.tail;
        const _bind$5 = undefined;
        const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$4, _bind$5, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          _curr_entry.value = value;
          return undefined;
        }
        if (psl > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr_entry);
          const _bind$4 = self.tail;
          const _bind$5 = undefined;
          const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$4, _bind$5, psl, hash, key, value);
          _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
          return undefined;
        }
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(m, e._0, e._1);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return undefined;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i > _entry.psl) {
          return undefined;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map2atGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        $panic();
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return _entry.value;
        }
        if (i <= _entry.psl) {
          _tmp$2 = i + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        } else {
          $panic();
        }
      }
      continue;
    }
  }
  function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map12contains__kvGsRPC14json4JsonE(self, key, value) {
    const hash = _M0IPC16string6StringPB4Hash4hash(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return false;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && (_entry.key === key && _M0IPC14json4JsonPB2Eq5equal(_entry.value, value))) {
          return true;
        }
        if (i > _entry.psl) {
          return false;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map13remove__entryGsRPC14json4JsonE(self, entry) {
    const _bind$3 = entry.prev;
    if (_bind$3 === -1) {
      self.head = entry.next;
    } else {
      const _tmp$2 = self.entries;
      const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$3 = _p$2;
      }
      _tmp$3.next = entry.next;
    }
    const _bind$4 = entry.next;
    if (_bind$4 === undefined) {
      self.tail = entry.prev;
      return;
    } else {
      const _Some = _bind$4;
      const _next = _Some;
      _next.prev = entry.prev;
      return;
    }
  }
  function _M0MPB3Map11shift__backGsRPC14json4JsonE(self, idx) {
    let _tmp$2 = idx;
    while (true) {
      const cur = _tmp$2;
      const next = cur + 1 & self.capacity_mask;
      _L: {
        const _bind$3 = self.entries[next];
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _x$2 = _x.psl;
          if (_x$2 === 0) {
            break _L;
          } else {
            _x.psl = _x.psl - 1 | 0;
            _M0MPB3Map10set__entryGsRPC14json4JsonE(self, _x, cur);
            _tmp$2 = next;
            continue;
          }
        }
      }
      self.entries[cur] = undefined;
      return;
    }
  }
  function _M0MPB3Map18remove__with__hashGsRPC14json4JsonE(self, key, hash) {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        if (_entry.hash === hash && _entry.key === key) {
          _M0MPB3Map13remove__entryGsRPC14json4JsonE(self, _entry);
          _M0MPB3Map11shift__backGsRPC14json4JsonE(self, idx);
          self.size = self.size - 1 | 0;
          return;
        }
        if (i > _entry.psl) {
          return;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPB3Map6removeGsRPC14json4JsonE(self, key) {
    _M0MPB3Map18remove__with__hashGsRPC14json4JsonE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
  }
  function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
    const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
      _L: {
        if (remaining.val > 0) {
          const _bind$3 = curr_entry.val;
          if (_bind$3 === undefined) {
            break _L;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _key = _x.key;
            const _value = _x.value;
            const _next = _x.next;
            curr_entry.val = _next;
            remaining.val = remaining.val - 1 | 0;
            return { _0: _key, _1: _value };
          }
        } else {
          break _L;
        }
      }
      return undefined;
    }, len);
  }
  function _M0MPB3Map5iter2GsRPC14json4JsonE(self) {
    return _M0MPB3Map4iterGsRPC14json4JsonE(self);
  }
  function _M0IPB3MapPB2Eq5equalGsRPC14json4JsonE(self, that) {
    if (self.size === that.size) {
      const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(self);
      while (true) {
        const _bind$3 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
        if (_bind$3 === undefined) {
          return true;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _k = _x._0;
          const _v = _x._1;
          if (_M0MPB3Map12contains__kvGsRPC14json4JsonE(that, _k, _v)) {
          } else {
            return false;
          }
          continue;
        }
      }
    } else {
      return false;
    }
  }
  function _M0MPB5Iter24nextGsRPC14json4JsonE(self) {
    return _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
  }
  function _M0IPC16string6StringPB4Hash4hash(self) {
    let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
    const _bind$3 = self.length;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        acc = (acc >>> 0) + (4 >>> 0) | 0;
        const v = self.charCodeAt(i);
        acc = _M0FPB13consume4__acc(acc, v);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FPB13finalize__acc(acc);
  }
  function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
    _M0MPB6Hasher12combine__int(hasher, self);
  }
  function _M0IPB7FailurePB4Show6output(self, logger) {
    const _Failure = self;
    const _msg = _Failure._0;
    logger.method_table.method_0(logger.self, "Failure: ");
    logger.method_table.method_0(logger.self, _msg);
  }
  function _M0MPC16double6Double3max(self, other) {
    return self !== self ? other : other !== other ? self : self > other ? self : other;
  }
  function _M0IPC16double6DoublePB4Show10to__string(self) {
    return String(self);
  }
  function _M0FPB7printlnGsE(input) {
    console.log(input);
  }
  function _M0FPB8eprintlnGsE(input) {
    console.error(input);
  }
  function _M0MPC14char4Char7to__hex(char) {
    const code = char;
    return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
  }
  function _M0MPC14char4Char11is__control(self) {
    return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
  }
  function _M0MPC14char4Char13is__printable(self) {
    if (_M0MPC14char4Char11is__control(self)) {
      return false;
    }
    const self$2 = self;
    _L: {
      _L$2: {
        if (self$2 >= 57344 && self$2 <= 63743) {
          break _L$2;
        } else {
          if (self$2 >= 983040 && self$2 <= 1048573) {
            break _L$2;
          } else {
            if (self$2 >= 1048576 && self$2 <= 1114109) {
              break _L$2;
            }
          }
        }
        break _L;
      }
      return false;
    }
    _L$2: {
      _L$3: {
        if (self$2 === 173) {
          break _L$3;
        } else {
          if (self$2 >= 1536 && self$2 <= 1541) {
            break _L$3;
          } else {
            if (self$2 === 1564) {
              break _L$3;
            } else {
              if (self$2 === 1757) {
                break _L$3;
              } else {
                if (self$2 === 1807) {
                  break _L$3;
                } else {
                  if (self$2 >= 2192 && self$2 <= 2193) {
                    break _L$3;
                  } else {
                    if (self$2 === 2274) {
                      break _L$3;
                    } else {
                      if (self$2 === 6158) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8203 && self$2 <= 8207) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8234 && self$2 <= 8238) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8288 && self$2 <= 8292) {
                              break _L$3;
                            } else {
                              if (self$2 >= 8294 && self$2 <= 8303) {
                                break _L$3;
                              } else {
                                if (self$2 === 65279) {
                                  break _L$3;
                                } else {
                                  if (self$2 >= 65529 && self$2 <= 65531) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69821) {
                                      break _L$3;
                                    } else {
                                      if (self$2 === 69837) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 78896 && self$2 <= 78911) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 113824 && self$2 <= 113827) {
                                            break _L$3;
                                          } else {
                                            if (self$2 >= 119155 && self$2 <= 119162) {
                                              break _L$3;
                                            } else {
                                              if (self$2 === 917505) {
                                                break _L$3;
                                              } else {
                                                if (self$2 >= 917536 && self$2 <= 917631) {
                                                  break _L$3;
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L$2;
      }
      return false;
    }
    if (55296 <= self$2 && self$2 <= 57343) {
      return false;
    }
    if (self$2 === 8232 || self$2 === 8233) {
      return false;
    }
    _L$3: {
      _L$4: {
        if (self$2 >= 64976 && self$2 <= 65007) {
          break _L$4;
        } else {
          if (self$2 >= 65534 && self$2 <= 65535) {
            break _L$4;
          } else {
            if (self$2 >= 131070 && self$2 <= 131071) {
              break _L$4;
            } else {
              if (self$2 >= 196606 && self$2 <= 196607) {
                break _L$4;
              } else {
                if (self$2 >= 262142 && self$2 <= 262143) {
                  break _L$4;
                } else {
                  if (self$2 >= 327678 && self$2 <= 327679) {
                    break _L$4;
                  } else {
                    if (self$2 >= 393214 && self$2 <= 393215) {
                      break _L$4;
                    } else {
                      if (self$2 >= 458750 && self$2 <= 458751) {
                        break _L$4;
                      } else {
                        if (self$2 >= 524286 && self$2 <= 524287) {
                          break _L$4;
                        } else {
                          if (self$2 >= 589822 && self$2 <= 589823) {
                            break _L$4;
                          } else {
                            if (self$2 >= 655358 && self$2 <= 655359) {
                              break _L$4;
                            } else {
                              if (self$2 >= 720894 && self$2 <= 720895) {
                                break _L$4;
                              } else {
                                if (self$2 >= 786430 && self$2 <= 786431) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 851966 && self$2 <= 851967) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 917502 && self$2 <= 917503) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 983038 && self$2 <= 983039) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1048574 && self$2 <= 1048575) {
                                          break _L$4;
                                        } else {
                                          if (self$2 >= 1114110 && self$2 <= 1114111) {
                                            break _L$4;
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L$3;
      }
      return false;
    }
    return true;
  }
  function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
    if (quote) {
      logger.method_table.method_3(logger.self, 39);
    }
    _L: {
      _L$2: {
        if (self === 39) {
          break _L$2;
        } else {
          if (self === 92) {
            break _L$2;
          } else {
            if (self === 10) {
              logger.method_table.method_0(logger.self, "\\n");
            } else {
              if (self === 13) {
                logger.method_table.method_0(logger.self, "\\r");
              } else {
                if (self === 8) {
                  logger.method_table.method_0(logger.self, "\\b");
                } else {
                  if (self === 9) {
                    logger.method_table.method_0(logger.self, "\\t");
                  } else {
                    if (self >= 32 && self <= 126) {
                      logger.method_table.method_3(logger.self, self);
                    } else {
                      if (!_M0MPC14char4Char13is__printable(self)) {
                        logger.method_table.method_0(logger.self, "\\u{");
                        logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                        logger.method_table.method_0(logger.self, "}");
                      } else {
                        logger.method_table.method_3(logger.self, self);
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L;
      }
      logger.method_table.method_3(logger.self, 92);
      logger.method_table.method_3(logger.self, self);
    }
    if (quote) {
      logger.method_table.method_3(logger.self, 39);
      return;
    } else {
      return;
    }
  }
  function _M0MPC14char4Char14escape_2einner(self, quote) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
    return buf.val;
  }
  function _M0MPC15array5Array4makeGsE(len, elem) {
    const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(len);
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        arr.buf[i] = elem;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return arr;
  }
  function _M0MPC15array5Array17reserve__capacityGsE(self, capacity) {
    if (_M0MPC15array5Array8capacityGURPC15debug4ReprRPC15debug4ReprEE(self) >= capacity) {
      return undefined;
    }
    _M0MPC15array5Array14resize__bufferGURPC15debug4ReprRPC15debug4ReprEE(self, capacity);
  }
  function _M0MPC15array5Array6appendGsE(self, other) {
    const src = other.buf;
    const src_offset = other.start;
    const append_len = other.end - other.start | 0;
    const old_len = self.len;
    const new_len = old_len + append_len | 0;
    if (new_len >= old_len) {
      if (new_len > self.buf.length) {
        _M0MPC15array5Array7reallocGURPC15debug4ReprRPC15debug4ReprEE(self, new_len);
      }
      self.len = new_len;
      _M0MPB18UninitializedArray12unsafe__blitGURPC15debug4ReprRPC15debug4ReprEE(self.buf, old_len, src, src_offset, append_len);
      return;
    } else {
      $panic();
      return;
    }
  }
  function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
    const len = self.len;
    if (len === 0) {
      return undefined;
    } else {
      const index = len - 1 | 0;
      const v = self.buf[index];
      self.len = index;
      return v;
    }
  }
  function _M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(self, other) {
    const self_len = self.len;
    const other_len = other.len;
    if (self_len === other_len) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < self_len) {
          if (_M0IPC14json4JsonPB2Eq5equal(self.buf[i], other.buf[i])) {
          } else {
            return false;
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return true;
        }
      }
    } else {
      return false;
    }
  }
  function _M0IPC15array5ArrayPB3Add3addGsE(self, other) {
    const len_self = self.len;
    const len_other = other.len;
    if (len_self === 0) {
      return _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(other.buf, len_other, len_other, 0, 0);
    } else {
      const result = _M0MPC15array5Array31unsafe__make__and__blit_2einnerGsE(self.buf, len_self + len_other | 0, len_self, 0, 0);
      _M0MPB18UninitializedArray12unsafe__blitGURPC15debug4ReprRPC15debug4ReprEE(result.buf, len_self, other.buf, 0, len_other);
      return result;
    }
  }
  function _M0MPC15array5Array10push__iterGsE(self, iter) {
    const _bind$3 = iter.size_hint;
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      _M0MPC15array5Array17reserve__capacityGsE(self, self.len + _n | 0);
    }
    while (true) {
      const _bind$4 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(iter);
      if (_bind$4 === undefined) {
        return;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(self, _x);
        continue;
      }
    }
  }
  function _M0MPC15array5Array4joinGRPC16string10StringViewE(self, separator) {
    return _M0MPC15array9ArrayView4joinGRPC16string10StringViewE(new _M0TPB9ArrayViewGRPC16string10StringViewE(self.buf, 0, self.len), separator);
  }
  function _M0MPC15array5Array4joinGsE(self, separator) {
    return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
  }
  function _M0FPC15float35f2s__multiple__of__power__of__5__32(value, p) {
    let value$2 = value;
    let count = 0;
    while (true) {
      if (((value$2 >>> 0) % (5 >>> 0) | 0) === 0) {
        value$2 = (value$2 >>> 0) / (5 >>> 0) | 0;
        count = count + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return count >= p;
  }
  function _M0FPC15float19f2s__mul__shift__32(m, factor, shift) {
    const factor_lo = BigInt.asUintN(64, factor & 4294967295n);
    const factor_hi = BigInt.asUintN(64, BigInt.asUintN(64, factor) >> BigInt(32 & 63));
    const m$2 = BigInt.asUintN(64, BigInt(m >>> 0));
    const bits0 = BigInt.asUintN(64, m$2 * factor_lo);
    const bits1 = BigInt.asUintN(64, m$2 * factor_hi);
    const sum = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, bits0) >> BigInt(32 & 63)) + bits1);
    return Number(BigInt.asUintN(32, BigInt.asUintN(64, BigInt.asUintN(64, sum) >> BigInt(shift - 32 & 63)))) | 0;
  }
  function _M0FPC15float30f2s__mul__pow5__inv__div__pow2(m, q, j) {
    return _M0FPC15float19f2s__mul__shift__32(m, BigInt.asUintN(64, (q >>> 0 < _M0FPC15float25f2s__pow5__inv__split__hi.length ? _M0FPC15float25f2s__pow5__inv__split__hi[q] : $oob()) + 1n), j);
  }
  function _M0FPC15float25f2s__mul__pow5__div__pow2(m, i, j) {
    return _M0FPC15float19f2s__mul__shift__32(m, i >>> 0 < _M0FPC15float20f2s__pow5__split__hi.length ? _M0FPC15float20f2s__pow5__split__hi[i] : $oob(), j);
  }
  function _M0FPC15float3f2d(ieee_mantissa, ieee_exponent) {
    const e2 = ieee_exponent === 0 ? -151 : ((ieee_exponent - 127 | 0) - 23 | 0) - 2 | 0;
    const m2 = ieee_exponent === 0 ? ieee_mantissa : 8388608 | ieee_mantissa;
    const even = (m2 & 1) === 0;
    const mv = Math.imul(4, m2) | 0;
    const mp = ((Math.imul(4, m2) | 0) >>> 0) + (2 >>> 0) | 0;
    const mm_shift = ieee_mantissa !== 0 || ieee_exponent >>> 0 <= 1 >>> 0 ? 1 : 0;
    const mm = ((((Math.imul(4, m2) | 0) >>> 0) - (1 >>> 0) | 0) >>> 0) - (mm_shift >>> 0) | 0;
    let vr = 0;
    let vp = 0;
    let vm = 0;
    let e10 = 0;
    let vm_is_trailing_zeros = false;
    let vr_is_trailing_zeros = false;
    let last_removed_digit = 0;
    if (e2 >= 0) {
      const q = Math.imul(e2, 78913) >> 18;
      e10 = q;
      const k = (61 + ((Math.imul(q, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
      const i = ((-e2 | 0) + q | 0) + k | 0;
      vr = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q, i);
      vp = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mp, q, i);
      vm = _M0FPC15float30f2s__mul__pow5__inv__div__pow2(mm, q, i);
      if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        const _p = q - 1 | 0;
        const l = (61 + ((Math.imul(_p, 1217359) >> 19) + 1 | 0) | 0) - 1 | 0;
        last_removed_digit = (_M0FPC15float30f2s__mul__pow5__inv__div__pow2(mv, q - 1 | 0, (((-e2 | 0) + q | 0) - 1 | 0) + l | 0) >>> 0) % (10 >>> 0) | 0;
      }
      if (q <= 9) {
        if (((mv >>> 0) % (5 >>> 0) | 0) === 0) {
          vr_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mv, q);
        } else {
          if (even) {
            vm_is_trailing_zeros = _M0FPC15float35f2s__multiple__of__power__of__5__32(mm, q);
          } else {
            if (_M0FPC15float35f2s__multiple__of__power__of__5__32(mp, q)) {
              vp = (vp >>> 0) - (1 >>> 0) | 0;
            }
          }
        }
      }
    } else {
      const _p = -e2 | 0;
      const q = Math.imul(_p, 732923) >> 20;
      e10 = q + e2 | 0;
      const i = (-e2 | 0) - q | 0;
      const k = ((Math.imul(i, 1217359) >> 19) + 1 | 0) - 61 | 0;
      let j = q - k | 0;
      vr = _M0FPC15float25f2s__mul__pow5__div__pow2(mv, i, j);
      vp = _M0FPC15float25f2s__mul__pow5__div__pow2(mp, i, j);
      vm = _M0FPC15float25f2s__mul__pow5__div__pow2(mm, i, j);
      if (q !== 0 && ((((vp >>> 0) - (1 >>> 0) | 0) >>> 0) / (10 >>> 0) | 0) >>> 0 <= ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
        const _tmp$2 = q - 1 | 0;
        const _p$2 = i + 1 | 0;
        j = _tmp$2 - (((Math.imul(_p$2, 1217359) >> 19) + 1 | 0) - 61 | 0) | 0;
        last_removed_digit = (_M0FPC15float25f2s__mul__pow5__div__pow2(mv, i + 1 | 0, j) >>> 0) % (10 >>> 0) | 0;
      }
      if (q <= 1) {
        vr_is_trailing_zeros = true;
        if (even) {
          vm_is_trailing_zeros = mm_shift === 1;
        } else {
          vp = (vp >>> 0) - (1 >>> 0) | 0;
        }
      } else {
        if (q < 31) {
          const _p$2 = q - 1 | 0;
          vr_is_trailing_zeros = (mv & ((1 << _p$2 >>> 0) - (1 >>> 0) | 0)) === 0;
        }
      }
    }
    let removed = 0;
    let output;
    if (vm_is_trailing_zeros || vr_is_trailing_zeros) {
      while (true) {
        if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
          vm_is_trailing_zeros = vm_is_trailing_zeros && ((vm >>> 0) - ((Math.imul((vm >>> 0) / (10 >>> 0) | 0, 10) | 0) >>> 0) | 0) === 0;
          vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
          last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
          vr = (vr >>> 0) / (10 >>> 0) | 0;
          vp = (vp >>> 0) / (10 >>> 0) | 0;
          vm = (vm >>> 0) / (10 >>> 0) | 0;
          removed = removed + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (vm_is_trailing_zeros) {
        while (true) {
          if (((vm >>> 0) % (10 >>> 0) | 0) === 0) {
            vr_is_trailing_zeros = vr_is_trailing_zeros && last_removed_digit === 0;
            last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
            vr = (vr >>> 0) / (10 >>> 0) | 0;
            vm = (vm >>> 0) / (10 >>> 0) | 0;
            removed = removed + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (vr_is_trailing_zeros && (last_removed_digit === 5 && ((vr >>> 0) % (2 >>> 0) | 0) === 0)) {
        last_removed_digit = 4;
      }
      output = vr === vm && (!even || !vm_is_trailing_zeros) || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
    } else {
      while (true) {
        if (((vp >>> 0) / (10 >>> 0) | 0) >>> 0 > ((vm >>> 0) / (10 >>> 0) | 0) >>> 0) {
          last_removed_digit = (vr >>> 0) % (10 >>> 0) | 0;
          vr = (vr >>> 0) / (10 >>> 0) | 0;
          vp = (vp >>> 0) / (10 >>> 0) | 0;
          vm = (vm >>> 0) / (10 >>> 0) | 0;
          removed = removed + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      output = vr === vm || last_removed_digit >>> 0 >= 5 >>> 0 ? (vr >>> 0) + (1 >>> 0) | 0 : vr;
    }
    return new _M0TPC15float17FloatingDecimal32(output, e10 + removed | 0);
  }
  function _M0IPC15float5FloatPB4Show10to__string(self) {
    const bits = $i32_reinterpret_f32(self);
    const ieee_mantissa = bits & 8388607;
    const ieee_exponent = bits >>> 23 & 255;
    if (ieee_exponent === 255 || ieee_exponent === 0 && ieee_mantissa === 0) {
      return String(self);
    }
    const decimal = _M0FPC15float3f2d(ieee_mantissa, ieee_exponent);
    let mantissa = decimal.mantissa;
    let exponent = decimal.exponent;
    while (true) {
      if (((mantissa >>> 0) % (10 >>> 0) | 0) === 0) {
        mantissa = (mantissa >>> 0) / (10 >>> 0) | 0;
        exponent = exponent + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const digits = _M0MPC14uint4UInt18to__string_2einner(mantissa, 10);
    const length = digits.length;
    const exp = (exponent + length | 0) - 1 | 0;
    const builder = _M0MPB13StringBuilder21StringBuilder_2einner(16);
    if ((bits >>> 31 | 0) !== 0) {
      _M0IPB13StringBuilderPB6Logger11write__char(builder, 45);
    }
    if (!(exp >= -6 && exp < 21)) {
      _M0IPB13StringBuilderPB6Logger11write__view(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, _M0IPC15float5FloatPB4Show10to__stringN6constrS1718));
      if (length > 1) {
        const _p = ".";
        builder.val = `${builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 1, undefined));
      }
      const _p = "e";
      builder.val = `${builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGcE(builder, exp < 0 ? 45 : 43);
      _M0MPB13StringBuilder13write__objectGiE(builder, exp < 0 ? -exp | 0 : exp);
    } else {
      if (exp < 0) {
        const _p = "0.";
        builder.val = `${builder.val}${_p}`;
        const _bind$3 = (-exp | 0) - 1 | 0;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$3) {
            _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        builder.val = `${builder.val}${digits}`;
      } else {
        if ((exp + 1 | 0) >= length) {
          builder.val = `${builder.val}${digits}`;
          const _bind$3 = (exp + 1 | 0) - length | 0;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$3) {
              _M0IPB13StringBuilderPB6Logger11write__char(builder, 48);
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        } else {
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, 0, exp + 1 | 0));
          const _p = ".";
          builder.val = `${builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(builder, _M0MPC16string6String21clamped__view_2einner(digits, exp + 1 | 0, undefined));
        }
      }
    }
    return builder.val;
  }
  function _M0FPC28internal7strconv10range__errGuE() {
    return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
  }
  function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
    return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
  }
  function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
  }
  function _M0FPC28internal7strconv11syntax__errGuE() {
    return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
  }
  function _M0FPC28internal7strconv11syntax__errGdE() {
    return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
  }
  function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
    let _tmp$2 = self;
    let _tmp$3 = init;
    let _tmp$4 = 0;
    while (true) {
      const str = _tmp$2;
      const ret = _tmp$3;
      const len = _tmp$4;
      _L: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          if (_x >= 48 && _x <= 57) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp$2 = _x$2;
            _tmp$3 = f(_x - 48 | 0, ret);
            _tmp$4 = len + 1 | 0;
            continue;
          } else {
            if (_x === 95) {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              _tmp$2 = _x$2;
              continue;
            } else {
              break _L;
            }
          }
        } else {
          break _L;
        }
      }
      return { _0: str, _1: ret, _2: len };
    }
  }
  function _M0FPC28internal7strconv13parse__digits(s, x) {
    return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
  }
  function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
    let x$2 = x;
    let len = 0;
    let _tmp$2 = s;
    while (true) {
      const s$2 = _tmp$2;
      let s$3;
      _L: {
        if ((s$2.end - s$2.start | 0) >= 1) {
          const _x = s$2.str.charCodeAt(s$2.start);
          if (_x >= 48 && _x <= 57) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
              len = len + 1 | 0;
              x$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
              _tmp$2 = _x$2;
              continue;
            } else {
              s$3 = s$2;
              break _L;
            }
          } else {
            if (_x === 95) {
              const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
              _tmp$2 = _x$2;
              continue;
            } else {
              s$3 = s$2;
              break _L;
            }
          }
        } else {
          s$3 = s$2;
          break _L;
        }
      }
      return { _0: s$3, _1: x$2, _2: len };
    }
  }
  function _M0FPC28internal7strconv17parse__scientific(s) {
    let s$2 = s;
    let neg_exp = false;
    let rest;
    let ch;
    _L: {
      _L$2: {
        const _bind$3 = s$2;
        if ((_bind$3.end - _bind$3.start | 0) >= 1) {
          const _x = _bind$3.str.charCodeAt(_bind$3.start);
          switch (_x) {
            case 43: {
              const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
              rest = _x$2;
              ch = _x;
              break _L$2;
            }
            case 45: {
              const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
              rest = _x$3;
              ch = _x;
              break _L$2;
            }
          }
        }
        break _L;
      }
      neg_exp = ch === 45;
      s$2 = rest;
    }
    _L$2: {
      const _bind$3 = s$2;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        if (_x >= 48 && _x <= 57) {
          const _bind$4 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS1836, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
          const _s = _bind$4._0;
          const _exp_num = _bind$4._1;
          return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
    }
    return undefined;
  }
  function _M0FPC28internal7strconv13parse__number(s) {
    let s$2;
    let negative;
    _L: {
      let rest;
      _L$2: {
        if ((s.end - s.start | 0) >= 1) {
          const _x = s.str.charCodeAt(s.start);
          switch (_x) {
            case 45: {
              const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
              s$2 = _x$2;
              negative = true;
              break _L;
            }
            case 43: {
              const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
              rest = _x$3;
              break _L$2;
            }
            default: {
              rest = s;
              break _L$2;
            }
          }
        } else {
          rest = s;
          break _L$2;
        }
      }
      s$2 = rest;
      negative = false;
      break _L;
    }
    if ((s$2.end - s$2.start | 0) === 0) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    }
    const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
    const _s = _bind$3._0;
    const _mantissa = _bind$3._1;
    const _consumed = _bind$3._2;
    let mantissa = _mantissa;
    let s$3 = _s;
    let n_digits = _consumed;
    let n_after_dot = 0;
    let exponent = 0n;
    const _bind$4 = s$3;
    if ((_bind$4.end - _bind$4.start | 0) >= 1) {
      const _x = _bind$4.str.charCodeAt(_bind$4.start);
      if (_x === 46) {
        const _x$2 = new _M0TPC16string10StringView(_bind$4.str, _bind$4.start + 1 | 0, _bind$4.end);
        s$3 = _x$2;
        const _bind$5 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
        const _new_s = _bind$5._0;
        const _new_mantissa = _bind$5._1;
        const _consumed_digit = _bind$5._2;
        s$3 = _new_s;
        mantissa = _new_mantissa;
        n_after_dot = _consumed_digit;
        exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
      }
    }
    n_digits = n_digits + n_after_dot | 0;
    if (n_digits === 0) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    }
    let exp_number = 0n;
    let rest;
    _L$2: {
      _L$3: {
        const _bind$5 = s$3;
        if ((_bind$5.end - _bind$5.start | 0) >= 1) {
          const _x = _bind$5.str.charCodeAt(_bind$5.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(_bind$5.str, _bind$5.start + 1 | 0, _bind$5.end);
              rest = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(_bind$5.str, _bind$5.start + 1 | 0, _bind$5.end);
              rest = _x$3;
              break _L$3;
            }
          }
        }
        break _L$2;
      }
      const _bind$5 = _M0FPC28internal7strconv17parse__scientific(rest);
      let _bind$6;
      if (_bind$5 === undefined) {
        return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
      } else {
        const _Some = _bind$5;
        _bind$6 = _Some;
      }
      const _new_s = _bind$6._0;
      const _exp_number_val = _bind$6._1;
      s$3 = _new_s;
      exp_number = _exp_number_val;
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    const _bind$5 = s$3;
    if ((_bind$5.end - _bind$5.start | 0) === 0) {
      if (n_digits <= 19) {
        return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
      }
      n_digits = n_digits - 19 | 0;
      let many_digits = false;
      let _tmp$2 = s.str;
      let _tmp$3 = s.start;
      let _tmp$4 = s.end;
      _L$3: while (true) {
        const s_str = _tmp$2;
        const s_start = _tmp$3;
        const s_end = _tmp$4;
        _L$4: {
          let rest$2;
          let ch;
          _L$5: {
            if ((s_end - s_start | 0) >= 1) {
              const _x = s_str.charCodeAt(s_start);
              switch (_x) {
                case 48: {
                  const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                  rest$2 = _x$2;
                  ch = _x;
                  break _L$5;
                }
                case 46: {
                  const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                  rest$2 = _x$3;
                  ch = _x;
                  break _L$5;
                }
                default: {
                  break _L$4;
                }
              }
            } else {
              break _L$4;
            }
          }
          n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
          _tmp$2 = rest$2.str;
          _tmp$3 = rest$2.start;
          _tmp$4 = rest$2.end;
          continue;
        }
        break;
      }
      if (n_digits > 0) {
        many_digits = true;
        mantissa = 0n;
        const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
        const _s$2 = _bind$6._0;
        const _new_mantissa = _bind$6._1;
        const _consumed_digit = _bind$6._2;
        mantissa = _new_mantissa;
        let _tmp$5;
        if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
          _tmp$5 = _consumed_digit;
        } else {
          if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
            const _tmp$6 = _s$2.str;
            const _bind$7 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
            let _tmp$7;
            if (_bind$7 === undefined) {
              _tmp$7 = _s$2.end;
            } else {
              const _Some = _bind$7;
              _tmp$7 = _Some;
            }
            const _x = new _M0TPC16string10StringView(_tmp$6, _tmp$7, _s$2.end);
            const _bind$8 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
            const _new_mantissa$2 = _bind$8._1;
            const _consumed_digit$2 = _bind$8._2;
            mantissa = _new_mantissa$2;
            _tmp$5 = _consumed_digit$2;
          } else {
            return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
          }
        }
        exponent = BigInt.asUintN(64, BigInt(_tmp$5));
        exponent = BigInt.asUintN(64, exponent + exp_number);
      }
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
    } else {
      return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
    }
  }
  function _M0FPC28internal7strconv15parse__inf__nan(rest) {
    let pos;
    let rest$2;
    _L: {
      let rest$3;
      _L$2: {
        if ((rest.end - rest.start | 0) >= 1) {
          const _x = rest.str.charCodeAt(rest.start);
          switch (_x) {
            case 45: {
              const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
              pos = false;
              rest$2 = _x$2;
              break _L;
            }
            case 43: {
              const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
              rest$3 = _x$3;
              break _L$2;
            }
            default: {
              rest$3 = rest;
              break _L$2;
            }
          }
        } else {
          rest$3 = rest;
          break _L$2;
        }
      }
      pos = true;
      rest$2 = rest$3;
      break _L;
    }
    let _cursor_305 = 0;
    const _input_end_307 = rest$2.end - rest$2.start | 0;
    let _accept_state_308 = -1;
    let _match_end_309 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        if ((_cursor_305 + 2 | 0) < _input_end_307) {
          let _labelled_block_result$3;
          _L$4: {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_330 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_330 < 79) {
                if (_next_char_330 < 74) {
                  if (_next_char_330 < 73) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_330 > 77) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_330 > 104) {
                  if (_next_char_330 < 110) {
                    if (_next_char_330 < 106) {
                      _labelled_block_result$3 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_330 > 110) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$5;
            _L$6: {
              const _next_char_328 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_328 < 66) {
                if (_next_char_328 < 65) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                }
              } else {
                if (_next_char_328 > 96) {
                  if (_next_char_328 < 98) {
                    _labelled_block_result$5 = undefined;
                    break _L$6;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$6;
            _L$7: {
              const _next_char_326 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_326 < 79) {
                if (_next_char_326 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                }
              } else {
                if (_next_char_326 > 109) {
                  if (_next_char_326 < 111) {
                    _labelled_block_result$6 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_305 < _input_end_307) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _accept_state_308 = 0;
              _match_end_309 = _cursor_305;
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_324 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_324 < 79) {
              if (_next_char_324 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$5;
              }
            } else {
              if (_next_char_324 > 109) {
                if (_next_char_324 < 111) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_322 < 71) {
              if (_next_char_322 < 70) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_322 > 101) {
                if (_next_char_322 < 103) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_305 < _input_end_307) {
            let _labelled_block_result$6;
            _L$7: {
              const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_320 < 74) {
                if (_next_char_320 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                }
              } else {
                if (_next_char_320 > 104) {
                  if (_next_char_320 < 106) {
                    _labelled_block_result$6 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if ((_cursor_305 + 3 | 0) < _input_end_307) {
              let _labelled_block_result$7;
              _L$8: {
                const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
                _cursor_305 = _cursor_305 + 1 | 0;
                if (_next_char_318 < 79) {
                  if (_next_char_318 < 78) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  }
                } else {
                  if (_next_char_318 > 109) {
                    if (_next_char_318 < 111) {
                      _labelled_block_result$7 = undefined;
                      break _L$8;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              let _labelled_block_result$8;
              _L$9: {
                const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
                _cursor_305 = _cursor_305 + 1 | 0;
                if (_next_char_316 < 74) {
                  if (_next_char_316 < 73) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  }
                } else {
                  if (_next_char_316 > 104) {
                    if (_next_char_316 < 106) {
                      _labelled_block_result$8 = undefined;
                      break _L$9;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              let _labelled_block_result$9;
              _L$10: {
                const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
                _cursor_305 = _cursor_305 + 1 | 0;
                if (_next_char_314 < 85) {
                  if (_next_char_314 < 84) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  }
                } else {
                  if (_next_char_314 > 115) {
                    if (_next_char_314 < 117) {
                      _labelled_block_result$9 = undefined;
                      break _L$10;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              let _labelled_block_result$10;
              _L$11: {
                const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
                _cursor_305 = _cursor_305 + 1 | 0;
                if (_next_char_312 < 90) {
                  if (_next_char_312 < 89) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  }
                } else {
                  if (_next_char_312 > 120) {
                    if (_next_char_312 < 122) {
                      _labelled_block_result$10 = undefined;
                      break _L$11;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              if (_cursor_305 < _input_end_307) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$2 = undefined;
                break _L$3;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          } else {
            _labelled_block_result$2 = undefined;
            break _L$3;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      _accept_state_308 = 1;
      _match_end_309 = _cursor_305;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_308;
    switch (_bind$3) {
      case 0: {
        return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
      }
      case 1: {
        return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
      }
      default: {
        return _M0FPC28internal7strconv11syntax__errGdE();
      }
    }
  }
  function _M0FPC28internal7strconv12checked__mul(a, b) {
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
      return _M0FPC28internal7strconv12checked__mulN6constrS1964;
    }
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
      return b;
    }
    if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
      return a;
    }
    if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
      return undefined;
    }
    if (b === 0n) {
      $panic();
    }
    const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
    if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
      return undefined;
    }
    return BigInt.asUintN(64, a * b);
  }
  function _M0FPC28internal7strconv17check__underscore(str) {
    if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
      let rest;
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            rest = _x$2;
            break;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            rest = _x$3;
            break;
          }
          default: {
            rest = str;
          }
        }
      } else {
        rest = str;
      }
      let rest$2;
      let allow_underscore;
      let hex;
      _L: {
        let _cursor_223 = 0;
        const _input_end_225 = rest.end - rest.start | 0;
        let _accept_state_226 = -1;
        let _match_end_227 = -1;
        let _labelled_block_result;
        _L$2: {
          if ((_cursor_223 + 1 | 0) < _input_end_225) {
            if (rest.str.charCodeAt(rest.start + _cursor_223 | 0) === 48) {
              _cursor_223 = _cursor_223 + 1 | 0;
              let _labelled_block_result$2;
              _L$3: {
                let _labelled_block_result$3;
                _L$4: {
                  let _labelled_block_result$4;
                  _L$5: {
                    const _next_char_229 = rest.str.charCodeAt(rest.start + _cursor_223 | 0);
                    _cursor_223 = _cursor_223 + 1 | 0;
                    if (_next_char_229 < 89) {
                      if (_next_char_229 < 79) {
                        if (_next_char_229 === 66) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        if (_next_char_229 > 79) {
                          if (_next_char_229 < 88) {
                            _labelled_block_result = undefined;
                            break _L$2;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          }
                        } else {
                          _labelled_block_result$3 = undefined;
                          break _L$4;
                        }
                      }
                    } else {
                      if (_next_char_229 > 97) {
                        if (_next_char_229 < 112) {
                          if (_next_char_229 < 99) {
                            _labelled_block_result$2 = undefined;
                            break _L$3;
                          } else {
                            if (_next_char_229 > 110) {
                              _labelled_block_result$3 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$2;
                            }
                          }
                        } else {
                          if (_next_char_229 > 119) {
                            if (_next_char_229 < 121) {
                              _labelled_block_result$4 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$2;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  }
                  _accept_state_226 = 2;
                  _match_end_227 = _cursor_223;
                  _labelled_block_result = undefined;
                  break _L$2;
                }
                _accept_state_226 = 1;
                _match_end_227 = _cursor_223;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_226 = 0;
              _match_end_227 = _cursor_223;
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        const _bind$3 = _accept_state_226;
        switch (_bind$3) {
          case 2: {
            const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
            rest$2 = rest$3;
            allow_underscore = true;
            hex = true;
            break _L;
          }
          case 1: {
            const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
            rest$2 = rest$4;
            allow_underscore = true;
            hex = false;
            break _L;
          }
          case 0: {
            const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_227, _input_end_225);
            rest$2 = rest$5;
            allow_underscore = true;
            hex = false;
            break _L;
          }
          default: {
            rest$2 = rest;
            allow_underscore = false;
            hex = false;
            break _L;
          }
        }
      }
      let _tmp$2 = rest$2.str;
      let _tmp$3 = rest$2.start;
      let _tmp$4 = rest$2.end;
      let _tmp$5 = allow_underscore;
      let _tmp$6 = false;
      while (true) {
        const rest_str = _tmp$2;
        const rest_start = _tmp$3;
        const rest_end = _tmp$4;
        const allow_underscore$2 = _tmp$5;
        const follow_underscore = _tmp$6;
        let rest$3;
        _L$2: {
          _L$3: {
            let rest$4;
            _L$4: {
              _L$5: {
                let rest$5;
                _L$6: {
                  let rest$6;
                  _L$7: {
                    if ((rest_end - rest_start | 0) === 0) {
                      return true;
                    } else {
                      if ((rest_end - rest_start | 0) === 1) {
                        const _x = rest_str.charCodeAt(rest_start);
                        if (_x === 95) {
                          return false;
                        } else {
                          if (_x >= 48 && _x <= 57) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            rest$6 = _x$2;
                            break _L$7;
                          } else {
                            if (_x >= 97 && _x <= 102) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 101) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x >= 65 && _x <= 70) {
                                const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                if (hex) {
                                  rest$5 = _x$2;
                                  break _L$6;
                                } else {
                                  if (_x === 69) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              } else {
                                if (_x === 46) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 43) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (_x === 45) {
                                      if (follow_underscore === true) {
                                        break _L$5;
                                      } else {
                                        const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                        rest$4 = _x$2;
                                        break _L$4;
                                      }
                                    } else {
                                      if (follow_underscore === true) {
                                        break _L$3;
                                      } else {
                                        const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                        let _tmp$7;
                                        if (_bind$3 === undefined) {
                                          _tmp$7 = rest_end;
                                        } else {
                                          const _Some = _bind$3;
                                          _tmp$7 = _Some;
                                        }
                                        const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$7, rest_end);
                                        rest$3 = _x$2;
                                        break _L$2;
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      } else {
                        const _x = rest_str.charCodeAt(rest_start);
                        if (_x === 95) {
                          if (allow_underscore$2 === false) {
                            return false;
                          } else {
                            const _bind$3 = rest_start + 1 | 0;
                            _tmp$3 = _bind$3;
                            _tmp$5 = false;
                            _tmp$6 = true;
                            continue;
                          }
                        } else {
                          if (_x >= 48 && _x <= 57) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            rest$6 = _x$2;
                            break _L$7;
                          } else {
                            if (_x >= 97 && _x <= 102) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 101) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x >= 65 && _x <= 70) {
                                const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                if (hex) {
                                  rest$5 = _x$2;
                                  break _L$6;
                                } else {
                                  if (_x === 69) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              } else {
                                if (_x === 46) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 43) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (_x === 45) {
                                      if (follow_underscore === true) {
                                        break _L$5;
                                      } else {
                                        const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                        rest$4 = _x$2;
                                        break _L$4;
                                      }
                                    } else {
                                      if (follow_underscore === true) {
                                        break _L$3;
                                      } else {
                                        const _bind$3 = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                        let _tmp$7;
                                        if (_bind$3 === undefined) {
                                          _tmp$7 = rest_end;
                                        } else {
                                          const _Some = _bind$3;
                                          _tmp$7 = _Some;
                                        }
                                        const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$7, rest_end);
                                        rest$3 = _x$2;
                                        break _L$2;
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                  _tmp$2 = rest$6.str;
                  _tmp$3 = rest$6.start;
                  _tmp$4 = rest$6.end;
                  _tmp$5 = true;
                  _tmp$6 = false;
                  continue;
                }
                _tmp$2 = rest$5.str;
                _tmp$3 = rest$5.start;
                _tmp$4 = rest$5.end;
                _tmp$5 = true;
                _tmp$6 = false;
                continue;
              }
              return false;
            }
            _tmp$2 = rest$4.str;
            _tmp$3 = rest$4.start;
            _tmp$4 = rest$4.end;
            _tmp$5 = false;
            _tmp$6 = false;
            continue;
          }
          return false;
        }
        _tmp$2 = rest$3.str;
        _tmp$3 = rest$3.start;
        _tmp$4 = rest$3.end;
        _tmp$5 = false;
        _tmp$6 = false;
        continue;
      }
    } else {
      return true;
    }
  }
  function _M0FPC28internal7strconv14eisel__umul128(a, b) {
    const a_lo = BigInt.asUintN(64, a & 4294967295n);
    const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(32 & 63));
    const b_lo = BigInt.asUintN(64, b & 4294967295n);
    const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(32 & 63));
    const x = BigInt.asUintN(64, a_lo * b_lo);
    const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
    const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & 4294967295n));
    const hi = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
    return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), hi);
  }
  function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
    if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
      return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
    }
    if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
      return _M0FPC16double14not__a__number;
    }
    const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
    const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
    const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
    const _p = table_index + 1 | 0;
    const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
    const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
    const leading_zeros = $i64_clz(mantissa);
    const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
    let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
    const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
    let product_hi = product.hi;
    let product_lo = product.lo;
    if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
      const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
      let merged_hi = product_hi;
      const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
      if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
        merged_hi = BigInt.asUintN(64, merged_hi + 1n);
      }
      if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
        return _M0FPC16double14not__a__number;
      }
      product_hi = merged_hi;
      product_lo = merged_lo;
    }
    const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
    let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
    result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
    if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
      return _M0FPC16double14not__a__number;
    }
    result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
      result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
      result_exp2 = result_exp2 + 1 | 0;
    }
    if (result_exp2 <= 0 || result_exp2 >= 2047) {
      return _M0FPC16double14not__a__number;
    }
    const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
    let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
    if (negative) {
      result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
    }
    return $i64_reinterpret_f64(result_bits);
  }
  function _M0MPC28internal7strconv7Decimal9new__priv() {
    return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
  }
  function _M0MPC28internal7strconv7Decimal4trim(self) {
    while (true) {
      let _tmp$2;
      if (self.digits_num > 0) {
        const _tmp$3 = self.digits;
        const _tmp$4 = self.digits_num - 1 | 0;
        _tmp$2 = (_tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob()) === 0;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        self.digits_num = self.digits_num - 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (self.digits_num === 0) {
      self.decimal_point = 0;
      return;
    } else {
      return;
    }
  }
  function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
    const d = _M0MPC28internal7strconv7Decimal9new__priv();
    let has_dp = false;
    let has_digits = false;
    let rest;
    _L: {
      _L$2: {
        if ((str.end - str.start | 0) >= 1) {
          const _x = str.str.charCodeAt(str.start);
          switch (_x) {
            case 45: {
              const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              d.negative = true;
              rest = _x$2;
              break;
            }
            case 43: {
              rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
              break;
            }
            default: {
              break _L$2;
            }
          }
        } else {
          break _L$2;
        }
        break _L;
      }
      rest = str;
    }
    let rest$2;
    let _tmp$2 = rest;
    while (true) {
      const rest$3 = _tmp$2;
      let rest$4;
      _L$2: {
        _L$3: {
          if ((rest$3.end - rest$3.start | 0) >= 1) {
            const _x = rest$3.str.charCodeAt(rest$3.start);
            if (_x === 95) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              _tmp$2 = _x$2;
              continue;
            } else {
              if (_x === 46) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                if (!has_dp) {
                  has_dp = true;
                  d.decimal_point = d.digits_num;
                  _tmp$2 = _x$2;
                  continue;
                } else {
                  const _bind$3 = _M0FPC28internal7strconv11syntax__errGuE();
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              } else {
                if (_x >= 48 && _x <= 57) {
                  const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                  has_digits = true;
                  if (_x === 48 && d.digits_num === 0) {
                    d.decimal_point = d.decimal_point - 1 | 0;
                    _tmp$2 = _x$2;
                    continue;
                  }
                  if (d.digits_num < d.digits.length) {
                    const _tmp$3 = d.digits;
                    const _tmp$4 = d.digits_num;
                    if (_tmp$4 >>> 0 < _tmp$3.length) {
                      _tmp$3[_tmp$4] = (_x - 48 | 0) & 255;
                    } else {
                      $oob();
                    }
                    d.digits_num = d.digits_num + 1 | 0;
                  } else {
                    if (!has_dp) {
                      d.overflowed = d.overflowed + 1 | 0;
                    }
                    if (_x !== 48) {
                      d.truncated = true;
                    }
                  }
                  _tmp$2 = _x$2;
                  continue;
                } else {
                  rest$4 = rest$3;
                  break _L$3;
                }
              }
            }
          } else {
            rest$4 = rest$3;
            break _L$3;
          }
          break _L$2;
        }
        rest$2 = rest$4;
        break;
      }
      continue;
    }
    if (has_digits) {
      if (!has_dp) {
        d.decimal_point = d.digits_num;
      }
      let rest$3;
      let rest$4;
      _L$2: {
        _L$3: {
          if ((rest$2.end - rest$2.start | 0) >= 1) {
            const _x = rest$2.str.charCodeAt(rest$2.start);
            switch (_x) {
              case 101: {
                const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                rest$4 = _x$2;
                break _L$3;
              }
              case 69: {
                const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
                rest$4 = _x$3;
                break _L$3;
              }
              default: {
                rest$3 = rest$2;
              }
            }
          } else {
            rest$3 = rest$2;
          }
          break _L$2;
        }
        let exp_sign = 1;
        let rest$5;
        if ((rest$4.end - rest$4.start | 0) >= 1) {
          const _x = rest$4.str.charCodeAt(rest$4.start);
          switch (_x) {
            case 43: {
              rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
              break;
            }
            case 45: {
              const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
              exp_sign = -1;
              rest$5 = _x$2;
              break;
            }
            default: {
              rest$5 = rest$4;
            }
          }
        } else {
          rest$5 = rest$4;
        }
        _L$4: {
          _L$5: {
            if ((rest$5.end - rest$5.start | 0) >= 1) {
              const _x = rest$5.str.charCodeAt(rest$5.start);
              if (_x >= 48 && _x <= 57) {
                const effective_dp = d.decimal_point + d.overflowed | 0;
                const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
                let exp = 0;
                let rest$6;
                let _tmp$3 = rest$5;
                while (true) {
                  const rest$7 = _tmp$3;
                  let rest$8;
                  _L$6: {
                    if ((rest$7.end - rest$7.start | 0) >= 1) {
                      const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                      if (_x$2 === 95) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        _tmp$3 = _x$3;
                        continue;
                      } else {
                        if (_x$2 >= 48 && _x$2 <= 57) {
                          const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                          if (exp < exp_limit) {
                            exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                            if (exp > exp_limit) {
                              exp = exp_limit;
                            }
                          }
                          _tmp$3 = _x$3;
                          continue;
                        } else {
                          rest$8 = rest$7;
                          break _L$6;
                        }
                      }
                    } else {
                      rest$8 = rest$7;
                      break _L$6;
                    }
                  }
                  rest$6 = rest$8;
                  break;
                }
                d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
                rest$3 = rest$6;
              } else {
                break _L$5;
              }
            } else {
              break _L$5;
            }
            break _L$4;
          }
          const _bind$3 = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            rest$3 = _ok._0;
          } else {
            return _bind$3;
          }
        }
      }
      if ((rest$3.end - rest$3.start | 0) === 0) {
        _M0MPC28internal7strconv7Decimal4trim(d);
        return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
      } else {
        return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  }
  function _M0FPC28internal7strconv20parse__decimal__priv(str) {
    return _M0FPC28internal7strconv26parse__decimal__from__view(str);
  }
  function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
    const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
    let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
    const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
    if (negative) {
      bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
    }
    return bits;
  }
  function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
    if (d < 0 || d >= self.digits_num) {
      return false;
    }
    let _tmp$2;
    const _tmp$3 = self.digits;
    if ((d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) === 5) {
      _tmp$2 = (d + 1 | 0) === self.digits_num;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      if (self.truncated) {
        return true;
      }
      let _tmp$4;
      if (d > 0) {
        const _tmp$5 = self.digits;
        const _tmp$6 = d - 1 | 0;
        _tmp$4 = ((_tmp$6 >>> 0 < _tmp$5.length ? _tmp$5[_tmp$6] : $oob()) % 2 | 0) !== 0;
      } else {
        _tmp$4 = false;
      }
      return _tmp$4;
    }
    const _tmp$4 = self.digits;
    return (d >>> 0 < _tmp$4.length ? _tmp$4[d] : $oob()) >= 5;
  }
  function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
    if (self.decimal_point > 20) {
      return 18446744073709551615n;
    }
    let _tmp$2 = 0n;
    let _tmp$3 = 0;
    while (true) {
      const n = _tmp$2;
      const i = _tmp$3;
      if (i < self.decimal_point && i < self.digits_num) {
        const _tmp$4 = BigInt.asUintN(64, n * 10n);
        const _tmp$5 = self.digits;
        const _p = i >>> 0 < _tmp$5.length ? _tmp$5[i] : $oob();
        _tmp$2 = BigInt.asUintN(64, _tmp$4 + BigInt.asUintN(64, BigInt(_p)));
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        let n$2;
        let _tmp$4 = n;
        let _tmp$5 = i;
        while (true) {
          const n$3 = _tmp$4;
          const i$2 = _tmp$5;
          if (i$2 < self.decimal_point) {
            _tmp$4 = BigInt.asUintN(64, n$3 * 10n);
            _tmp$5 = i$2 + 1 | 0;
            continue;
          } else {
            n$2 = n$3;
            break;
          }
        }
        return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
      }
    }
  }
  function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
    const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
    const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
    const _bind$3 = cheat_num.length;
    let less;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        const code_unit = cheat_num.charCodeAt(i);
        if (i >= self.digits_num) {
          less = true;
          break;
        }
        const d = code_unit - 48 | 0;
        const _tmp$3 = self.digits;
        if ((i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) !== d) {
          const _tmp$4 = self.digits;
          less = (i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob()) < d;
          break;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        less = false;
        break;
      }
    }
    return less ? new_digits - 1 | 0 : new_digits;
  }
  function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
    const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
    let read_index = self.digits_num - 1 | 0;
    let write_index = self.digits_num + new_digits | 0;
    let acc = 0n;
    while (true) {
      if (read_index >= 0) {
        const _tmp$2 = self.digits;
        const _tmp$3 = read_index;
        const _p = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
        const d = BigInt.asUintN(64, BigInt(_p));
        acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
        if (10n === 0n) {
          $panic();
        }
        const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
        const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
        write_index = write_index - 1 | 0;
        if (write_index < self.digits.length) {
          const _tmp$4 = self.digits;
          const _tmp$5 = write_index;
          if (_tmp$5 >>> 0 < _tmp$4.length) {
            _tmp$4[_tmp$5] = rem & 255;
          } else {
            $oob();
          }
        } else {
          if (rem !== 0) {
            self.truncated = true;
          }
        }
        acc = quo;
        read_index = read_index - 1 | 0;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
        if (10n === 0n) {
          $panic();
        }
        const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
        const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
        write_index = write_index - 1 | 0;
        if (write_index < self.digits.length) {
          const _tmp$2 = self.digits;
          const _tmp$3 = write_index;
          if (_tmp$3 >>> 0 < _tmp$2.length) {
            _tmp$2[_tmp$3] = rem & 255;
          } else {
            $oob();
          }
        } else {
          if (rem !== 0) {
            self.truncated = true;
          }
        }
        acc = quo;
        continue;
      } else {
        break;
      }
    }
    self.digits_num = self.digits_num + new_digits | 0;
    if (self.digits_num > self.digits.length) {
      self.digits_num = self.digits.length;
    }
    self.decimal_point = self.decimal_point + new_digits | 0;
    _M0MPC28internal7strconv7Decimal4trim(self);
  }
  function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
    let read_index = 0;
    let write_index = 0;
    let acc = 0n;
    while (true) {
      if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
        if (read_index >= self.digits_num) {
          while (true) {
            if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
              acc = BigInt.asUintN(64, acc * 10n);
              read_index = read_index + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break;
        }
        const _tmp$2 = self.digits;
        const _tmp$3 = read_index;
        const d = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
        acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
        read_index = read_index + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
    const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
    while (true) {
      if (read_index < self.digits_num) {
        const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
        acc = BigInt.asUintN(64, acc & mask);
        const _tmp$4 = self.digits;
        const _tmp$5 = read_index;
        const d = _tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob();
        acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
        read_index = read_index + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
        const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
        if (write_index < self.digits.length) {
          const _tmp$2 = self.digits;
          const _tmp$3 = write_index;
          if (_tmp$3 >>> 0 < _tmp$2.length) {
            _tmp$2[_tmp$3] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
          } else {
            $oob();
          }
          write_index = write_index + 1 | 0;
        } else {
          if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
            self.truncated = true;
          }
        }
        acc = BigInt.asUintN(64, acc & mask);
        acc = BigInt.asUintN(64, acc * 10n);
        continue;
      } else {
        break;
      }
    }
    self.digits_num = write_index;
    _M0MPC28internal7strconv7Decimal4trim(self);
  }
  function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
    if (self.digits_num === 0) {
      return undefined;
    }
    let s$2 = s;
    if (s$2 > 0) {
      while (true) {
        if (s$2 > 59) {
          _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
          s$2 = s$2 - 59 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
    }
    if (s$2 < 0) {
      while (true) {
        if (s$2 < -59) {
          _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
          s$2 = s$2 + 59 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
      return;
    } else {
      return;
    }
  }
  function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
    let exponent = 0;
    let mantissa = 0n;
    const effective_dp = self.decimal_point + self.overflowed | 0;
    if (self.digits_num === 0 || effective_dp < -330) {
      mantissa = 0n;
      exponent = _M0FPC28internal7strconv12double__info.bias;
      const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
    }
    if (self.decimal_point > 310) {
      const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    self.decimal_point = self.decimal_point + self.overflowed | 0;
    while (true) {
      if (self.decimal_point > 0) {
        let n;
        if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
          n = 60;
        } else {
          const _p = self.decimal_point;
          n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
        }
        _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
        exponent = exponent + n | 0;
        continue;
      } else {
        break;
      }
    }
    while (true) {
      let _tmp$2;
      if (self.decimal_point < 0) {
        _tmp$2 = true;
      } else {
        let _tmp$3;
        if (self.decimal_point === 0) {
          const _tmp$4 = self.digits;
          _tmp$3 = (0 >>> 0 < _tmp$4.length ? _tmp$4[0] : $oob()) < 5;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      }
      if (_tmp$2) {
        let n;
        if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
          n = 60;
        } else {
          const _p = -self.decimal_point | 0;
          n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
        }
        _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
        exponent = exponent - n | 0;
        continue;
      } else {
        break;
      }
    }
    exponent = exponent - 1 | 0;
    if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
      const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
    }
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
    _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
    mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
    if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
      mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
      exponent = exponent + 1 | 0;
      if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
        const _bind$3 = _M0FPC28internal7strconv10range__errGuE();
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
      }
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
      exponent = _M0FPC28internal7strconv12double__info.bias;
    }
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
    const _p = exponent & 31;
    return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
  }
  function _M0MPC28internal7strconv6Number14is__fast__path(self) {
    return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
  }
  function _M0MPC28internal7strconv6Number15try__fast__path(self) {
    if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
      let value;
      if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
        const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
        value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
      } else {
        const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
        const _tmp$2 = self.mantissa;
        const _p = Number(BigInt.asIntN(32, shift)) | 0;
        const _bind$3 = _M0FPC28internal7strconv12checked__mul(_tmp$2, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
        if (_bind$3 === undefined) {
          return _M0DTPC16option6OptionGdE4None__;
        } else {
          const _Some = _bind$3;
          const _mantissa = _Some;
          if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
            return _M0DTPC16option6OptionGdE4None__;
          }
          value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
        }
      }
      return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
    } else {
      return _M0DTPC16option6OptionGdE4None__;
    }
  }
  function _M0FPC28internal7strconv13parse__double(str) {
    if (!((str.end - str.start | 0) === 0)) {
      if (_M0FPC28internal7strconv17check__underscore(str)) {
        const _bind$3 = _M0FPC28internal7strconv13parse__number(str);
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          return _bind$3;
        }
        if (_bind$4 === undefined) {
          return _M0FPC28internal7strconv15parse__inf__nan(str);
        } else {
          const _Some = _bind$4;
          const _num = _Some;
          const _bind$5 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
          if (_bind$5.$tag === 1) {
            const _Some$2 = _bind$5;
            const _value = _Some$2._0;
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
          } else {
            const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
            if (fast !== fast) {
              const _bind$6 = _M0FPC28internal7strconv20parse__decimal__priv(str);
              let _tmp$2;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$2 = _ok._0;
              } else {
                return _bind$6;
              }
              return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp$2);
            } else {
              return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
            }
          }
        }
      } else {
        return _M0FPC28internal7strconv11syntax__errGdE();
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
  function _M0IPC14json4JsonPB2Eq5equal(a, b) {
    switch (a.$tag) {
      case 0: {
        if (b.$tag === 0) {
          return true;
        } else {
          return false;
        }
      }
      case 1: {
        if (b.$tag === 1) {
          return true;
        } else {
          return false;
        }
      }
      case 2: {
        if (b.$tag === 2) {
          return true;
        } else {
          return false;
        }
      }
      case 3: {
        const _Number = a;
        const _a_num = _Number._0;
        if (b.$tag === 3) {
          const _Number$2 = b;
          const _b_num = _Number$2._0;
          return _a_num === _b_num;
        } else {
          return false;
        }
      }
      case 4: {
        const _String = a;
        const _a_str = _String._0;
        if (b.$tag === 4) {
          const _String$2 = b;
          const _b_str = _String$2._0;
          return _a_str === _b_str;
        } else {
          return false;
        }
      }
      case 5: {
        const _Array = a;
        const _a_arr = _Array._0;
        if (b.$tag === 5) {
          const _Array$2 = b;
          const _b_arr = _Array$2._0;
          return _M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(_a_arr, _b_arr);
        } else {
          return false;
        }
      }
      default: {
        const _Object = a;
        const _a_obj = _Object._0;
        if (b.$tag === 6) {
          const _Object$2 = b;
          const _b_obj = _Object$2._0;
          return _M0IPB3MapPB2Eq5equalGsRPC14json4JsonE(_a_obj, _b_obj);
        } else {
          return false;
        }
      }
    }
  }
  function _M0MPC14json4Json4JsonGdE(value) {
    return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
  }
  function _M0FPC14json20offset__to__position(input, offset) {
    const _bind$3 = _M0MPC16string10StringView11code__units(input);
    const _bind$4 = _bind$3.end - _bind$3.start | 0;
    const _bind$5 = offset < 0 ? 0 : offset > _bind$4 ? _bind$4 : offset;
    const _bind_buf = _bind$3.buf;
    const _bind_start = _bind$3.start;
    const _bind_end = _bind$5 + _bind$3.start | 0;
    const _bind$6 = _bind_end - _bind_start | 0;
    let _tmp$2 = 0;
    let _tmp$3 = 1;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$2;
      const line = _tmp$3;
      const column = _tmp$4;
      if (_ < _bind$6) {
        const code_unit = _bind_buf[_bind_start + _ | 0];
        if (code_unit === 10) {
          _tmp$2 = _ + 1 | 0;
          _tmp$3 = line + 1 | 0;
          _tmp$4 = 0;
          continue;
        } else {
          _tmp$2 = _ + 1 | 0;
          _tmp$4 = column + 1 | 0;
          continue;
        }
      } else {
        return new _M0TPC14json8Position(line, column);
      }
    }
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
    const offset = ctx.offset + shift | 0;
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
  }
  function _M0IPC14json10ParseErrorPB4Show6output(self, logger) {
    switch (self.$tag) {
      case 6: {
        const _InvalidChar = self;
        const _x = _InvalidChar._0;
        const _line = _x.line;
        const _column = _x.column;
        const _c = _InvalidChar._1;
        logger.method_table.method_0(logger.self, "Invalid character ");
        logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char14escape_2einner(_c, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, " at line ");
        logger.method_table.method_4(logger.self, { self: _line, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, ", column ");
        logger.method_table.method_4(logger.self, { self: _column, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        return;
      }
      case 5: {
        logger.method_table.method_0(logger.self, "Unexpected end of file");
        return;
      }
      case 2: {
        const _DuplicateKey = self;
        const _x$2 = _DuplicateKey._0;
        const _line$2 = _x$2.line;
        const _column$2 = _x$2.column;
        const _key = _DuplicateKey._1;
        logger.method_table.method_0(logger.self, "Duplicate key ");
        logger.method_table.method_4(logger.self, { self: _M0MPC16string6String14escape_2einner(_key, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, " at line ");
        logger.method_table.method_4(logger.self, { self: _line$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, ", column ");
        logger.method_table.method_4(logger.self, { self: _column$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        return;
      }
      case 4: {
        const _InvalidNumber = self;
        const _x$3 = _InvalidNumber._0;
        const _line$3 = _x$3.line;
        const _column$3 = _x$3.column;
        const _s = _InvalidNumber._1;
        logger.method_table.method_0(logger.self, "Invalid number ");
        logger.method_table.method_4(logger.self, { self: _s, method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, " at line ");
        logger.method_table.method_4(logger.self, { self: _line$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, ", column ");
        logger.method_table.method_4(logger.self, { self: _column$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        return;
      }
      case 3: {
        const _InvalidIdentEscape = self;
        const _x$4 = _InvalidIdentEscape._0;
        const _line$4 = _x$4.line;
        const _column$4 = _x$4.column;
        logger.method_table.method_0(logger.self, "Invalid escape sequence in identifier at line ");
        logger.method_table.method_4(logger.self, { self: _line$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        logger.method_table.method_0(logger.self, ", column ");
        logger.method_table.method_4(logger.self, { self: _column$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
        return;
      }
      default: {
        logger.method_table.method_0(logger.self, "Depth limit exceeded, please increase the max_nesting_depth parameter");
        return;
      }
    }
  }
  function _M0IPC13int3IntPC14json6ToJson8to__json(self) {
    const _p = self + 0;
    const _p$2 = undefined;
    return new _M0DTPC14json4Json6Number(_p, _p$2);
  }
  function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
    if (self !== self) {
      const _p = "NaN";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self > $i64_reinterpret_f64(9218868437227405311n)) {
        const _p = "Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        if (self < $i64_reinterpret_f64(18442240474082181119n)) {
          const _p = "-Infinity";
          return new _M0DTPC14json4Json6String(_p);
        } else {
          const _p = undefined;
          return new _M0DTPC14json4Json6Number(self, _p);
        }
      }
    }
  }
  function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(self) {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(self.len);
    const _p$2 = self.len;
    const _p$3 = self.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = new _M0DTPC14json4Json6String(_p$5);
        _p.buf[_p$4] = _p$6;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC14json4Json5Array(_p);
  }
  function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
    const end = ctx.end_offset;
    let _tmp$2;
    let _tmp$3 = ctx.offset;
    _L: while (true) {
      const offset = _tmp$3;
      if (offset >= end) {
        _tmp$2 = offset;
        break;
      }
      _L$2: {
        const _bind$3 = ctx.input;
        const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + offset | 0);
        switch (_bind$4) {
          case 32: {
            break _L$2;
          }
          case 9: {
            break _L$2;
          }
          case 13: {
            break _L$2;
          }
          case 10: {
            break _L$2;
          }
          default: {
            _tmp$2 = offset;
            break _L;
          }
        }
      }
      _tmp$3 = offset + 1 | 0;
      continue;
    }
    ctx.offset = _tmp$2;
  }
  function _M0FPC14json12checked__mul(a, b) {
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
      return _M0FPC14json12checked__mulN6constrS2288;
    }
    if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
      return b;
    }
    if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
      return a;
    }
    if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
      return undefined;
    }
    if (b === 0n) {
      $panic();
    }
    const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
    return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
  }
  function _M0FPC14json23json__pow10__fast__path(exponent) {
    const _p = exponent & 31;
    return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
  }
  function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
    if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
      return self.negative ? -0 : 0;
    }
    if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
      return _M0FPC16double14not__a__number;
    }
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - 22n);
      const _tmp$2 = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind$3 = _M0FPC14json12checked__mul(_tmp$2, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
      if (_bind$3 === undefined) {
        return _M0FPC16double14not__a__number;
      } else {
        const _Some = _bind$3;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
          return _M0FPC16double14not__a__number;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
      }
    }
    return self.negative ? -value : value;
  }
  function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
    const _bind$3 = ctx.input;
    const negative = _bind$3.str.charCodeAt(_bind$3.start + start | 0) === 45;
    const number_start = negative ? start + 1 | 0 : start;
    let _tmp$2 = number_start;
    let _tmp$3 = 0n;
    while (true) {
      const i = _tmp$2;
      const acc = _tmp$3;
      if (i >= end) {
        const value = negative ? BigInt.asUintN(64, -acc) : acc;
        const _bind$4 = $f64_convert_i64(BigInt.asIntN(64, value));
        const _bind$5 = undefined;
        return new _M0TPC14json11LexedNumber(_bind$5, _bind$4);
      }
      const _bind$4 = ctx.input;
      const digit = BigInt.asUintN(64, BigInt(_bind$4.str.charCodeAt(_bind$4.start + i | 0) - 48 | 0));
      if (10n === 0n) {
        $panic();
      }
      if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, 9007199254740991n - digit)) / BigInt.asIntN(64, 10n)))) {
        const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
        let _try_err;
        _L: {
          const _bind$5 = _M0FPC28internal7strconv13parse__double(s);
          let value;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            value = _ok._0;
          } else {
            const _err = _bind$5;
            _try_err = _err._0;
            break _L;
          }
          const _bind$6 = s;
          return new _M0TPC14json11LexedNumber(_bind$6, value);
        }
        let _tmp$4;
        if (negative) {
          const _bind$5 = s;
          _tmp$4 = new _M0TPC14json11LexedNumber(_bind$5, _M0FPC16double13neg__infinity);
        } else {
          const _bind$5 = s;
          _tmp$4 = new _M0TPC14json11LexedNumber(_bind$5, _M0FPC16double8infinity);
        }
        return _tmp$4;
      }
      _tmp$2 = i + 1 | 0;
      _tmp$3 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
      continue;
    }
  }
  function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
    const _bind$3 = ctx.input;
    const negative = _bind$3.str.charCodeAt(_bind$3.start + start | 0) === 45;
    let has_decimal = false;
    let has_exponent = false;
    let exponent_negative = false;
    let exponent_part = 0n;
    let fractional_digits = 0;
    let mantissa = 0n;
    let significant_digits = 0;
    let seen_nonzero = false;
    const _bind$4 = negative ? start + 1 | 0 : start;
    let _tmp$2 = _bind$4;
    while (true) {
      const i = _tmp$2;
      if (i < end) {
        _L: {
          _L$2: {
            const _bind$5 = ctx.input;
            const _bind$6 = _bind$5.str.charCodeAt(_bind$5.start + i | 0);
            if (_bind$6 >= 48 && _bind$6 <= 57) {
              const digit = _bind$6 - 48 | 0;
              if (has_exponent) {
                if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                  const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                  exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
                }
              } else {
                if (has_decimal) {
                  fractional_digits = fractional_digits + 1 | 0;
                }
                if (digit !== 0 || seen_nonzero) {
                  seen_nonzero = true;
                  significant_digits = significant_digits + 1 | 0;
                  if (significant_digits <= 19) {
                    mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                  }
                }
              }
            } else {
              if (_bind$6 === 46) {
                has_decimal = true;
              } else {
                if (_bind$6 === 101) {
                  break _L$2;
                } else {
                  if (_bind$6 === 69) {
                    break _L$2;
                  }
                }
              }
            }
            break _L;
          }
          has_exponent = true;
          if ((i + 1 | 0) < end) {
            const _bind$5 = ctx.input;
            const next = _bind$5.str.charCodeAt(_bind$5.start + (i + 1 | 0) | 0);
            if (next === 45) {
              exponent_negative = true;
            }
          }
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
    return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
  }
  function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
    const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
    if (scan.is_integer) {
      if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
        const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
        const value = scan.negative ? -v : v;
        const _bind$3 = undefined;
        return new _M0TPC14json11LexedNumber(_bind$3, value);
      }
      return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
    }
    const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
    if (!(fast !== fast)) {
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, fast);
    }
    if (!scan.many_digits) {
      const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
      if (!(fast$2 !== fast$2)) {
        const _bind$3 = undefined;
        return new _M0TPC14json11LexedNumber(_bind$3, fast$2);
      }
    }
    const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    let _try_err;
    _L: {
      const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
      let d;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        d = _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L;
      }
      const _bind$4 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$4, d);
    }
    if (scan.negative) {
      const _bind$3 = s;
      return new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
    } else {
      const _bind$3 = s;
      return new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
    }
  }
  function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
    const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
    if (ctx.preserve_number_repr) {
      const _bind$3 = number.value;
      const _bind$4 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      return new _M0TPC14json11LexedNumber(_bind$4, _bind$3);
    } else {
      return number;
    }
  }
  function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
    if (ctx.offset < ctx.end_offset) {
      const _tmp$2 = ctx.offset;
      const _bind$3 = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
      let _tmp$3;
      if (_bind$3 === -1) {
        _tmp$3 = 1;
      } else {
        const _Some = _bind$3;
        const _c = _Some;
        const _p = _c;
        _tmp$3 = _p <= 65535 ? 1 : 2;
      }
      ctx.offset = _tmp$2 + _tmp$3 | 0;
      return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
    } else {
      return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
    if (ctx.offset < ctx.end_offset) {
      const _tmp$2 = ctx.offset;
      const _bind$3 = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
      let _tmp$3;
      if (_bind$3 === -1) {
        _tmp$3 = 1;
      } else {
        const _Some = _bind$3;
        const _c = _Some;
        const _p = _c;
        _tmp$3 = _p <= 65535 ? 1 : 2;
      }
      ctx.offset = _tmp$2 + _tmp$3 | 0;
      return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
    } else {
      return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
    if (ctx.offset < ctx.end_offset) {
      const _tmp$2 = ctx.offset;
      const _bind$3 = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
      let _tmp$3;
      if (_bind$3 === -1) {
        _tmp$3 = 1;
      } else {
        const _Some = _bind$3;
        const _c = _Some;
        const _p = _c;
        _tmp$3 = _p <= 65535 ? 1 : 2;
      }
      ctx.offset = _tmp$2 + _tmp$3 | 0;
      return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
    } else {
      return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
    let blame;
    if (blame$46$opt === undefined) {
      blame = ctx.offset;
    } else {
      const _Some = blame$46$opt;
      blame = _Some;
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
  }
  function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
    let blame;
    if (blame$46$opt === undefined) {
      blame = ctx.offset;
    } else {
      const _Some = blame$46$opt;
      blame = _Some;
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
  }
  function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
    let _tmp$2;
    let _tmp$3 = 0;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$3;
      const r = _tmp$4;
      if (_ < n) {
        if (ctx.offset < ctx.end_offset) {
          const _bind$3 = ctx.input;
          const unit = _bind$3.str.charCodeAt(_bind$3.start + ctx.offset | 0);
          let d;
          if (unit >= 48 && unit <= 57) {
            d = unit - 48 | 0;
          } else {
            if (unit >= 65 && unit <= 70) {
              d = (unit - 65 | 0) + 10 | 0;
            } else {
              if (unit >= 97 && unit <= 102) {
                d = (unit - 97 | 0) + 10 | 0;
              } else {
                const _bind$4 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  d = _ok._0;
                } else {
                  return _bind$4;
                }
              }
            }
          }
          ctx.offset = ctx.offset + 1 | 0;
          _tmp$3 = _ + 1 | 0;
          _tmp$4 = r << 4 | d;
          continue;
        } else {
          return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
        }
      } else {
        _tmp$2 = r;
        break;
      }
    }
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp$2);
  }
  function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
  }
  function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
    const escape_start = ctx.offset - 2 | 0;
    const _bind$3 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
    let first;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      first = _ok._0;
    } else {
      return _bind$3;
    }
    if (first >= 55296 && first <= 56319) {
      _L: {
        const _bind$4 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
        if (_bind$4 === -1) {
          break _L;
        } else {
          const _Some = _bind$4;
          const _x = _Some;
          if (_x === 92) {
            const _scanner_data_461 = ctx.input;
            const _scanner_data_start_462 = _scanner_data_461.start;
            const _scan_cursor_467 = ctx.offset;
            if (_scan_cursor_467 >>> 0 > (_scanner_data_461.end - _scanner_data_461.start | 0) >>> 0) {
              $panic("lexscan: cursor is out of range");
            }
            let _cursor_458 = _scanner_data_start_462 + _scan_cursor_467 | 0;
            const _input_end_460 = _scanner_data_start_462 + (_scanner_data_461.end - _scanner_data_461.start | 0) | 0;
            const _start_459 = _cursor_458;
            let _accept_state_463 = -1;
            let _match_end_464 = -1;
            let _labelled_block_result;
            _L$2: {
              if (_cursor_458 < _input_end_460) {
                const _next_char_466 = _scanner_data_461.str.charCodeAt(_cursor_458);
                _cursor_458 = _cursor_458 + 1 | 0;
                if (_next_char_466 < 93) {
                  if (_next_char_466 < 92) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    if (_cursor_458 < _input_end_460) {
                      if (_scanner_data_461.str.charCodeAt(_cursor_458) === 117) {
                        _cursor_458 = _cursor_458 + 1 | 0;
                        _accept_state_463 = 1;
                        _match_end_464 = _cursor_458;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  if (_next_char_466 > 56319) {
                    if (_next_char_466 < 57344) {
                      _accept_state_463 = 0;
                      _match_end_464 = _cursor_458;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
            const _bind$5 = _accept_state_463;
            switch (_bind$5) {
              case 1: {
                const _p = _match_end_464 - _scanner_data_start_462 | 0;
                ctx.offset = _p;
                break;
              }
              case 0: {
                $panic("lexscan: cursor is inside a surrogate pair");
                break;
              }
              default: {
                const _p$2 = _start_459 - _scanner_data_start_462 | 0;
                ctx.offset = _p$2;
                ctx.offset = ctx.offset + 1 | 0;
                const _bind$6 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _ok._0;
                } else {
                  return _bind$6;
                }
              }
            }
            const _bind$7 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
            let second;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              second = _ok._0;
            } else {
              return _bind$7;
            }
            return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
          } else {
            break _L;
          }
        }
      }
      return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
    } else {
      return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
    }
  }
  function _M0MPC14json12ParseContext11lex__escape(ctx) {
    const i = ctx.offset;
    if (i < ctx.end_offset) {
      const _bind$3 = ctx.input;
      const escape = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
      ctx.offset = i + 1 | 0;
      _L: {
        switch (escape) {
          case 98: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
          }
          case 102: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
          }
          case 110: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
          }
          case 114: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
          }
          case 116: {
            return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
          }
          case 34: {
            break _L;
          }
          case 92: {
            break _L;
          }
          case 47: {
            break _L;
          }
          case 117: {
            return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
          }
          default: {
            ctx.offset = i;
            return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
          }
        }
      }
      return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
    } else {
      return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
    const end = ctx.end_offset;
    const _p = end - run_start | 0;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
    const _p$2 = ctx.input;
    const base = _p$2.start;
    const _p$3 = ctx.input;
    const input = _p$3.str;
    let _tmp$2 = ctx.offset;
    let _tmp$3 = run_start;
    let _tmp$4 = 0;
    while (true) {
      const i = _tmp$2;
      const start = _tmp$3;
      if (i < end) {
        const unit = input.charCodeAt(base + i | 0);
        if (unit <= 92) {
          if (unit < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$3 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _ok._0;
            } else {
              return _bind$3;
            }
          }
          if (unit === 34 || unit === 92) {
            if (start < i) {
              _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
            }
            if (unit === 34) {
              ctx.offset = i + 1 | 0;
              break;
            }
            ctx.offset = i + 1 | 0;
            const _bind$3 = _M0MPC14json12ParseContext11lex__escape(ctx);
            let _tmp$5;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp$5 = _ok._0;
            } else {
              return _bind$3;
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$5);
            _tmp$2 = ctx.offset;
            _tmp$3 = ctx.offset;
            _tmp$4 = ctx.offset + 32 | 0;
            continue;
          }
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    }
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
  }
  function _M0MPC14json12ParseContext11lex__string(ctx) {
    const string_start = ctx.offset;
    const end = ctx.end_offset;
    let _tmp$2 = string_start;
    while (true) {
      const i = _tmp$2;
      if (i < end) {
        const _bind$3 = ctx.input;
        const c = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
        if (c === 34) {
          ctx.offset = i + 1 | 0;
          const _p = ctx.input;
          const base = _p.start;
          const _p$2 = ctx.input;
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
        } else {
          if (c === 92) {
            ctx.offset = i;
            const _bind$4 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$3);
          } else {
            if (c < 32) {
              ctx.offset = i + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
  function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
    if (ctx.offset < ctx.end_offset) {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
    } else {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
    if (ctx.offset < ctx.end_offset) {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
    if (ctx.offset < ctx.end_offset) {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
    } else {
      return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
  }
  function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
  }
  function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
  }
  function _M0MPC14json12ParseContext10lex__value(ctx) {
    const _scanner_data_280 = ctx.input;
    const _scanner_data_start_281 = _scanner_data_280.start;
    const _scan_cursor_315 = ctx.offset;
    if (_scan_cursor_315 >>> 0 > (_scanner_data_280.end - _scanner_data_280.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_277 = _scanner_data_start_281 + _scan_cursor_315 | 0;
    const _input_end_279 = _scanner_data_start_281 + (_scanner_data_280.end - _scanner_data_280.start | 0) | 0;
    const _start_278 = _cursor_277;
    let _accept_state_282 = -1;
    let _match_end_283 = -1;
    let _match_tag_saver_0_284 = -1;
    let _tag_0_297 = -1;
    let _labelled_block_result;
    _L: {
      let _labelled_block_result$2;
      _L$2: {
        let _labelled_block_result$3;
        _L$3: {
          let _labelled_block_result$4;
          _L$4: {
            let _labelled_block_result$5;
            _L$5: {
              let _labelled_block_result$6;
              _L$6: {
                let _labelled_block_result$7;
                _L$7: {
                  let _labelled_block_result$8;
                  _L$8: {
                    let _labelled_block_result$9;
                    _L$9: {
                      let _labelled_block_result$10;
                      _L$10: {
                        let _labelled_block_result$11;
                        _L$11: {
                          let _labelled_block_result$12;
                          _L$12: {
                            _tag_0_297 = _cursor_277;
                            if (_cursor_277 < _input_end_279) {
                              let _labelled_block_result$13;
                              _L$13: {
                                const _next_char_301 = _scanner_data_280.str.charCodeAt(_cursor_277);
                                _cursor_277 = _cursor_277 + 1 | 0;
                                if (_next_char_301 < 58) {
                                  if (_next_char_301 < 33) {
                                    if (_next_char_301 < 13) {
                                      if (_next_char_301 >= 9 && _next_char_301 <= 10) {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    } else {
                                      if (_next_char_301 > 13) {
                                        if (_next_char_301 < 32) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$13 = undefined;
                                          break _L$13;
                                        }
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    }
                                  } else {
                                    if (_next_char_301 > 33) {
                                      if (_next_char_301 < 46) {
                                        if (_next_char_301 < 35) {
                                          _labelled_block_result$10 = undefined;
                                          break _L$10;
                                        } else {
                                          if (_next_char_301 > 44) {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_301 > 47) {
                                          if (_next_char_301 < 49) {
                                            _labelled_block_result$9 = undefined;
                                            break _L$9;
                                          } else {
                                            _labelled_block_result$11 = undefined;
                                            break _L$11;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  }
                                } else {
                                  if (_next_char_301 > 90) {
                                    if (_next_char_301 < 116) {
                                      if (_next_char_301 < 103) {
                                        if (_next_char_301 < 92) {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        } else {
                                          if (_next_char_301 > 101) {
                                            _labelled_block_result$2 = undefined;
                                            break _L$2;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_301 > 109) {
                                          if (_next_char_301 < 111) {
                                            _labelled_block_result$4 = undefined;
                                            break _L$4;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_301 > 116) {
                                        if (_next_char_301 < 124) {
                                          if (_next_char_301 < 123) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_301 > 56319) {
                                            if (_next_char_301 < 57344) {
                                              _accept_state_282 = 0;
                                              _match_end_283 = _cursor_277;
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result$7 = undefined;
                                        break _L$7;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              }
                              while (true) {
                                _tag_0_297 = _cursor_277;
                                if (_cursor_277 < _input_end_279) {
                                  let _labelled_block_result$14;
                                  _L$14: {
                                    const _next_char_299 = _scanner_data_280.str.charCodeAt(_cursor_277);
                                    _cursor_277 = _cursor_277 + 1 | 0;
                                    if (_next_char_299 < 49) {
                                      if (_next_char_299 < 33) {
                                        if (_next_char_299 < 13) {
                                          if (_next_char_299 >= 9 && _next_char_299 <= 10) {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_299 > 13) {
                                            if (_next_char_299 < 32) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$14 = undefined;
                                              break _L$14;
                                            }
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        }
                                      } else {
                                        if (_next_char_299 > 33) {
                                          if (_next_char_299 < 45) {
                                            if (_next_char_299 < 35) {
                                              _labelled_block_result$10 = undefined;
                                              break _L$10;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            if (_next_char_299 > 45) {
                                              if (_next_char_299 < 48) {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              } else {
                                                _labelled_block_result$9 = undefined;
                                                break _L$9;
                                              }
                                            } else {
                                              _labelled_block_result$12 = undefined;
                                              break _L$12;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_299 > 57) {
                                        if (_next_char_299 < 110) {
                                          if (_next_char_299 < 92) {
                                            if (_next_char_299 < 91) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$3 = undefined;
                                              break _L$3;
                                            }
                                          } else {
                                            if (_next_char_299 > 101) {
                                              if (_next_char_299 < 103) {
                                                _labelled_block_result$2 = undefined;
                                                break _L$2;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          if (_next_char_299 > 110) {
                                            if (_next_char_299 < 117) {
                                              if (_next_char_299 < 116) {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              } else {
                                                _labelled_block_result$7 = undefined;
                                                break _L$7;
                                              }
                                            } else {
                                              if (_next_char_299 > 122) {
                                                if (_next_char_299 < 124) {
                                                  _labelled_block_result$3 = undefined;
                                                  break _L$3;
                                                } else {
                                                  _labelled_block_result = undefined;
                                                  break _L;
                                                }
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            }
                                          } else {
                                            _labelled_block_result$4 = undefined;
                                            break _L$4;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result$11 = undefined;
                                        break _L$11;
                                      }
                                    }
                                  }
                                  continue;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                          _accept_state_282 = 1;
                          _match_end_283 = _cursor_277;
                          if (_cursor_277 < _input_end_279) {
                            const _next_char_303 = _scanner_data_280.str.charCodeAt(_cursor_277);
                            _cursor_277 = _cursor_277 + 1 | 0;
                            if (_next_char_303 < 49) {
                              if (_next_char_303 < 48) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$9 = undefined;
                                break _L$9;
                              }
                            } else {
                              if (_next_char_303 > 57) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$11 = undefined;
                                break _L$11;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        while (true) {
                          _match_tag_saver_0_284 = _tag_0_297;
                          _accept_state_282 = 2;
                          _match_end_283 = _cursor_277;
                          if (_cursor_277 < _input_end_279) {
                            const _next_char_305 = _scanner_data_280.str.charCodeAt(_cursor_277);
                            _cursor_277 = _cursor_277 + 1 | 0;
                            if (_next_char_305 < 58) {
                              if (_next_char_305 < 47) {
                                if (_next_char_305 < 46) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$8 = undefined;
                                  break _L$8;
                                }
                              } else {
                                if (_next_char_305 > 47) {
                                  continue;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            } else {
                              if (_next_char_305 > 68) {
                                if (_next_char_305 < 101) {
                                  if (_next_char_305 < 70) {
                                    _labelled_block_result$6 = undefined;
                                    break _L$6;
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                } else {
                                  if (_next_char_305 > 101) {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  } else {
                                    _labelled_block_result$6 = undefined;
                                    break _L$6;
                                  }
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                      }
                      _accept_state_282 = 3;
                      _match_end_283 = _cursor_277;
                      _labelled_block_result = undefined;
                      break _L;
                    }
                    _match_tag_saver_0_284 = _tag_0_297;
                    _accept_state_282 = 2;
                    _match_end_283 = _cursor_277;
                    if (_cursor_277 < _input_end_279) {
                      const _next_char_306 = _scanner_data_280.str.charCodeAt(_cursor_277);
                      _cursor_277 = _cursor_277 + 1 | 0;
                      if (_next_char_306 < 69) {
                        if (_next_char_306 === 46) {
                          _labelled_block_result$8 = undefined;
                          break _L$8;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        if (_next_char_306 > 69) {
                          if (_next_char_306 === 101) {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  }
                  _accept_state_282 = 4;
                  _match_end_283 = _cursor_277;
                  if (_cursor_277 < _input_end_279) {
                    const _next_char_309 = _scanner_data_280.str.charCodeAt(_cursor_277);
                    _cursor_277 = _cursor_277 + 1 | 0;
                    if (_next_char_309 >= 48 && _next_char_309 <= 57) {
                      while (true) {
                        _match_tag_saver_0_284 = _tag_0_297;
                        _accept_state_282 = 2;
                        _match_end_283 = _cursor_277;
                        if (_cursor_277 < _input_end_279) {
                          const _next_char_308 = _scanner_data_280.str.charCodeAt(_cursor_277);
                          _cursor_277 = _cursor_277 + 1 | 0;
                          if (_next_char_308 < 69) {
                            if (_next_char_308 >= 48 && _next_char_308 <= 57) {
                              continue;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            if (_next_char_308 > 69) {
                              if (_next_char_308 === 101) {
                                _labelled_block_result$6 = undefined;
                                break _L$6;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_282 = 5;
                _match_end_283 = _cursor_277;
                if (_cursor_277 < _input_end_279) {
                  if (_scanner_data_280.str.charCodeAt(_cursor_277) === 114) {
                    _cursor_277 = _cursor_277 + 1 | 0;
                    _accept_state_282 = 5;
                    _match_end_283 = _cursor_277;
                    if (_cursor_277 < _input_end_279) {
                      if (_scanner_data_280.str.charCodeAt(_cursor_277) === 117) {
                        _cursor_277 = _cursor_277 + 1 | 0;
                        _accept_state_282 = 5;
                        _match_end_283 = _cursor_277;
                        if (_cursor_277 < _input_end_279) {
                          if (_scanner_data_280.str.charCodeAt(_cursor_277) === 101) {
                            _cursor_277 = _cursor_277 + 1 | 0;
                            _accept_state_282 = 6;
                            _match_end_283 = _cursor_277;
                            _labelled_block_result = undefined;
                            break _L;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_282 = 7;
              _match_end_283 = _cursor_277;
              if (_cursor_277 < _input_end_279) {
                let _labelled_block_result$7;
                _L$7: {
                  const _next_char_311 = _scanner_data_280.str.charCodeAt(_cursor_277);
                  _cursor_277 = _cursor_277 + 1 | 0;
                  if (_next_char_311 < 45) {
                    if (_next_char_311 === 43) {
                      _labelled_block_result$7 = undefined;
                      break _L$7;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_311 > 45) {
                      if (_next_char_311 >= 48 && _next_char_311 <= 57) {
                        _labelled_block_result$5 = undefined;
                        break _L$5;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result$7 = undefined;
                      break _L$7;
                    }
                  }
                }
                _accept_state_282 = 7;
                _match_end_283 = _cursor_277;
                if (_cursor_277 < _input_end_279) {
                  const _next_char_310 = _scanner_data_280.str.charCodeAt(_cursor_277);
                  _cursor_277 = _cursor_277 + 1 | 0;
                  if (_next_char_310 >= 48 && _next_char_310 <= 57) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            while (true) {
              _match_tag_saver_0_284 = _tag_0_297;
              _accept_state_282 = 2;
              _match_end_283 = _cursor_277;
              if (_cursor_277 < _input_end_279) {
                const _next_char_314 = _scanner_data_280.str.charCodeAt(_cursor_277);
                _cursor_277 = _cursor_277 + 1 | 0;
                if (_next_char_314 >= 48 && _next_char_314 <= 57) {
                  continue;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          }
          _accept_state_282 = 5;
          _match_end_283 = _cursor_277;
          if (_cursor_277 < _input_end_279) {
            if (_scanner_data_280.str.charCodeAt(_cursor_277) === 117) {
              _cursor_277 = _cursor_277 + 1 | 0;
              _accept_state_282 = 5;
              _match_end_283 = _cursor_277;
              if (_cursor_277 < _input_end_279) {
                if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
                  _cursor_277 = _cursor_277 + 1 | 0;
                  _accept_state_282 = 5;
                  _match_end_283 = _cursor_277;
                  if (_cursor_277 < _input_end_279) {
                    if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
                      _cursor_277 = _cursor_277 + 1 | 0;
                      _accept_state_282 = 8;
                      _match_end_283 = _cursor_277;
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
        _accept_state_282 = 9;
        _match_end_283 = _cursor_277;
        _labelled_block_result = undefined;
        break _L;
      }
      _accept_state_282 = 5;
      _match_end_283 = _cursor_277;
      if (_cursor_277 < _input_end_279) {
        if (_scanner_data_280.str.charCodeAt(_cursor_277) === 97) {
          _cursor_277 = _cursor_277 + 1 | 0;
          _accept_state_282 = 5;
          _match_end_283 = _cursor_277;
          if (_cursor_277 < _input_end_279) {
            if (_scanner_data_280.str.charCodeAt(_cursor_277) === 108) {
              _cursor_277 = _cursor_277 + 1 | 0;
              _accept_state_282 = 5;
              _match_end_283 = _cursor_277;
              if (_cursor_277 < _input_end_279) {
                if (_scanner_data_280.str.charCodeAt(_cursor_277) === 115) {
                  _cursor_277 = _cursor_277 + 1 | 0;
                  _accept_state_282 = 5;
                  _match_end_283 = _cursor_277;
                  if (_cursor_277 < _input_end_279) {
                    if (_scanner_data_280.str.charCodeAt(_cursor_277) === 101) {
                      _cursor_277 = _cursor_277 + 1 | 0;
                      _accept_state_282 = 10;
                      _match_end_283 = _cursor_277;
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    const _bind$3 = _accept_state_282;
    switch (_bind$3) {
      case 9: {
        const _p = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p;
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
      }
      case 3: {
        const _p$2 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$2;
        const _bind$4 = _M0MPC14json12ParseContext11lex__string(ctx);
        let _p$3;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _p$3 = _ok._0;
        } else {
          return _bind$4;
        }
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
      }
      case 2: {
        const num_start = _match_tag_saver_0_284;
        const num_end = _match_end_283;
        const _p$4 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$4;
        const num_end$2 = ctx.offset;
        const _bind$5 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
        const _n = _bind$5.value;
        const _repr = _bind$5.repr;
        const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
      }
      case 8: {
        const _p$5 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$5;
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
      }
      case 6: {
        const _p$6 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$6;
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
      }
      case 10: {
        const _p$7 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$7;
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
      }
      case 1: {
        const _p$8 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$8;
        return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
      }
      case 4: {
        const _p$9 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$9;
        return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
      }
      case 7: {
        const _p$10 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$10;
        return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
      }
      case 5: {
        const _p$11 = _match_end_283 - _scanner_data_start_281 | 0;
        ctx.offset = _p$11;
        return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
      }
      case 0: {
        return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
      }
      default: {
        const _p$12 = _start_278 - _scanner_data_start_281 | 0;
        ctx.offset = _p$12;
        return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
      }
    }
  }
  function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
    return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
  }
  function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    let _tmp$2;
    if (ctx.offset < ctx.end_offset) {
      const _bind$3 = ctx.input;
      _tmp$2 = _bind$3.str.charCodeAt(_bind$3.start + ctx.offset | 0) === close;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      ctx.offset = ctx.offset + 1 | 0;
      return true;
    } else {
      return false;
    }
  }
  function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
    const _scanner_data_640 = ctx.input;
    const _scanner_data_start_641 = _scanner_data_640.start;
    const _scan_cursor_651 = ctx.offset;
    if (_scan_cursor_651 >>> 0 > (_scanner_data_640.end - _scanner_data_640.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_637 = _scanner_data_start_641 + _scan_cursor_651 | 0;
    const _input_end_639 = _scanner_data_start_641 + (_scanner_data_640.end - _scanner_data_640.start | 0) | 0;
    const _start_638 = _cursor_637;
    let _accept_state_642 = -1;
    let _match_end_643 = -1;
    let _labelled_block_result;
    _L: {
      let _labelled_block_result$2;
      _L$2: {
        if (_cursor_637 < _input_end_639) {
          let _labelled_block_result$3;
          _L$3: {
            const _next_char_649 = _scanner_data_640.str.charCodeAt(_cursor_637);
            _cursor_637 = _cursor_637 + 1 | 0;
            if (_next_char_649 < 32) {
              if (_next_char_649 < 11) {
                if (_next_char_649 < 9) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_649 > 12) {
                  if (_next_char_649 < 14) {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              if (_next_char_649 > 32) {
                if (_next_char_649 < 35) {
                  if (_next_char_649 < 34) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_649 > 56319) {
                    if (_next_char_649 < 57344) {
                      _accept_state_642 = 0;
                      _match_end_643 = _cursor_637;
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            }
          }
          while (true) {
            if (_cursor_637 < _input_end_639) {
              let _labelled_block_result$4;
              _L$4: {
                const _next_char_647 = _scanner_data_640.str.charCodeAt(_cursor_637);
                _cursor_637 = _cursor_637 + 1 | 0;
                if (_next_char_647 < 14) {
                  if (_next_char_647 < 11) {
                    if (_next_char_647 < 9) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    }
                  } else {
                    if (_next_char_647 > 12) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  }
                } else {
                  if (_next_char_647 > 31) {
                    if (_next_char_647 < 34) {
                      if (_next_char_647 < 33) {
                        _labelled_block_result$4 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_647 > 34) {
                        _labelled_block_result = undefined;
                        break _L;
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              }
              continue;
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_642 = 1;
      _match_end_643 = _cursor_637;
      _labelled_block_result = undefined;
      break _L;
    }
    const _bind$3 = _accept_state_642;
    switch (_bind$3) {
      case 1: {
        const _p = _match_end_643 - _scanner_data_start_641 | 0;
        ctx.offset = _p;
        break;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$2 = _start_638 - _scanner_data_start_641 | 0;
        ctx.offset = _p$2;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    const offset = ctx.offset - 1 | 0;
    const _bind$5 = _M0MPC14json12ParseContext11lex__string(ctx);
    let name;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      name = _ok._0;
    } else {
      return _bind$5;
    }
    if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
    }
    const _scanner_data_674 = ctx.input;
    const _scanner_data_start_675 = _scanner_data_674.start;
    const _scan_cursor_685 = ctx.offset;
    if (_scan_cursor_685 >>> 0 > (_scanner_data_674.end - _scanner_data_674.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_671 = _scanner_data_start_675 + _scan_cursor_685 | 0;
    const _input_end_673 = _scanner_data_start_675 + (_scanner_data_674.end - _scanner_data_674.start | 0) | 0;
    const _start_672 = _cursor_671;
    let _accept_state_676 = -1;
    let _match_end_677 = -1;
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        if (_cursor_671 < _input_end_673) {
          let _labelled_block_result$4;
          _L$4: {
            const _next_char_683 = _scanner_data_674.str.charCodeAt(_cursor_671);
            _cursor_671 = _cursor_671 + 1 | 0;
            if (_next_char_683 < 32) {
              if (_next_char_683 < 11) {
                if (_next_char_683 < 9) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_683 > 12) {
                  if (_next_char_683 < 14) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_683 > 32) {
                if (_next_char_683 < 59) {
                  if (_next_char_683 < 58) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  }
                } else {
                  if (_next_char_683 > 56319) {
                    if (_next_char_683 < 57344) {
                      _accept_state_676 = 0;
                      _match_end_677 = _cursor_671;
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            }
          }
          while (true) {
            if (_cursor_671 < _input_end_673) {
              let _labelled_block_result$5;
              _L$5: {
                const _next_char_681 = _scanner_data_674.str.charCodeAt(_cursor_671);
                _cursor_671 = _cursor_671 + 1 | 0;
                if (_next_char_681 < 14) {
                  if (_next_char_681 < 11) {
                    if (_next_char_681 < 9) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    }
                  } else {
                    if (_next_char_681 > 12) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  if (_next_char_681 > 31) {
                    if (_next_char_681 < 58) {
                      if (_next_char_681 < 33) {
                        _labelled_block_result$5 = undefined;
                        break _L$5;
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_681 > 58) {
                        _labelled_block_result$2 = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$3;
                      }
                    }
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              }
              continue;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$2;
            }
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$2;
        }
      }
      _accept_state_676 = 1;
      _match_end_677 = _cursor_671;
      _labelled_block_result$2 = undefined;
      break _L$2;
    }
    const _bind$6 = _accept_state_676;
    switch (_bind$6) {
      case 1: {
        const _p$3 = _match_end_677 - _scanner_data_start_675 | 0;
        ctx.offset = _p$3;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
      }
      case 0: {
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
      }
      default: {
        const _p$4 = _start_672 - _scanner_data_start_675 | 0;
        ctx.offset = _p$4;
        return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
      }
    }
  }
  function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
    let _tmp$2;
    let _tmp$3 = stack;
    _L: while (true) {
      const stack$2 = _tmp$3;
      const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        return _bind$3;
      }
      let value;
      if (_bind$4 === undefined) {
        const _bind$5 = ctx.input;
        if (_bind$5.str.charCodeAt(_bind$5.start + (ctx.offset - 1 | 0) | 0) === 123) {
          const _bind$6 = [];
          const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$6, 0, 0), undefined);
          if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
            value = new _M0DTPC14json4Json6Object(map);
          } else {
            const _bind$7 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
            let last_key;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              last_key = _ok._0;
            } else {
              return _bind$7;
            }
            _tmp$3 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
            continue;
          }
        } else {
          const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
          if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
            value = new _M0DTPC14json4Json5Array(vec);
          } else {
            _tmp$3 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
            continue;
          }
        }
      } else {
        const _Some = _bind$4;
        value = _Some;
      }
      let _tmp$4 = value;
      let _tmp$5 = stack$2;
      _L$2: while (true) {
        const value$2 = _tmp$4;
        const stack$3 = _tmp$5;
        switch (stack$3.$tag) {
          case 0: {
            _tmp$2 = value$2;
            break _L;
          }
          case 1: {
            const _InsideArray = stack$3;
            const _vec = _InsideArray._0;
            const _next = _InsideArray._1;
            _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_vec, value$2);
            const _scanner_data_524 = ctx.input;
            const _scanner_data_start_525 = _scanner_data_524.start;
            const _scan_cursor_536 = ctx.offset;
            if (_scan_cursor_536 >>> 0 > (_scanner_data_524.end - _scanner_data_524.start | 0) >>> 0) {
              $panic("lexscan: cursor is out of range");
            }
            let _cursor_521 = _scanner_data_start_525 + _scan_cursor_536 | 0;
            const _input_end_523 = _scanner_data_start_525 + (_scanner_data_524.end - _scanner_data_524.start | 0) | 0;
            const _start_522 = _cursor_521;
            let _accept_state_526 = -1;
            let _match_end_527 = -1;
            let _labelled_block_result;
            _L$3: {
              let _labelled_block_result$2;
              _L$4: {
                let _labelled_block_result$3;
                _L$5: {
                  if (_cursor_521 < _input_end_523) {
                    let _labelled_block_result$4;
                    _L$6: {
                      const _next_char_534 = _scanner_data_524.str.charCodeAt(_cursor_521);
                      _cursor_521 = _cursor_521 + 1 | 0;
                      if (_next_char_534 < 33) {
                        if (_next_char_534 < 13) {
                          if (_next_char_534 >= 9 && _next_char_534 <= 10) {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        } else {
                          if (_next_char_534 > 13) {
                            if (_next_char_534 < 32) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            }
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        if (_next_char_534 > 43) {
                          if (_next_char_534 < 94) {
                            if (_next_char_534 < 45) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              if (_next_char_534 > 92) {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            if (_next_char_534 > 56319) {
                              if (_next_char_534 < 57344) {
                                _accept_state_526 = 0;
                                _match_end_527 = _cursor_521;
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      }
                    }
                    while (true) {
                      if (_cursor_521 < _input_end_523) {
                        let _labelled_block_result$5;
                        _L$7: {
                          const _next_char_532 = _scanner_data_524.str.charCodeAt(_cursor_521);
                          _cursor_521 = _cursor_521 + 1 | 0;
                          if (_next_char_532 < 32) {
                            if (_next_char_532 < 11) {
                              if (_next_char_532 < 9) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              }
                            } else {
                              if (_next_char_532 > 12) {
                                if (_next_char_532 < 14) {
                                  _labelled_block_result$5 = undefined;
                                  break _L$7;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            if (_next_char_532 > 32) {
                              if (_next_char_532 < 45) {
                                if (_next_char_532 < 44) {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                if (_next_char_532 > 92) {
                                  if (_next_char_532 < 94) {
                                    _labelled_block_result$3 = undefined;
                                    break _L$5;
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L$3;
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              }
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          }
                        }
                        continue;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$3;
                  }
                }
                _accept_state_526 = 1;
                _match_end_527 = _cursor_521;
                _labelled_block_result = undefined;
                break _L$3;
              }
              _accept_state_526 = 2;
              _match_end_527 = _cursor_521;
              _labelled_block_result = undefined;
              break _L$3;
            }
            const _bind$5 = _accept_state_526;
            switch (_bind$5) {
              case 2: {
                const _p = _match_end_527 - _scanner_data_start_525 | 0;
                ctx.offset = _p;
                _tmp$3 = stack$3;
                continue _L;
              }
              case 1: {
                const _p$2 = _match_end_527 - _scanner_data_start_525 | 0;
                ctx.offset = _p$2;
                _tmp$4 = new _M0DTPC14json4Json5Array(_vec);
                _tmp$5 = _next;
                continue _L$2;
              }
              case 0: {
                $panic("lexscan: cursor is inside a surrogate pair");
                break;
              }
              default: {
                const _p$3 = _start_522 - _scanner_data_start_525 | 0;
                ctx.offset = _p$3;
                const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _ok._0;
                } else {
                  return _bind$6;
                }
              }
            }
            break;
          }
          default: {
            const _InsideObject = stack$3;
            const _map = _InsideObject._0;
            const _last_key = _InsideObject._1;
            const _next$2 = _InsideObject._2;
            _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
            const _scanner_data_562 = ctx.input;
            const _scanner_data_start_563 = _scanner_data_562.start;
            const _scan_cursor_574 = ctx.offset;
            if (_scan_cursor_574 >>> 0 > (_scanner_data_562.end - _scanner_data_562.start | 0) >>> 0) {
              $panic("lexscan: cursor is out of range");
            }
            let _cursor_559 = _scanner_data_start_563 + _scan_cursor_574 | 0;
            const _input_end_561 = _scanner_data_start_563 + (_scanner_data_562.end - _scanner_data_562.start | 0) | 0;
            const _start_560 = _cursor_559;
            let _accept_state_564 = -1;
            let _match_end_565 = -1;
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                let _labelled_block_result$4;
                _L$6: {
                  if (_cursor_559 < _input_end_561) {
                    let _labelled_block_result$5;
                    _L$7: {
                      const _next_char_572 = _scanner_data_562.str.charCodeAt(_cursor_559);
                      _cursor_559 = _cursor_559 + 1 | 0;
                      if (_next_char_572 < 33) {
                        if (_next_char_572 < 13) {
                          if (_next_char_572 >= 9 && _next_char_572 <= 10) {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        } else {
                          if (_next_char_572 > 13) {
                            if (_next_char_572 < 32) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      } else {
                        if (_next_char_572 > 43) {
                          if (_next_char_572 < 126) {
                            if (_next_char_572 < 45) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              if (_next_char_572 > 124) {
                                _labelled_block_result$4 = undefined;
                                break _L$6;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            if (_next_char_572 > 56319) {
                              if (_next_char_572 < 57344) {
                                _accept_state_564 = 0;
                                _match_end_565 = _cursor_559;
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      }
                    }
                    while (true) {
                      if (_cursor_559 < _input_end_561) {
                        let _labelled_block_result$6;
                        _L$8: {
                          const _next_char_570 = _scanner_data_562.str.charCodeAt(_cursor_559);
                          _cursor_559 = _cursor_559 + 1 | 0;
                          if (_next_char_570 < 32) {
                            if (_next_char_570 < 11) {
                              if (_next_char_570 < 9) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_570 > 12) {
                                if (_next_char_570 < 14) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$8;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            if (_next_char_570 > 32) {
                              if (_next_char_570 < 45) {
                                if (_next_char_570 < 44) {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                } else {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                }
                              } else {
                                if (_next_char_570 > 124) {
                                  if (_next_char_570 < 126) {
                                    _labelled_block_result$4 = undefined;
                                    break _L$6;
                                  } else {
                                    _labelled_block_result$2 = undefined;
                                    break _L$4;
                                  }
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              }
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          }
                        }
                        continue;
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$4;
                  }
                }
                _accept_state_564 = 1;
                _match_end_565 = _cursor_559;
                _labelled_block_result$2 = undefined;
                break _L$4;
              }
              _accept_state_564 = 2;
              _match_end_565 = _cursor_559;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            const _bind$7 = _accept_state_564;
            switch (_bind$7) {
              case 2: {
                const _p$4 = _match_end_565 - _scanner_data_start_563 | 0;
                ctx.offset = _p$4;
                const _bind$8 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
                let _tmp$6;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _tmp$6 = _ok._0;
                } else {
                  return _bind$8;
                }
                _InsideObject._1 = _tmp$6;
                _tmp$3 = stack$3;
                continue _L;
              }
              case 1: {
                const _p$5 = _match_end_565 - _scanner_data_start_563 | 0;
                ctx.offset = _p$5;
                _tmp$4 = new _M0DTPC14json4Json6Object(_map);
                _tmp$5 = _next$2;
                continue _L$2;
              }
              case 0: {
                $panic("lexscan: cursor is inside a surrogate pair");
                break;
              }
              default: {
                const _p$6 = _start_560 - _scanner_data_start_563 | 0;
                ctx.offset = _p$6;
                const _bind$9 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _ok._0;
                } else {
                  return _bind$9;
                }
              }
            }
          }
        }
        continue;
      }
      continue;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp$2);
  }
  function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
    const _bind$3 = ctx.input;
    if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
      return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
    } else {
      return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
    }
  }
  function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
    const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
      return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
    }
    if (remaining_available_depth <= 0) {
      const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp$2);
    }
    const child_remaining_available_depth = remaining_available_depth - 1 | 0;
    let _tmp$2;
    _L: while (true) {
      const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        return _bind$3;
      }
      let value;
      if (_bind$4 === undefined) {
        const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          value = _ok._0;
        } else {
          return _bind$5;
        }
      } else {
        const _Some = _bind$4;
        value = _Some;
      }
      _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(vec, value);
      const _scanner_data_604 = ctx.input;
      const _scanner_data_start_605 = _scanner_data_604.start;
      const _scan_cursor_616 = ctx.offset;
      if (_scan_cursor_616 >>> 0 > (_scanner_data_604.end - _scanner_data_604.start | 0) >>> 0) {
        $panic("lexscan: cursor is out of range");
      }
      let _cursor_601 = _scanner_data_start_605 + _scan_cursor_616 | 0;
      const _input_end_603 = _scanner_data_start_605 + (_scanner_data_604.end - _scanner_data_604.start | 0) | 0;
      const _start_602 = _cursor_601;
      let _accept_state_606 = -1;
      let _match_end_607 = -1;
      let _labelled_block_result;
      _L$2: {
        let _labelled_block_result$2;
        _L$3: {
          let _labelled_block_result$3;
          _L$4: {
            if (_cursor_601 < _input_end_603) {
              let _labelled_block_result$4;
              _L$5: {
                const _next_char_614 = _scanner_data_604.str.charCodeAt(_cursor_601);
                _cursor_601 = _cursor_601 + 1 | 0;
                if (_next_char_614 < 33) {
                  if (_next_char_614 < 13) {
                    if (_next_char_614 >= 9 && _next_char_614 <= 10) {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_614 > 13) {
                      if (_next_char_614 < 32) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$4 = undefined;
                        break _L$5;
                      }
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  }
                } else {
                  if (_next_char_614 > 43) {
                    if (_next_char_614 < 94) {
                      if (_next_char_614 < 45) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        if (_next_char_614 > 92) {
                          _labelled_block_result$3 = undefined;
                          break _L$4;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      if (_next_char_614 > 56319) {
                        if (_next_char_614 < 57344) {
                          _accept_state_606 = 0;
                          _match_end_607 = _cursor_601;
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              while (true) {
                if (_cursor_601 < _input_end_603) {
                  let _labelled_block_result$5;
                  _L$6: {
                    const _next_char_612 = _scanner_data_604.str.charCodeAt(_cursor_601);
                    _cursor_601 = _cursor_601 + 1 | 0;
                    if (_next_char_612 < 32) {
                      if (_next_char_612 < 11) {
                        if (_next_char_612 < 9) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        }
                      } else {
                        if (_next_char_612 > 12) {
                          if (_next_char_612 < 14) {
                            _labelled_block_result$5 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      if (_next_char_612 > 32) {
                        if (_next_char_612 < 45) {
                          if (_next_char_612 < 44) {
                            _labelled_block_result = undefined;
                            break _L$2;
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$3;
                          }
                        } else {
                          if (_next_char_612 > 92) {
                            if (_next_char_612 < 94) {
                              _labelled_block_result$3 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$2;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    }
                  }
                  continue;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          _accept_state_606 = 1;
          _match_end_607 = _cursor_601;
          _labelled_block_result = undefined;
          break _L$2;
        }
        _accept_state_606 = 2;
        _match_end_607 = _cursor_601;
        _labelled_block_result = undefined;
        break _L$2;
      }
      const _bind$5 = _accept_state_606;
      switch (_bind$5) {
        case 2: {
          const _p = _match_end_607 - _scanner_data_start_605 | 0;
          ctx.offset = _p;
          continue _L;
        }
        case 1: {
          const _p$2 = _match_end_607 - _scanner_data_start_605 | 0;
          ctx.offset = _p$2;
          _tmp$2 = new _M0DTPC14json4Json5Array(vec);
          break _L;
        }
        case 0: {
          $panic("lexscan: cursor is inside a surrogate pair");
          break;
        }
        default: {
          const _p$3 = _start_602 - _scanner_data_start_605 | 0;
          ctx.offset = _p$3;
          const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _ok._0;
          } else {
            return _bind$6;
          }
        }
      }
      continue;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp$2);
  }
  function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
    const _bind$3 = [];
    const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 0), undefined);
    if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
      return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
    }
    if (remaining_available_depth <= 0) {
      const _bind$4 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
      let name;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        name = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
      let _tmp$2;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
      return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp$2);
    }
    const child_remaining_available_depth = remaining_available_depth - 1 | 0;
    let _tmp$2;
    _L: while (true) {
      const _bind$4 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
      let name;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        name = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0MPC14json12ParseContext10lex__value(ctx);
      let _bind$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _bind$6 = _ok._0;
      } else {
        return _bind$5;
      }
      let _tmp$3;
      if (_bind$6 === undefined) {
        const _bind$7 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        const _Some = _bind$6;
        _tmp$3 = _Some;
      }
      _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$3);
      const _scanner_data_713 = ctx.input;
      const _scanner_data_start_714 = _scanner_data_713.start;
      const _scan_cursor_725 = ctx.offset;
      if (_scan_cursor_725 >>> 0 > (_scanner_data_713.end - _scanner_data_713.start | 0) >>> 0) {
        $panic("lexscan: cursor is out of range");
      }
      let _cursor_710 = _scanner_data_start_714 + _scan_cursor_725 | 0;
      const _input_end_712 = _scanner_data_start_714 + (_scanner_data_713.end - _scanner_data_713.start | 0) | 0;
      const _start_711 = _cursor_710;
      let _accept_state_715 = -1;
      let _match_end_716 = -1;
      let _labelled_block_result;
      _L$2: {
        let _labelled_block_result$2;
        _L$3: {
          let _labelled_block_result$3;
          _L$4: {
            if (_cursor_710 < _input_end_712) {
              let _labelled_block_result$4;
              _L$5: {
                const _next_char_723 = _scanner_data_713.str.charCodeAt(_cursor_710);
                _cursor_710 = _cursor_710 + 1 | 0;
                if (_next_char_723 < 33) {
                  if (_next_char_723 < 13) {
                    if (_next_char_723 >= 9 && _next_char_723 <= 10) {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_723 > 13) {
                      if (_next_char_723 < 32) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$4 = undefined;
                        break _L$5;
                      }
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  }
                } else {
                  if (_next_char_723 > 43) {
                    if (_next_char_723 < 126) {
                      if (_next_char_723 < 45) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        if (_next_char_723 > 124) {
                          _labelled_block_result$3 = undefined;
                          break _L$4;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      if (_next_char_723 > 56319) {
                        if (_next_char_723 < 57344) {
                          _accept_state_715 = 0;
                          _match_end_716 = _cursor_710;
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              }
              while (true) {
                if (_cursor_710 < _input_end_712) {
                  let _labelled_block_result$5;
                  _L$6: {
                    const _next_char_721 = _scanner_data_713.str.charCodeAt(_cursor_710);
                    _cursor_710 = _cursor_710 + 1 | 0;
                    if (_next_char_721 < 32) {
                      if (_next_char_721 < 11) {
                        if (_next_char_721 < 9) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        }
                      } else {
                        if (_next_char_721 > 12) {
                          if (_next_char_721 < 14) {
                            _labelled_block_result$5 = undefined;
                            break _L$6;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      if (_next_char_721 > 32) {
                        if (_next_char_721 < 45) {
                          if (_next_char_721 < 44) {
                            _labelled_block_result = undefined;
                            break _L$2;
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$3;
                          }
                        } else {
                          if (_next_char_721 > 124) {
                            if (_next_char_721 < 126) {
                              _labelled_block_result$3 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$2;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    }
                  }
                  continue;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          _accept_state_715 = 1;
          _match_end_716 = _cursor_710;
          _labelled_block_result = undefined;
          break _L$2;
        }
        _accept_state_715 = 2;
        _match_end_716 = _cursor_710;
        _labelled_block_result = undefined;
        break _L$2;
      }
      const _bind$7 = _accept_state_715;
      switch (_bind$7) {
        case 2: {
          const _p = _match_end_716 - _scanner_data_start_714 | 0;
          ctx.offset = _p;
          continue _L;
        }
        case 1: {
          const _p$2 = _match_end_716 - _scanner_data_start_714 | 0;
          ctx.offset = _p$2;
          _tmp$2 = new _M0DTPC14json4Json6Object(map);
          break _L;
        }
        case 0: {
          $panic("lexscan: cursor is inside a surrogate pair");
          break;
        }
        default: {
          const _p$3 = _start_711 - _scanner_data_start_714 | 0;
          ctx.offset = _p$3;
          const _bind$8 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _ok._0;
          } else {
            return _bind$8;
          }
        }
      }
      continue;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp$2);
  }
  function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
    const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let val;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        val = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      val = _Some;
    }
    _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
    return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  }
  function _M0FPC14json20need__escape__scalar(str, escape_slash, start, end) {
    let _tmp$2 = start;
    while (true) {
      const i = _tmp$2;
      if (i < end) {
        const _p = str.charCodeAt(i);
        if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
          return true;
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return false;
  }
  function _M0FPC14json12need__escape(str, escape_slash) {
    return _M0FPC14json20need__escape__scalar(str, escape_slash, 0, str.length);
  }
  function _M0FPC14json13write__escape(buf, code) {
    switch (code) {
      case 34: {
        const _p = "\\\"";
        buf.val = `${buf.val}${_p}`;
        return;
      }
      case 92: {
        const _p$2 = "\\\\";
        buf.val = `${buf.val}${_p$2}`;
        return;
      }
      case 47: {
        const _p$3 = "\\/";
        buf.val = `${buf.val}${_p$3}`;
        return;
      }
      case 10: {
        const _p$4 = "\\n";
        buf.val = `${buf.val}${_p$4}`;
        return;
      }
      case 13: {
        const _p$5 = "\\r";
        buf.val = `${buf.val}${_p$5}`;
        return;
      }
      case 8: {
        const _p$6 = "\\b";
        buf.val = `${buf.val}${_p$6}`;
        return;
      }
      case 9: {
        const _p$7 = "\\t";
        buf.val = `${buf.val}${_p$7}`;
        return;
      }
      case 12: {
        const _p$8 = "\\f";
        buf.val = `${buf.val}${_p$8}`;
        return;
      }
      default: {
        const _p$9 = "\\u00";
        buf.val = `${buf.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
        return;
      }
    }
  }
  function _M0FPC14json14write__escaped(buf, str, escape_slash) {
    if (!_M0FPC14json12need__escape(str, escape_slash)) {
      buf.val = `${buf.val}${str}`;
      return undefined;
    }
    const _bind$3 = str.length;
    let _tmp$2 = 0;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$2;
      const run_start = _tmp$3;
      if (i < _bind$3) {
        const code = str.charCodeAt(i);
        if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
          _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
          _M0FPC14json13write__escape(buf, code);
          _tmp$2 = i + 1 | 0;
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
        return;
      }
    }
  }
  function _M0FPC14json13write__indent(buf, cache, level, indent) {
    while (true) {
      if (cache.len <= level) {
        if (cache.len >= 1) {
          const _bind$3 = cache.len - 1 | 0;
          const _last = cache.buf[_bind$3];
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
        } else {
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(cache, "\n");
        }
        continue;
      } else {
        break;
      }
    }
    if (level < 0 || level >= cache.len) {
      $panic();
    }
    const _p = cache.buf[level];
    buf.val = `${buf.val}${_p}`;
  }
  function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
    const indent_cache = new _M0TPB5ArrayGsE([], 0);
    const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
    let depth = 0;
    let _tmp$2 = self;
    _L: while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        if (stack.len === 0) {
          break;
        } else {
          const _bind$3 = stack.len - 1 | 0;
          const _x = stack.buf[_bind$3];
          if (_x.$tag === 0) {
            const _Array = _x;
            const _arr = _Array._0;
            const _i = _Array._1;
            if (_i < _arr.len) {
              if (_i < 0 || _i >= _arr.len) {
                $panic();
              }
              const element = _arr.buf[_i];
              _Array._1 = _i + 1 | 0;
              if (_i > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
                if (indent > 0) {
                  _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
                }
              }
              _tmp$2 = element;
              continue;
            } else {
              depth = depth - 1 | 0;
              _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
              _tmp$2 = undefined;
              continue;
            }
          } else {
            const _Object = _x;
            const _iterator = _Object._0;
            const _first = _Object._1;
            const _bind$4 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
            if (_bind$4 === undefined) {
              depth = depth - 1 | 0;
              _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
              if (indent > 0 && !_first) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
              _tmp$2 = undefined;
              continue;
            } else {
              const _Some = _bind$4;
              const _x$2 = _Some;
              const _k = _x$2._0;
              const _v = _x$2._1;
              let v2 = _v;
              if (replacer === undefined) {
              } else {
                const _Some$2 = replacer;
                const _replacer = _Some$2;
                const _func = _replacer.f;
                const _bind$5 = _func(_k, _v);
                if (_bind$5 === undefined) {
                  _tmp$2 = undefined;
                  continue;
                } else {
                  const _Some$3 = _bind$5;
                  const _v$2 = _Some$3;
                  v2 = _v$2;
                }
              }
              if (!_first) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              }
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
              _M0FPC14json14write__escaped(buf, _k, escape_slash);
              const _p = "\":";
              buf.val = `${buf.val}${_p}`;
              if (indent > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
              }
              _Object._1 = false;
              _tmp$2 = v2;
              continue;
            }
          }
        }
      } else {
        const _Some = x;
        const _value = _Some;
        switch (_value.$tag) {
          case 6: {
            const _Object = _value;
            const _members = _Object._0;
            if (_members.size === 0) {
              const _p = "{}";
              buf.val = `${buf.val}${_p}`;
            } else {
              depth = depth + 1 | 0;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
              _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
            }
            break;
          }
          case 5: {
            const _Array = _value;
            const _arr = _Array._0;
            if (_arr.len === 0) {
              const _p = "[]";
              buf.val = `${buf.val}${_p}`;
            } else {
              depth = depth + 1 | 0;
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
              _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
            }
            break;
          }
          case 4: {
            const _String = _value;
            const _s = _String._0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _s, escape_slash);
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            break;
          }
          case 3: {
            const _Number = _value;
            const _n = _Number._0;
            const _repr = _Number._1;
            if (_repr === undefined) {
              if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
                _tmp$2 = _M0MPC14json4Json4JsonGdE(_n);
                continue _L;
              } else {
                _M0MPB13StringBuilder13write__objectGdE(buf, _n);
              }
            } else {
              const _Some$2 = _repr;
              const _r = _Some$2;
              buf.val = `${buf.val}${_r}`;
            }
            break;
          }
          case 1: {
            const _p = "true";
            buf.val = `${buf.val}${_p}`;
            break;
          }
          case 2: {
            const _p$2 = "false";
            buf.val = `${buf.val}${_p$2}`;
            break;
          }
          default: {
            const _p$3 = "null";
            buf.val = `${buf.val}${_p$3}`;
          }
        }
        _tmp$2 = undefined;
        continue;
      }
    }
    return buf.val;
  }
  function _M0MPC15debug4Repr4ReprGRPB3MapGsRPC14json4JsonEE(value) {
    return _M0IPB3MapPC15debug5Debug8to__reprGsRPC14json4JsonE(value);
  }
  function _M0MPC15debug4Repr4ReprGOsE(value) {
    return _M0IPC16option6OptionPC15debug5Debug8to__reprGsE(value);
  }
  function _M0MPC15debug4Repr4ReprGiE(value) {
    return _M0IPC13int3IntPC15debug5Debug8to__repr(value);
  }
  function _M0MPC15debug4Repr4ReprGRPC14json4JsonE(value) {
    return _M0IPC14json4JsonPC15debug5Debug8to__repr(value);
  }
  function _M0MPC15debug4Repr4ReprGsE(value) {
    return _M0IPC16string6StringPC15debug5Debug8to__repr(value);
  }
  function _M0MPC15debug4Repr4ReprGdE(value) {
    return _M0IPC16double6DoublePC15debug5Debug8to__repr(value);
  }
  function _M0MPC15debug4Repr4ReprGRPB5ArrayGRPC14json4JsonEE(value) {
    return _M0IPC15array5ArrayPC15debug5Debug8to__reprGRPC14json4JsonE(value);
  }
  function _M0MPC15debug4Repr8children(self) {
    let value;
    _L: {
      _L$2: {
        switch (self.$tag) {
          case 0: {
            break _L$2;
          }
          case 1: {
            break _L$2;
          }
          case 2: {
            break _L$2;
          }
          case 3: {
            break _L$2;
          }
          case 4: {
            break _L$2;
          }
          case 5: {
            break _L$2;
          }
          case 6: {
            break _L$2;
          }
          case 15: {
            break _L$2;
          }
          case 17: {
            break _L$2;
          }
          case 7: {
            const _Tuple = self;
            const _xs = _Tuple._0;
            return _xs;
          }
          case 8: {
            const _Array = self;
            const _xs$2 = _Array._0;
            return _xs$2;
          }
          case 9: {
            const _Record = self;
            const _xs$3 = _Record._0;
            return _xs$3;
          }
          case 10: {
            const _Enum = self;
            const _xs$4 = _Enum._1;
            return _xs$4;
          }
          case 11: {
            const _Map = self;
            const _xs$5 = _Map._0;
            return _xs$5;
          }
          case 14: {
            const _Opaque = self;
            const _value = _Opaque._1;
            value = _value;
            break _L;
          }
          case 12: {
            const _RecordField = self;
            const _value$2 = _RecordField._1;
            value = _value$2;
            break _L;
          }
          case 13: {
            const _EnumLabeledArg = self;
            const _value$3 = _EnumLabeledArg._1;
            value = _value$3;
            break _L;
          }
          default: {
            const _MapEntry = self;
            const _key = _MapEntry._0;
            const _value$4 = _MapEntry._1;
            return new _M0TPB5ArrayGRPC15debug4ReprE([_key, _value$4], 2);
          }
        }
      }
      return new _M0TPB5ArrayGRPC15debug4ReprE([], 0);
    }
    return new _M0TPB5ArrayGRPC15debug4ReprE([value], 1);
  }
  function _M0MPC15debug4Repr14with__children(self, children) {
    _L: {
      switch (self.$tag) {
        case 0: {
          break _L;
        }
        case 1: {
          break _L;
        }
        case 2: {
          break _L;
        }
        case 3: {
          break _L;
        }
        case 4: {
          break _L;
        }
        case 5: {
          break _L;
        }
        case 6: {
          break _L;
        }
        case 15: {
          break _L;
        }
        case 17: {
          break _L;
        }
        case 7: {
          return new _M0DTPC15debug4Repr5Tuple(children);
        }
        case 8: {
          return new _M0DTPC15debug4Repr5Array(children);
        }
        case 9: {
          return new _M0DTPC15debug4Repr6Record(children);
        }
        case 10: {
          const _Enum = self;
          const _name = _Enum._0;
          return new _M0DTPC15debug4Repr4Enum(_name, children);
        }
        case 11: {
          return new _M0DTPC15debug4Repr3Map(children);
        }
        case 12: {
          const _RecordField = self;
          const _name$2 = _RecordField._0;
          if (children.len === 1) {
            const _value = children.buf[0];
            return new _M0DTPC15debug4Repr11RecordField(_name$2, _value);
          } else {
            return new _M0DTPC15debug4Repr11RecordField(_name$2, _M0DTPC15debug4Repr7Omitted__);
          }
        }
        case 13: {
          const _EnumLabeledArg = self;
          const _label = _EnumLabeledArg._0;
          if (children.len === 1) {
            const _value = children.buf[0];
            return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _value);
          } else {
            return new _M0DTPC15debug4Repr14EnumLabeledArg(_label, _M0DTPC15debug4Repr7Omitted__);
          }
        }
        case 16: {
          if (children.len === 2) {
            const _key = children.buf[0];
            const _value = children.buf[1];
            return new _M0DTPC15debug4Repr8MapEntry(_key, _value);
          } else {
            return new _M0DTPC15debug4Repr8MapEntry(_M0DTPC15debug4Repr7Omitted__, _M0DTPC15debug4Repr7Omitted__);
          }
        }
        default: {
          const _Opaque = self;
          const _name$3 = _Opaque._0;
          if (children.len === 1) {
            const _value = children.buf[0];
            return new _M0DTPC15debug4Repr6Opaque(_name$3, _value);
          } else {
            return new _M0DTPC15debug4Repr6Opaque(_name$3, _M0DTPC15debug4Repr7Omitted__);
          }
        }
      }
    }
    return self;
  }
  function _M0MPC15debug4Repr3map(contents) {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(contents.len);
    const _p$2 = contents.len;
    const _p$3 = contents.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = _p$5._0;
        const _p$7 = _p$5._1;
        const _p$8 = new _M0DTPC15debug4Repr8MapEntry(_p$6, _p$7);
        _p.buf[_p$4] = _p$8;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC15debug4Repr3Map(_p);
  }
  function _M0MPC15debug4Repr4ctor(name, args) {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(args.len);
    const _p$2 = args.len;
    const _p$3 = args.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = _p$5._0;
        const _p$7 = _p$5._1;
        let _p$8;
        if (_p$6 === undefined) {
          _p$8 = _p$7;
        } else {
          const _p$9 = _p$6;
          const _p$10 = _p$9;
          _p$8 = new _M0DTPC15debug4Repr14EnumLabeledArg(_p$10, _p$7);
        }
        _p.buf[_p$4] = _p$8;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC15debug4Repr4Enum(name, _p);
  }
  function _M0MPC15debug4Repr7shallow(self) {
    return _M0MPC15debug4Repr14with__children(self, new _M0TPB5ArrayGRPC15debug4ReprE([], 0));
  }
  function _M0IPC15debug13ContentParensPB3Add3add(self, other) {
    return new _M0TPC15debug13ContentParens(self.size + other.size | 0, _M0IPC15array5ArrayPB3Add3addGsE(self.lines, other.lines));
  }
  function _M0FPC15debug14empty__content() {
    return new _M0TPC15debug7Content(0, new _M0TPB5ArrayGsE([], 0), false);
  }
  function _M0FPC15debug8verbatim(x) {
    return new _M0TPC15debug13ContentParens(1, new _M0TPB5ArrayGsE([x], 1));
  }
  function _M0FPC15debug15content__parens(size, lines) {
    return new _M0TPC15debug13ContentParens(size, lines);
  }
  function _M0FPC15debug12leaf_2einner(x, needs_parens) {
    return new _M0TPC15debug7Content(1, new _M0TPB5ArrayGsE([x], 1), needs_parens);
  }
  function _M0FPC15debug11with__lines(r, f) {
    return new _M0TPC15debug13ContentParens(r.size, f(r.lines));
  }
  function _M0MPC15debug7Content20with__lines__content(r, f) {
    return new _M0TPC15debug7Content(r.size, f(r.lines), r.needs_parens);
  }
  function _M0FPC15debug15surround__lines(start, finish, lines) {
    if (lines.len === 0) {
      return new _M0TPB5ArrayGsE([`${start}${finish}`], 1);
    } else {
      if (lines.len === 1) {
        const _item = lines.buf[0];
        return new _M0TPB5ArrayGsE([`${start}${_item}${finish}`], 1);
      } else {
        const _first = lines.buf[0];
        const _bind$3 = lines.len - 1 | 0;
        const _last = lines.buf[_bind$3];
        const _x = new _M0TPB9ArrayViewGsE(lines.buf, 1, lines.len - 1 | 0);
        const _self = new _M0TPB5ArrayGsE([], 0);
        _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, `${start}${_first}`);
        _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x));
        _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, `${_last}${finish}`);
        return _self;
      }
    }
  }
  function _M0FPC15debug8surround(start, finish, r) {
    return _M0FPC15debug11with__lines(r, (lines) => _M0FPC15debug15surround__lines(start, finish, lines));
  }
  function _M0MPC15debug7Content8no__wrap(c) {
    return new _M0TPC15debug13ContentParens(c.size, c.lines);
  }
  function _M0FPC15debug6parens(r) {
    return new _M0TPC15debug7Content(r.size, r.lines, true);
  }
  function _M0FPC15debug10no__parens(r) {
    return new _M0TPC15debug7Content(r.size, r.lines, false);
  }
  function _M0FPC15debug15compact__middle(middle) {
    const parts = new _M0TPB5ArrayGRPC16string10StringViewE([], 0);
    const _bind$3 = middle.end - middle.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const m = middle.buf[middle.start + _ | 0];
        const t = _M0MPC16string6String4trim(m, undefined);
        if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(t, _M0FPC15debug15compact__middleN6recordS2871)) {
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(parts, t);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const joined0 = _M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug15compact__middleN6recordS2872);
    return _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string6String13strip__suffix(joined0, _M0FPC15debug15compact__middleN6recordS2873), new _M0TPC16string10StringView(joined0, 0, joined0.length));
  }
  function _M0FPC15debug14compact__lines(lines) {
    if (lines.len === 0) {
      return new _M0TPB5ArrayGsE([], 0);
    } else {
      if (lines.len === 1) {
        const _x = lines.buf[0];
        return new _M0TPB5ArrayGsE([_x], 1);
      } else {
        const _first = lines.buf[0];
        const _bind$3 = lines.len - 1 | 0;
        const _last = lines.buf[_bind$3];
        const _bind$4 = lines.buf;
        const _bind$5 = lines.len - 1 | 0;
        const _x = new _M0TPB9ArrayViewGsE(_bind$4, 1, _bind$5);
        if (_first === "[" && _last === "]" || _first === "{" && _last === "}") {
          const joined = _M0FPC15debug15compact__middle(_x);
          if (_first === "{") {
            const s1 = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__prefix(joined, _M0FPC15debug14compact__linesN6recordS2882), joined);
            const inner = _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPC16string10StringView13strip__suffix(s1, _M0FPC15debug14compact__linesN6recordS2883), s1);
            if (_M0IPC16string10StringViewPB2Eq5equal(inner, _M0FPC15debug14compact__linesN6recordS2884)) {
              return new _M0TPB5ArrayGsE(["{}"], 1);
            } else {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "{ ";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner);
              const _p$2 = " }";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              return new _M0TPB5ArrayGsE([_string_builder.val], 1);
            }
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "[";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
            const _p$2 = "]";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            return new _M0TPB5ArrayGsE([_string_builder.val], 1);
          }
        } else {
          if (_M0MPC16string6String11has__suffix(_first, _M0FPC15debug14compact__linesN6recordS2885) && _last === ")") {
            const joined = _M0FPC15debug15compact__middle(_x);
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _first);
            _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, joined);
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _last);
            return new _M0TPB5ArrayGsE([_string_builder.val], 1);
          } else {
            const parts = new _M0TPB5ArrayGRPC16string10StringViewE([new _M0TPC16string10StringView(_first, 0, _first.length)], 1);
            const _bind$6 = _bind$5 - 1 | 0;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$6) {
                const m = _bind$4[1 + _ | 0];
                _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(parts, _M0MPC16string6String4trim(m, undefined));
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(parts, _M0MPC16string6String4trim(_last, undefined));
            return new _M0TPB5ArrayGsE([_M0MPC15array5Array4joinGRPC16string10StringViewE(parts, _M0FPC15debug14compact__linesN6recordS2886)], 1);
          }
        }
      }
    }
  }
  function _M0MPC15debug7Content7compact(r) {
    return _M0MPC15debug7Content20with__lines__content(r, _M0FPC15debug14compact__lines);
  }
  function _M0FPC15debug6indent(prefix, r) {
    return _M0FPC15debug11with__lines(r, (lines) => {
      const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(lines.len);
      const _p$2 = lines.len;
      const _p$3 = lines.buf;
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = _p$3[_p$4];
          const _p$6 = `${prefix}${_p$5}`;
          _p.buf[_p$4] = _p$6;
          _tmp$2 = _p$4 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p;
    });
  }
  function _M0FPC15debug14indent__spaces(n, r) {
    return _M0FPC15debug6indent(_M0MPC16string6String6repeat(" ", n), r);
  }
  function _M0FPC15debug21push__indented__items(out, indent_by, contents) {
    const _bind$3 = contents.len;
    const _bind$4 = contents.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const item = _bind$4[_];
        const _p = new _M0TPB5ArrayGsE([], 0);
        const _p$2 = item.len;
        const _p$3 = item.buf;
        let item_lines;
        let _tmp$3 = 0;
        while (true) {
          const _p$4 = _tmp$3;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = "";
            if (!(_p$5 === _p$6)) {
              _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_p, _p$5);
            }
            _tmp$3 = _p$4 + 1 | 0;
            continue;
          } else {
            item_lines = _p;
            break;
          }
        }
        if (item_lines.len === 0) {
        } else {
          if (item_lines.len === 1) {
            const _x = item_lines.buf[0];
            _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_x},`);
          } else {
            const _first = item_lines.buf[0];
            const _bind$5 = item_lines.len - 1 | 0;
            const _last = item_lines.buf[_bind$5];
            const _x_buf = item_lines.buf;
            const _x_end = item_lines.len - 1 | 0;
            _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_first}`);
            const _bind$6 = _x_end - 1 | 0;
            let _tmp$4 = 0;
            while (true) {
              const _$2 = _tmp$4;
              if (_$2 < _bind$6) {
                const mid = _x_buf[1 + _$2 | 0];
                _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${mid}`);
                _tmp$4 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(out, `${_M0MPC16string6String6repeat(" ", indent_by)}${_last},`);
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0FPC15debug19bracket__seq__lines(open, close, indent_by, contents) {
    if (contents.len === 0) {
      return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
    } else {
      if (contents.len === 1) {
        const _item = contents.buf[0];
        if (_item.len > 1) {
          const lines = _M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines;
          if (!(lines.len === 0)) {
            const last_i = lines.len - 1 | 0;
            if (last_i < 0 || last_i >= lines.len) {
              $panic();
            }
            const _bind$3 = `${lines.buf[last_i]},`;
            if (last_i < 0 || last_i >= lines.len) {
              $panic();
            }
            lines.buf[last_i] = _bind$3;
          }
          const _self = new _M0TPB5ArrayGsE([], 0);
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, open);
          _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(lines));
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, close);
          return _self;
        } else {
          const inner = _M0FPC15debug14compact__lines(_item);
          if (inner.len === 0) {
            return new _M0TPB5ArrayGsE([`${open}${close}`], 1);
          } else {
            if (inner.len === 1) {
              const _x = inner.buf[0];
              if (open === "{" && close === "}") {
                const inner$2 = _M0MPC16string6String4trim(_x, undefined);
                if (_M0IPC16string10StringViewPB2Eq5equal(inner$2, _M0FPC15debug19bracket__seq__linesN6recordS2934)) {
                  return new _M0TPB5ArrayGsE(["{}"], 1);
                } else {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p = "{ ";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, inner$2);
                  const _p$2 = " }";
                  _string_builder.val = `${_string_builder.val}${_p$2}`;
                  return new _M0TPB5ArrayGsE([_string_builder.val], 1);
                }
              } else {
                return new _M0TPB5ArrayGsE([`${open}${_x}${close}`], 1);
              }
            } else {
              const _self = new _M0TPB5ArrayGsE([], 0);
              _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, open);
              _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug14indent__spaces(indent_by, new _M0TPC15debug13ContentParens(0, _item)).lines));
              _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, close);
              return _self;
            }
          }
        }
      } else {
        const out = new _M0TPB5ArrayGsE([open], 1);
        _M0FPC15debug21push__indented__items(out, indent_by, contents);
        _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(out, close);
        return out;
      }
    }
  }
  function _M0FPC15debug17comma__seq__lines(begin, end, contents) {
    if (begin === "[" && end === "]") {
      return _M0FPC15debug19bracket__seq__lines("[", "]", 2, contents);
    } else {
      if (begin === "{" && end === "}") {
        return _M0FPC15debug19bracket__seq__lines("{", "}", 2, contents);
      } else {
        if (begin === "" && end === "") {
          let lines;
          if (contents.len === 0) {
            lines = new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
          } else {
            if (contents.len === 1) {
              const _item = contents.buf[0];
              lines = _M0FPC15debug15surround__lines(begin, end, _item);
            } else {
              const _first = contents.buf[0];
              const _bind$3 = contents.len - 1 | 0;
              const _last = contents.buf[_bind$3];
              const _x_buf = contents.buf;
              const _x_end = contents.len - 1 | 0;
              const space = _M0MPC16string6String6repeat(" ", begin.length);
              const middle_lines = new _M0TPB5ArrayGsE([], 0);
              const _bind$4 = _x_end - 1 | 0;
              let _tmp$2 = 0;
              while (true) {
                const _ = _tmp$2;
                if (_ < _bind$4) {
                  const item = _x_buf[1 + _ | 0];
                  const _bind$5 = _M0FPC15debug15surround__lines(space, ",", item);
                  _M0MPC15array5Array6appendGsE(middle_lines, new _M0TPB9ArrayViewGsE(_bind$5.buf, 0, _bind$5.len));
                  _tmp$2 = _ + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const _self = new _M0TPB5ArrayGsE([], 0);
              _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug15surround__lines(begin, ",", _first)));
              _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(middle_lines));
              _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_M0FPC15debug15surround__lines(space, end, _last)));
              lines = _self;
            }
          }
          const _p = new _M0TPB5ArrayGsE([], 0);
          const _p$2 = lines.len;
          const _p$3 = lines.buf;
          let _tmp$2 = 0;
          while (true) {
            const _p$4 = _tmp$2;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              const _p$6 = "";
              if (!(_p$5 === _p$6)) {
                _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_p, _p$5);
              }
              _tmp$2 = _p$4 + 1 | 0;
              continue;
            } else {
              return _p;
            }
          }
        } else {
          if (contents.len === 0) {
            return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
          } else {
            if (contents.len === 1) {
              const _item = contents.buf[0];
              const _p = new _M0TPB5ArrayGsE([], 0);
              const _p$2 = _item.len;
              const _p$3 = _item.buf;
              let item_lines;
              let _tmp$2 = 0;
              while (true) {
                const _p$4 = _tmp$2;
                if (_p$4 < _p$2) {
                  const _p$5 = _p$3[_p$4];
                  const _p$6 = "";
                  if (!(_p$5 === _p$6)) {
                    _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_p, _p$5);
                  }
                  _tmp$2 = _p$4 + 1 | 0;
                  continue;
                } else {
                  item_lines = _p;
                  break;
                }
              }
              if (item_lines.len === 0) {
                return new _M0TPB5ArrayGsE([`${begin}${end}`], 1);
              } else {
                if (item_lines.len === 1) {
                  const _x = item_lines.buf[0];
                  return new _M0TPB5ArrayGsE([`${begin}${_x}${end}`], 1);
                } else {
                  const _bind$3 = item_lines.len - 1 | 0;
                  const _last_line = item_lines.buf[_bind$3];
                  const _x = new _M0TPB9ArrayViewGsE(item_lines.buf, 0, item_lines.len - 1 | 0);
                  const _self = new _M0TPB5ArrayGsE([], 0);
                  _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, begin);
                  const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_x.end - _x.start | 0);
                  const _p$5 = _x.end - _x.start | 0;
                  let _tmp$3 = 0;
                  while (true) {
                    const _p$6 = _tmp$3;
                    if (_p$6 < _p$5) {
                      const _p$7 = _x.buf[_x.start + _p$6 | 0];
                      const _p$8 = `${_M0MPC16string6String6repeat(" ", 2)}${_p$7}`;
                      _p$4.buf[_p$6] = _p$8;
                      _tmp$3 = _p$6 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array5Array4iterGsE(_p$4));
                  _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, `${_M0MPC16string6String6repeat(" ", 2)}${_last_line},`);
                  _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, end);
                  return _self;
                }
              }
            } else {
              const out = new _M0TPB5ArrayGsE([begin], 1);
              _M0FPC15debug21push__indented__items(out, 2, contents);
              _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(out, end);
              return out;
            }
          }
        }
      }
    }
  }
  function _M0FPC15debug10comma__seq(begin, end, contents) {
    const _bind$3 = contents.len;
    const _bind$4 = contents.buf;
    let _tmp$2 = 0;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$2;
      const size = _tmp$3;
      if (_ < _bind$3) {
        const c = _bind$4[_];
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = size + c.size | 0;
        continue;
      } else {
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(contents.len);
        const _p$2 = contents.len;
        const _p$3 = contents.buf;
        let _tmp$4 = 0;
        while (true) {
          const _p$4 = _tmp$4;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _p$5.lines;
            _p.buf[_p$4] = _p$6;
            _tmp$4 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return new _M0TPC15debug7Content(size, _M0FPC15debug17comma__seq__lines(begin, end, _p), false);
      }
    }
  }
  function _M0FPC15debug14print__content(r) {
    return _M0MPC15array5Array4joinGsE(r.lines, _M0FPC15debug14print__contentN6recordS2989);
  }
  function _M0FPC15debug14with__resizing(threshold, rendered_children) {
    if (threshold <= 0) {
      return rendered_children;
    } else {
      const compacted = _M0MPC15debug7Content7compact(rendered_children);
      const _p = compacted.lines;
      let _tmp$2;
      let _p$2;
      _L: {
        _L$2: {
          const _p$3 = _p.len;
          const _p$4 = _p.buf;
          let _tmp$3 = 0;
          while (true) {
            const _p$5 = _tmp$3;
            if (_p$5 < _p$3) {
              const _p$6 = _p$4[_p$5];
              if (!(_p$6.length <= threshold)) {
                _p$2 = false;
                break _L$2;
              }
              _tmp$3 = _p$5 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = true;
          break _L;
        }
        _tmp$2 = _p$2;
      }
      if (_tmp$2) {
        return compacted;
      } else {
        return rendered_children;
      }
    }
  }
  function _M0MPC15debug4Repr17info__adds__depth(info) {
    let _tmp$2;
    switch (info.$tag) {
      case 12: {
        _tmp$2 = true;
        break;
      }
      case 13: {
        _tmp$2 = true;
        break;
      }
      case 16: {
        _tmp$2 = true;
        break;
      }
      default: {
        _tmp$2 = false;
      }
    }
    return !_tmp$2;
  }
  function _M0MPC15debug4Repr19prune__info_2einnerN2goS2996(replacement, d, node) {
    const children = _M0MPC15debug4Repr8children(node);
    if (d <= 0) {
      if (children.len === 0) {
        return node;
      } else {
        if (!_M0MPC15debug4Repr17info__adds__depth(node)) {
          const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
          const _p$2 = children.len;
          const _p$3 = children.buf;
          let _tmp$2 = 0;
          while (true) {
            const _p$4 = _tmp$2;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS2996(replacement, d, _p$5);
              _p.buf[_p$4] = _p$6;
              _tmp$2 = _p$4 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0MPC15debug4Repr14with__children(node, _p);
        } else {
          return replacement;
        }
      }
    } else {
      if (children.len === 0) {
        return node;
      } else {
        const next_depth = _M0MPC15debug4Repr17info__adds__depth(node) ? d - 1 | 0 : d;
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$2 = children.len;
        const _p$3 = children.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$4 = _tmp$2;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _M0MPC15debug4Repr19prune__info_2einnerN2goS2996(replacement, next_depth, _p$5);
            _p.buf[_p$4] = _p$6;
            _tmp$2 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0MPC15debug4Repr14with__children(node, _p);
      }
    }
  }
  function _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth) {
    if (max_depth === undefined) {
      return self;
    } else {
      const _Some = max_depth;
      const _depth = _Some;
      return _M0MPC15debug4Repr19prune__info_2einnerN2goS2996(replacement, 1 > _depth ? 1 : _depth, self);
    }
  }
  function _M0MPC15debug4Repr11prune__info(self, replacement$46$opt, max_depth) {
    let replacement;
    if (replacement$46$opt === undefined) {
      replacement = _M0DTPC15debug4Repr7Omitted__;
    } else {
      const _Some = replacement$46$opt;
      replacement = _Some;
    }
    return _M0MPC15debug4Repr19prune__info_2einner(self, replacement, max_depth);
  }
  function _M0FPC15debug17is__unquoted__key(key) {
    let _cursor_228 = 0;
    const _input_end_230 = key.length;
    let _accept_state_231 = -1;
    let _match_end_232 = -1;
    let _labelled_block_result;
    _L: {
      if (_cursor_228 < _input_end_230) {
        let _labelled_block_result$2;
        _L$2: {
          const _next_char_237 = key.charCodeAt(_cursor_228);
          _cursor_228 = _cursor_228 + 1 | 0;
          if (_next_char_237 < 96) {
            if (_next_char_237 < 95) {
              _labelled_block_result = undefined;
              break _L;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$2;
            }
          } else {
            if (_next_char_237 > 96) {
              if (_next_char_237 < 123) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        while (true) {
          if (_cursor_228 < _input_end_230) {
            let _labelled_block_result$3;
            _L$3: {
              const _next_char_235 = key.charCodeAt(_cursor_228);
              _cursor_228 = _cursor_228 + 1 | 0;
              if (_next_char_235 < 91) {
                if (_next_char_235 < 58) {
                  if (_next_char_235 < 48) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  }
                } else {
                  if (_next_char_235 > 64) {
                    _labelled_block_result$3 = undefined;
                    break _L$3;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_235 > 94) {
                  if (_next_char_235 < 97) {
                    if (_next_char_235 < 96) {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_235 > 122) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _accept_state_231 = 0;
            _match_end_232 = _cursor_228;
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    const _bind$3 = _accept_state_231;
    if (_bind$3 === 0) {
      return true;
    } else {
      return false;
    }
  }
  function _M0FPC15debug20pretty__print__label(name) {
    return _M0FPC15debug17is__unquoted__key(name) ? name : _M0MPC16string6String14escape_2einner(name, true);
  }
  function _M0MPC15debug4Repr13pretty__print(self, children) {
    switch (self.$tag) {
      case 0: {
        return _M0FPC15debug10comma__seq("(", ")", new _M0TPB5ArrayGRPC15debug13ContentParensE([], 0));
      }
      case 1: {
        const _Integer = self;
        const _s = _Integer._0;
        let _tmp$2;
        if (_s.length >= 1) {
          const _x = _s.charCodeAt(0);
          if (_x === 45) {
            _tmp$2 = 1;
          } else {
            _tmp$2 = 0;
          }
        } else {
          _tmp$2 = 0;
        }
        return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$2, new _M0TPB5ArrayGsE([_s], 1)));
      }
      case 2: {
        const _DoubleLit = self;
        const _x = _DoubleLit._0;
        const needs_parens = 1 / _x < 0;
        return _M0FPC15debug12leaf_2einner(String(_x), needs_parens);
      }
      case 3: {
        const _FloatLit = self;
        const _x$2 = _FloatLit._0;
        const needs_parens$2 = Math.fround(Math.fround(1) / _x$2) < Math.fround(0);
        return _M0FPC15debug12leaf_2einner(_M0IPC15float5FloatPB4Show10to__string(_x$2), needs_parens$2);
      }
      case 4: {
        const _BoolLit = self;
        const _x$3 = _BoolLit._0;
        return _M0FPC15debug12leaf_2einner(_x$3 ? "true" : "false", false);
      }
      case 5: {
        const _CharLit = self;
        const _x$4 = _CharLit._0;
        return _M0FPC15debug12leaf_2einner(_M0MPC14char4Char14escape_2einner(_x$4, true), false);
      }
      case 6: {
        const _StringLit = self;
        const _x$5 = _StringLit._0;
        return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_M0MPC16string6String14escape_2einner(_x$5, true)));
      }
      case 7: {
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$2 = children.len;
        const _p$3 = children.buf;
        let _tmp$3 = 0;
        while (true) {
          const _p$4 = _tmp$3;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _M0MPC15debug7Content8no__wrap(_p$5);
            _p.buf[_p$4] = _p$6;
            _tmp$3 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FPC15debug10comma__seq("(", ")", _p);
      }
      case 10: {
        const _Enum = self;
        const _name = _Enum._0;
        if (children.len === 0) {
          return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_name));
        } else {
          if (_name === "Tuple") {
            const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
            const _p$5 = children.len;
            const _p$6 = children.buf;
            let _tmp$4 = 0;
            while (true) {
              const _p$7 = _tmp$4;
              if (_p$7 < _p$5) {
                const _p$8 = _p$6[_p$7];
                const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
                _p$4.buf[_p$7] = _p$9;
                _tmp$4 = _p$7 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return _M0FPC15debug10comma__seq("(", ")", _p$4);
          } else {
            const _tmp$4 = `${_name}(`;
            const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
            const _p$5 = children.len;
            const _p$6 = children.buf;
            let _tmp$5 = 0;
            while (true) {
              const _p$7 = _tmp$5;
              if (_p$7 < _p$5) {
                const _p$8 = _p$6[_p$7];
                const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
                _p$4.buf[_p$7] = _p$9;
                _tmp$5 = _p$7 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return _M0FPC15debug10comma__seq(_tmp$4, ")", _p$4);
          }
        }
      }
      case 8: {
        const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$5 = children.len;
        const _p$6 = children.buf;
        let _tmp$4 = 0;
        while (true) {
          const _p$7 = _tmp$4;
          if (_p$7 < _p$5) {
            const _p$8 = _p$6[_p$7];
            const _p$9 = _M0MPC15debug7Content8no__wrap(_p$8);
            _p$4.buf[_p$7] = _p$9;
            _tmp$4 = _p$7 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FPC15debug10comma__seq("[", "]", _p$4);
      }
      case 9: {
        const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$8 = children.len;
        const _p$9 = children.buf;
        let _tmp$5 = 0;
        while (true) {
          const _p$10 = _tmp$5;
          if (_p$10 < _p$8) {
            const _p$11 = _p$9[_p$10];
            const _p$12 = _M0MPC15debug7Content8no__wrap(_p$11);
            _p$7.buf[_p$10] = _p$12;
            _tmp$5 = _p$10 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FPC15debug10comma__seq("{", "}", _p$7);
      }
      case 14: {
        const _Opaque = self;
        const _name$2 = _Opaque._0;
        if (children.len === 0) {
          return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", _M0FPC15debug8verbatim(_name$2)));
        } else {
          const _tmp$6 = _M0FPC15debug8verbatim(`${_name$2}:`);
          const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
          const _p$11 = children.len;
          const _p$12 = children.buf;
          let _tmp$7 = 0;
          while (true) {
            const _p$13 = _tmp$7;
            if (_p$13 < _p$11) {
              const _p$14 = _p$12[_p$13];
              const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
              _p$10.buf[_p$13] = _p$15;
              _tmp$7 = _p$13 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const body = _M0IPC15debug13ContentParensPB3Add3add(_tmp$6, _M0FPC15debug6indent("  ", _M0MPC15debug7Content8no__wrap(_M0FPC15debug10comma__seq("", "", _p$10))));
          return _M0FPC15debug10no__parens(_M0FPC15debug8surround("<", ">", body));
        }
      }
      case 15: {
        const _Literal = self;
        const _str = _Literal._0;
        return _M0FPC15debug10no__parens(_M0FPC15debug8verbatim(_str));
      }
      case 11: {
        const _p$10 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(children.len);
        const _p$11 = children.len;
        const _p$12 = children.buf;
        let _tmp$6 = 0;
        while (true) {
          const _p$13 = _tmp$6;
          if (_p$13 < _p$11) {
            const _p$14 = _p$12[_p$13];
            const _p$15 = _M0MPC15debug7Content8no__wrap(_p$14);
            _p$10.buf[_p$13] = _p$15;
            _tmp$6 = _p$13 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FPC15debug10comma__seq("{", "}", _p$10);
      }
      case 16: {
        if (children.len === 2) {
          const _key = children.buf[0];
          const _val = children.buf[1];
          const k = _M0MPC15debug7Content8no__wrap(_key);
          const v = _M0MPC15debug7Content8no__wrap(_val);
          const _bind$3 = v.lines;
          if (_bind$3.len === 0) {
            return _M0FPC15debug14empty__content();
          } else {
            const _first = _bind$3.buf[0];
            const _x$6 = new _M0TPB9ArrayViewGsE(_bind$3.buf, 1, _bind$3.len);
            const head = `${_M0FPC15debug14print__content(_M0FPC15debug8surround("", ": ", k))}${_first}`;
            const _tmp$7 = (1 + k.size | 0) + v.size | 0;
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, head);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
            return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$7, _self));
          }
        } else {
          return _M0FPC15debug14empty__content();
        }
      }
      case 13: {
        const _EnumLabeledArg = self;
        const _name$3 = _EnumLabeledArg._0;
        if (children.len === 1) {
          const _val = children.buf[0];
          const _bind$3 = _val.lines;
          if (_bind$3.len === 0) {
            return _M0FPC15debug14empty__content();
          } else {
            const _first = _bind$3.buf[0];
            const _x$6 = new _M0TPB9ArrayViewGsE(_bind$3.buf, 1, _bind$3.len);
            const _tmp$7 = 1 + _val.size | 0;
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, `${_name$3}=${_first}`);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
            return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$7, _self));
          }
        } else {
          return _M0FPC15debug14empty__content();
        }
      }
      case 12: {
        const _RecordField = self;
        const _name$4 = _RecordField._0;
        if (children.len === 1) {
          const _val = children.buf[0];
          const label = _M0FPC15debug20pretty__print__label(_name$4);
          const v = _M0MPC15debug7Content8no__wrap(_val);
          const _bind$3 = v.lines;
          if (_bind$3.len === 0) {
            return _M0FPC15debug14empty__content();
          } else {
            const _first = _bind$3.buf[0];
            const _x$6 = new _M0TPB9ArrayViewGsE(_bind$3.buf, 1, _bind$3.len);
            const _tmp$7 = 1 + v.size | 0;
            const _self = new _M0TPB5ArrayGsE([], 0);
            _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_self, `${label}: ${_first}`);
            _M0MPC15array5Array10push__iterGsE(_self, _M0MPC15array9ArrayView4iterGsE(_x$6));
            return _M0FPC15debug10no__parens(_M0FPC15debug15content__parens(_tmp$7, _self));
          }
        } else {
          return _M0FPC15debug14empty__content();
        }
      }
      default: {
        return _M0FPC15debug6parens(_M0FPC15debug8verbatim("..."));
      }
    }
  }
  function _M0MPC15debug4Repr12render__repr(self, threshold) {
    const label = _M0MPC15debug4Repr7shallow(self);
    const _p = _M0MPC15debug4Repr8children(self);
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_p.len);
    const _p$3 = _p.len;
    const _p$4 = _p.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$5 = _tmp$2;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = _M0MPC15debug4Repr12render__repr(_p$6, threshold);
        _p$2.buf[_p$5] = _p$7;
        _tmp$2 = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const children = _p$2;
    return _M0FPC15debug14with__resizing(threshold, _M0MPC15debug4Repr13pretty__print(label, children));
  }
  function _M0FPC15debug14render__pruned(r, max_depth) {
    const info = _M0MPC15debug4Repr11prune__info(r, undefined, max_depth);
    return _M0FPC15debug14print__content(_M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(info, 70)));
  }
  function _M0IPC14json4JsonPC15debug5Debug8to__repr(self) {
    switch (self.$tag) {
      case 0: {
        return _M0MPC15debug4Repr4ctor("Null", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
      }
      case 1: {
        return _M0MPC15debug4Repr4ctor("True", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
      }
      case 2: {
        return _M0MPC15debug4Repr4ctor("False", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
      }
      case 3: {
        const _Number = self;
        const _number = _Number._0;
        const _repr = _Number._1;
        return _repr === undefined ? _M0MPC15debug4Repr4ctor("Number", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0MPC15debug4Repr4ReprGdE(_number) }], 1)) : _M0MPC15debug4Repr4ctor("Number", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0MPC15debug4Repr4ReprGdE(_number) }, { _0: _M0IPC14json4JsonPC15debug5Debug8to__reprN6constrS3094, _1: _M0MPC15debug4Repr4ReprGOsE(_repr) }], 2));
      }
      case 4: {
        const _String = self;
        const _string = _String._0;
        return _M0MPC15debug4Repr4ctor("String", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0MPC15debug4Repr4ReprGsE(_string) }], 1));
      }
      case 5: {
        const _Array = self;
        const _array = _Array._0;
        return _M0MPC15debug4Repr4ctor("Array", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0MPC15debug4Repr4ReprGRPB5ArrayGRPC14json4JsonEE(_array) }], 1));
      }
      default: {
        const _Object = self;
        const _object = _Object._0;
        return _M0MPC15debug4Repr4ctor("Object", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0MPC15debug4Repr4ReprGRPB3MapGsRPC14json4JsonEE(_object) }], 1));
      }
    }
  }
  function _M0FPC15debug15relative__error(x, y) {
    if (x === y) {
      return 0;
    } else {
      const denom = _M0MPC16double6Double3max(Math.abs(x), Math.abs(y));
      return denom === 0 ? Math.abs(x - y) : Math.abs(x - y) / denom;
    }
  }
  function _M0FPC15debug16info__approx__eq(max_relative_error, x, y) {
    switch (x.$tag) {
      case 0: {
        if (y.$tag === 0) {
          return true;
        } else {
          return false;
        }
      }
      case 1: {
        const _Integer = x;
        const _x1 = _Integer._0;
        if (y.$tag === 1) {
          const _Integer$2 = y;
          const _y1 = _Integer$2._0;
          return _x1 === _y1;
        } else {
          return false;
        }
      }
      case 2: {
        const _DoubleLit = x;
        const _x1$2 = _DoubleLit._0;
        if (y.$tag === 2) {
          const _DoubleLit$2 = y;
          const _y1 = _DoubleLit$2._0;
          return _M0FPC15debug15relative__error(_x1$2, _y1) <= max_relative_error;
        } else {
          return false;
        }
      }
      case 3: {
        const _FloatLit = x;
        const _x1$3 = _FloatLit._0;
        if (y.$tag === 3) {
          const _FloatLit$2 = y;
          const _y1 = _FloatLit$2._0;
          return _x1$3 === _y1;
        } else {
          return false;
        }
      }
      case 4: {
        const _BoolLit = x;
        const _x1$4 = _BoolLit._0;
        if (y.$tag === 4) {
          const _BoolLit$2 = y;
          const _y1 = _BoolLit$2._0;
          return _x1$4 === _y1;
        } else {
          return false;
        }
      }
      case 5: {
        const _CharLit = x;
        const _x1$5 = _CharLit._0;
        if (y.$tag === 5) {
          const _CharLit$2 = y;
          const _y1 = _CharLit$2._0;
          return _x1$5 === _y1;
        } else {
          return false;
        }
      }
      case 6: {
        const _StringLit = x;
        const _x1$6 = _StringLit._0;
        if (y.$tag === 6) {
          const _StringLit$2 = y;
          const _y1 = _StringLit$2._0;
          return _x1$6 === _y1;
        } else {
          return false;
        }
      }
      case 7: {
        if (y.$tag === 7) {
          return true;
        } else {
          return false;
        }
      }
      case 8: {
        if (y.$tag === 8) {
          return true;
        } else {
          return false;
        }
      }
      case 9: {
        if (y.$tag === 9) {
          return true;
        } else {
          return false;
        }
      }
      case 10: {
        const _Enum = x;
        const _n1 = _Enum._0;
        if (y.$tag === 10) {
          const _Enum$2 = y;
          const _n2 = _Enum$2._0;
          return _n1 === _n2;
        } else {
          return false;
        }
      }
      case 11: {
        if (y.$tag === 11) {
          return true;
        } else {
          return false;
        }
      }
      case 12: {
        const _RecordField = x;
        const _n1$2 = _RecordField._0;
        if (y.$tag === 12) {
          const _RecordField$2 = y;
          const _n2 = _RecordField$2._0;
          return _n1$2 === _n2;
        } else {
          return false;
        }
      }
      case 13: {
        const _EnumLabeledArg = x;
        const _n1$3 = _EnumLabeledArg._0;
        if (y.$tag === 13) {
          const _EnumLabeledArg$2 = y;
          const _n2 = _EnumLabeledArg$2._0;
          return _n1$3 === _n2;
        } else {
          return false;
        }
      }
      case 14: {
        const _Opaque = x;
        const _n1$4 = _Opaque._0;
        if (y.$tag === 14) {
          const _Opaque$2 = y;
          const _n2 = _Opaque$2._0;
          return _n1$4 === _n2;
        } else {
          return false;
        }
      }
      case 15: {
        const _Literal = x;
        const _x1$7 = _Literal._0;
        if (y.$tag === 15) {
          const _Literal$2 = y;
          const _y1 = _Literal$2._0;
          return _x1$7 === _y1;
        } else {
          return false;
        }
      }
      case 16: {
        if (y.$tag === 16) {
          return true;
        } else {
          return false;
        }
      }
      default: {
        if (y.$tag === 17) {
          return true;
        } else {
          return false;
        }
      }
    }
  }
  function _M0FPC15debug21info__is__unimportant(info) {
    switch (info.$tag) {
      case 16: {
        return true;
      }
      case 7: {
        return true;
      }
      case 8: {
        return true;
      }
      case 9: {
        return true;
      }
      default: {
        return false;
      }
    }
  }
  function _M0FPC15debug16diff__info__withN2goS3156(max_relative_error, left_node, right_node) {
    if (_M0FPC15debug16info__approx__eq(max_relative_error, left_node, right_node)) {
      const xs = _M0MPC15debug4Repr8children(left_node);
      const ys = _M0MPC15debug4Repr8children(right_node);
      const xlen = xs.len;
      const ylen = ys.len;
      const min_len = xlen < ylen ? xlen : ylen;
      const children = new _M0TPB5ArrayGRPC15debug9ReprDeltaE([], 0);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < min_len) {
          if (i < 0 || i >= xs.len) {
            $panic();
          }
          const _tmp$3 = xs.buf[i];
          if (i < 0 || i >= ys.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(children, _M0FPC15debug16diff__info__withN2goS3156(max_relative_error, _tmp$3, ys.buf[i]));
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$3 = xs.len;
      const _bind$4 = min_len < 0 ? 0 : min_len > _bind$3 ? _bind$3 : min_len;
      const _bind_buf = xs.buf;
      const _bind$5 = _bind$3 - _bind$4 | 0;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$5) {
          const t = _bind_buf[_bind$4 + _ | 0];
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(children, new _M0DTPC15debug9ReprDelta6Extra1(t));
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = ys.len;
      const _bind$7 = min_len < 0 ? 0 : min_len > _bind$6 ? _bind$6 : min_len;
      const _bind_buf$2 = ys.buf;
      const _bind$8 = _bind$6 - _bind$7 | 0;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$8) {
          const t = _bind_buf$2[_bind$7 + _ | 0];
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(children, new _M0DTPC15debug9ReprDelta6Extra2(t));
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$5;
      if (_M0FPC15debug21info__is__unimportant(left_node)) {
        let _tmp$6;
        if (!(children.len === 0)) {
          let _tmp$7;
          let _p;
          _L: {
            _L$2: {
              const _p$2 = children.len;
              const _p$3 = children.buf;
              let _tmp$8 = 0;
              while (true) {
                const _p$4 = _tmp$8;
                if (_p$4 < _p$2) {
                  const _p$5 = _p$3[_p$4];
                  let _tmp$9;
                  if (_p$5.$tag === 0) {
                    _tmp$9 = true;
                  } else {
                    _tmp$9 = false;
                  }
                  if (!!_tmp$9) {
                    _p = false;
                    break _L$2;
                  }
                  _tmp$8 = _p$4 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$7 = true;
              break _L;
            }
            _tmp$7 = _p;
          }
          _tmp$6 = _tmp$7;
        } else {
          _tmp$6 = false;
        }
        _tmp$5 = _tmp$6;
      } else {
        _tmp$5 = false;
      }
      if (_tmp$5) {
        return new _M0DTPC15debug9ReprDelta9Different(left_node, right_node);
      } else {
        return new _M0DTPC15debug9ReprDelta4Same(_M0MPC15debug4Repr7shallow(left_node), children);
      }
    } else {
      return new _M0DTPC15debug9ReprDelta9Different(left_node, right_node);
    }
  }
  function _M0FPC15debug16diff__info__with(left, right, max_relative_error) {
    return _M0FPC15debug16diff__info__withN2goS3156(max_relative_error, left, right);
  }
  function _M0FPC15debug18diff__repr_2einner(x, y, max_relative_error) {
    return _M0FPC15debug16diff__info__with(x, y, max_relative_error);
  }
  function _M0FPC15debug10diff__repr(x, y, max_relative_error$46$opt) {
    let max_relative_error;
    if (max_relative_error$46$opt.$tag === 1) {
      const _Some = max_relative_error$46$opt;
      max_relative_error = _Some._0;
    } else {
      max_relative_error = 1e-12;
    }
    return _M0FPC15debug18diff__repr_2einner(x, y, max_relative_error);
  }
  function _M0FPC15debug11mark__added(use_ansi, x) {
    return use_ansi ? _M0FPC15debug8surround("\u001b[32m+", "\u001b[0m", x) : _M0FPC15debug8surround("+", "", x);
  }
  function _M0FPC15debug13mark__removed(use_ansi, x) {
    return use_ansi ? _M0FPC15debug8surround("\u001b[31m-", "\u001b[0m", x) : _M0FPC15debug8surround("-", "", x);
  }
  function _M0FPC15debug13render__delta(threshold, use_ansi, delta) {
    switch (delta.$tag) {
      case 0: {
        const _Same = delta;
        const _label = _Same._0;
        const _children_delta = _Same._1;
        const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(_children_delta.len);
        const _p$2 = _children_delta.len;
        const _p$3 = _children_delta.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$4 = _tmp$2;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = _M0FPC15debug13render__delta(threshold, use_ansi, _p$5);
            _p.buf[_p$4] = _p$6;
            _tmp$2 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const children = _p;
        return _M0FPC15debug14with__resizing(threshold, _M0MPC15debug4Repr13pretty__print(_label, children));
      }
      case 1: {
        const _Different = delta;
        const _left = _Different._0;
        const _right = _Different._1;
        return _M0FPC15debug14with__resizing(threshold, _M0FPC15debug10no__parens(_M0IPC15debug13ContentParensPB3Add3add(_M0FPC15debug13mark__removed(use_ansi, _M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(_left, threshold))), _M0FPC15debug11mark__added(use_ansi, _M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(_right, threshold))))));
      }
      case 2: {
        const _Extra1 = delta;
        const _x = _Extra1._0;
        return _M0FPC15debug14with__resizing(threshold, _M0FPC15debug10no__parens(_M0FPC15debug13mark__removed(use_ansi, _M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(_x, threshold)))));
      }
      default: {
        const _Extra2 = delta;
        const _x$2 = _Extra2._0;
        return _M0FPC15debug14with__resizing(threshold, _M0FPC15debug10no__parens(_M0FPC15debug11mark__added(use_ansi, _M0MPC15debug7Content8no__wrap(_M0MPC15debug4Repr12render__repr(_x$2, threshold)))));
      }
    }
  }
  function _M0FPC15debug28pretty__print__delta_2einner(d, compact_threshold, use_ansi) {
    return _M0FPC15debug14print__content(_M0MPC15debug7Content8no__wrap(_M0FPC15debug13render__delta(compact_threshold, use_ansi, d)));
  }
  function _M0FPC15debug20pretty__print__delta(d, compact_threshold$46$opt, use_ansi$46$opt) {
    let compact_threshold;
    if (compact_threshold$46$opt === undefined) {
      compact_threshold = 70;
    } else {
      const _Some = compact_threshold$46$opt;
      compact_threshold = _Some;
    }
    const use_ansi = use_ansi$46$opt === -1 ? true : use_ansi$46$opt;
    return _M0FPC15debug28pretty__print__delta_2einner(d, compact_threshold, use_ansi);
  }
  function _M0IPC13int3IntPC15debug5Debug8to__repr(self) {
    const _p = _M0MPC13int3Int18to__string_2einner(self, 10);
    return new _M0DTPC15debug4Repr7Integer(_p);
  }
  function _M0IPC16double6DoublePC15debug5Debug8to__repr(self) {
    return new _M0DTPC15debug4Repr9DoubleLit(self);
  }
  function _M0IPC16string6StringPC15debug5Debug8to__repr(self) {
    return new _M0DTPC15debug4Repr9StringLit(self);
  }
  function _M0IPC15array5ArrayPC15debug5Debug8to__reprGRPC14json4JsonE(self) {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(self.len);
    const _p$2 = self.len;
    const _p$3 = self.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = _p$3[_p$4];
        const _p$6 = _M0MPC15debug4Repr4ReprGRPC14json4JsonE(_p$5);
        _p.buf[_p$4] = _p$6;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$4 = _p;
    return new _M0DTPC15debug4Repr5Array(_p$4);
  }
  function _M0IPC16option6OptionPC15debug5Debug8to__reprGsE(self) {
    if (self === undefined) {
      return _M0MPC15debug4Repr4ctor("None", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([], 0));
    } else {
      const _Some = self;
      const _x = _Some;
      return _M0MPC15debug4Repr4ctor("Some", new _M0TPB5ArrayGUOsRPC15debug4ReprEE([{ _0: undefined, _1: _M0MPC15debug4Repr4ReprGsE(_x) }], 1));
    }
  }
  function _M0IPB3MapPC15debug5Debug8to__reprGsRPC14json4JsonE(self) {
    const _acc = new _M0TPB5ArrayGURPC15debug4ReprRPC15debug4ReprEE([], 0);
    const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(self);
    let _tmp$2;
    while (true) {
      const _bind$3 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
      if (_bind$3 === undefined) {
        _tmp$2 = _acc;
        break;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _k = _x._0;
        const _v = _x._1;
        _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(_acc, { _0: _M0MPC15debug4Repr4ReprGsE(_k), _1: _M0MPC15debug4Repr4ReprGRPC14json4JsonE(_v) });
        continue;
      }
    }
    return _M0MPC15debug4Repr3map(_tmp$2);
  }
  function _M0FPC15debug10assert__eqGiE(a, b, msg, loc) {
    if (a !== b) {
      let fail_msg;
      if (msg === undefined) {
        const repr_a = _M0MPC15debug4Repr4ReprGiE(a);
        const repr_b = _M0MPC15debug4Repr4ReprGiE(b);
        const diff = _M0FPC15debug20pretty__print__delta(_M0FPC15debug10diff__repr(repr_a, repr_b, _M0DTPC16option6OptionGdE4None__), undefined, _M0FPC15debug10assert__eqN6constrS3240GiE);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_a, undefined));
        const _p$2 = " != ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_b, undefined));
        const _p$3 = "`\ndiff:\n";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, diff);
        fail_msg = _string_builder.val;
      } else {
        const _Some = msg;
        fail_msg = _Some;
      }
      return _M0FPB4failGuE(new _M0TPC16string10StringView(fail_msg, 0, fail_msg.length), loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0FPC15debug10assert__eqGRPC14json4JsonE(a, b, msg, loc) {
    if (_M0IP016_24default__implPB2Eq10not__equalGRPC14json4JsonE(a, b)) {
      let fail_msg;
      if (msg === undefined) {
        const repr_a = _M0MPC15debug4Repr4ReprGRPC14json4JsonE(a);
        const repr_b = _M0MPC15debug4Repr4ReprGRPC14json4JsonE(b);
        const diff = _M0FPC15debug20pretty__print__delta(_M0FPC15debug10diff__repr(repr_a, repr_b, _M0DTPC16option6OptionGdE4None__), undefined, _M0FPC15debug10assert__eqN6constrS3251GRPC14json4JsonE);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_a, undefined));
        const _p$2 = " != ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_b, undefined));
        const _p$3 = "`\ndiff:\n";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, diff);
        fail_msg = _string_builder.val;
      } else {
        const _Some = msg;
        fail_msg = _Some;
      }
      return _M0FPB4failGuE(new _M0TPC16string10StringView(fail_msg, 0, fail_msg.length), loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0FPC15debug10assert__eqGsE(a, b, msg, loc) {
    if (!(a === b)) {
      let fail_msg;
      if (msg === undefined) {
        const repr_a = _M0MPC15debug4Repr4ReprGsE(a);
        const repr_b = _M0MPC15debug4Repr4ReprGsE(b);
        const diff = _M0FPC15debug20pretty__print__delta(_M0FPC15debug10diff__repr(repr_a, repr_b, _M0DTPC16option6OptionGdE4None__), undefined, _M0FPC15debug10assert__eqN6constrS3262GsE);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "`";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_a, undefined));
        const _p$2 = " != ";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FPC15debug14render__pruned(repr_b, undefined));
        const _p$3 = "`\ndiff:\n";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, diff);
        fail_msg = _string_builder.val;
      } else {
        const _Some = msg;
        fail_msg = _Some;
      }
      return _M0FPB4failGuE(new _M0TPC16string10StringView(fail_msg, 0, fail_msg.length), loc);
    } else {
      return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
    if (self.len !== 0) {
      const _buf = self.buf;
      const _head = self.head;
      const _len = self.len;
      const cap = _buf.length;
      const head_len = cap - _head | 0;
      if (head_len >= _len) {
        const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, _head + _len | 0);
        const _bind$3 = [];
        return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0) };
      } else {
        return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, 0, _len - head_len | 0) };
      }
    } else {
      const _bind$3 = [];
      const _tmp$2 = new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0);
      const _bind$4 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0) };
    }
  }
  function _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, allocate_len, dst_offset) {
    if (self.len !== 0) {
      const _bind$3 = _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
      const _front = _bind$3._0;
      const _back = _bind$3._1;
      const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGURPC15debug4ReprRPC15debug4ReprEE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
      _M0MPB18UninitializedArray12unsafe__blitGURPC15debug4ReprRPC15debug4ReprEE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
      return dst;
    } else {
      return new Array(allocate_len);
    }
  }
  function _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
    const len = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = len;
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
    }
    const buf = new Array(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        const x = arr.buf[arr.start + i | 0];
        if (i >>> 0 < buf.length) {
          buf[i] = x;
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(buf, len, 0);
  }
  function _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
    const _p = self.buf;
    const old_cap = _p.length;
    const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
    const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
    self.head = 0;
    self.buf = new_buf;
  }
  function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
    const _tmp$2 = self.len;
    const _p = self.buf;
    if (_tmp$2 === _p.length) {
      _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
    }
    const _p$2 = self.buf;
    const cap = _p$2.length;
    const _p$3 = self.head + self.len | 0;
    const write_idx = _p$3 >= cap ? _p$3 - cap | 0 : _p$3;
    const _tmp$3 = self.buf;
    if (write_idx >>> 0 < _tmp$3.length) {
      _tmp$3[write_idx] = value;
    } else {
      $oob();
    }
    self.len = self.len + 1 | 0;
  }
  function _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
    if (self.len > 0) {
      const _tmp$2 = self.buf;
      const _tmp$3 = self.head;
      const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
      const _p = self.head + 1 | 0;
      const _p$2 = self.buf;
      const _p$3 = _p$2.length;
      self.head = _p >= _p$3 ? _p - _p$3 | 0 : _p;
      self.len = self.len - 1 | 0;
      return value;
    } else {
      return undefined;
    }
  }
  function _M0FPC13set21calc__grow__threshold(capacity) {
    return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
  }
  function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
    const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
    const _bind$3 = capacity$2 - 1 | 0;
    const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
    const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$6 = undefined;
    return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
  }
  function _M0FPC13set21capacity__for__length(length) {
    if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
      let capacity = _M0MPC13int3Int20next__power__of__two(length);
      if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
        capacity = Math.imul(capacity, 2) | 0;
      }
      return capacity;
    } else {
      return $panic("Set capacity overflow");
    }
  }
  function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
    const _bind$3 = self.tail;
    if (_bind$3 === -1) {
      self.head = entry;
    } else {
      const _tmp$2 = self.entries;
      const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$3 = _p$2;
      }
      _tmp$3.next = entry;
    }
    self.tail = idx;
    self.entries[idx] = entry;
    self.size = self.size + 1 | 0;
  }
  function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
    const _bind$3 = entry.next;
    if (_bind$3 === undefined) {
      self.tail = new_idx;
    } else {
      const _Some = _bind$3;
      const _next = _Some;
      _next.prev = new_idx;
    }
    self.entries[new_idx] = entry;
  }
  function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
    let _tmp$2 = entry.psl + 1 | 0;
    let _tmp$3 = idx + 1 & self.capacity_mask;
    let _tmp$4 = entry;
    while (true) {
      const psl = _tmp$2;
      const idx$2 = _tmp$3;
      const entry$2 = _tmp$4;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
          _tmp$2 = _curr_entry.psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          _tmp$4 = _curr_entry;
          continue;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
    const hash = outer.hash;
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr = _Some;
        if (psl > _curr.psl) {
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
          return undefined;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
    self.size = 0;
    self.head = undefined;
    self.tail = -1;
    let _tmp$2 = old_head;
    while (true) {
      const x = _tmp$2;
      if (x === undefined) {
        return;
      } else {
        const _Some = x;
        const _e = _Some;
        const next_in_chain = _e.next;
        _e.next = undefined;
        _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
        _tmp$2 = next_in_chain;
        continue;
      }
    }
  }
  function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
    let idx;
    let psl;
    _L: {
      let _tmp$2 = 0;
      let _tmp$3 = hash & self.capacity_mask;
      while (true) {
        const psl$2 = _tmp$2;
        const idx$2 = _tmp$3;
        const _bind$3 = self.entries[idx$2];
        if (_bind$3 === undefined) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          idx = idx$2;
          psl = psl$2;
          break _L;
        } else {
          const _Some = _bind$3;
          const _curr_entry = _Some;
          let _tmp$4;
          if (_curr_entry.hash === hash) {
            const _p = _curr_entry.key;
            _tmp$4 = _p.coro_id === key.coro_id;
          } else {
            _tmp$4 = false;
          }
          if (_tmp$4) {
            return undefined;
          }
          if (psl$2 > _curr_entry.psl) {
            if (self.size >= self.grow_at) {
              _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
              _tmp$2 = 0;
              _tmp$3 = hash & self.capacity_mask;
              continue;
            }
            _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
            idx = idx$2;
            psl = psl$2;
            break _L;
          }
          _tmp$2 = psl$2 + 1 | 0;
          _tmp$3 = idx$2 + 1 & self.capacity_mask;
          continue;
        }
      }
    }
    const _bind$3 = self.tail;
    const _bind$4 = undefined;
    const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
    _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
  }
  function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
    _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
  }
  function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function _M0MPC13set3Set13remove__entryGRPC35async8internal9coroutine9CoroutineE(self, entry) {
    const _bind$3 = entry.prev;
    if (_bind$3 === -1) {
      self.head = entry.next;
    } else {
      const _tmp$2 = self.entries;
      const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
      let _tmp$3;
      if (_p === undefined) {
        _tmp$3 = $panic();
      } else {
        const _p$2 = _p;
        _tmp$3 = _p$2;
      }
      _tmp$3.next = entry.next;
    }
    const _bind$4 = entry.next;
    if (_bind$4 === undefined) {
      self.tail = entry.prev;
      return;
    } else {
      const _Some = _bind$4;
      const _next = _Some;
      _next.prev = entry.prev;
      return;
    }
  }
  function _M0MPC13set3Set11shift__backGRPC35async8internal9coroutine9CoroutineE(self, idx) {
    let _tmp$2 = idx;
    while (true) {
      const cur = _tmp$2;
      const next = cur + 1 & self.capacity_mask;
      _L: {
        const _bind$3 = self.entries[next];
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _x$2 = _x.psl;
          if (_x$2 === 0) {
            break _L;
          } else {
            _x.psl = _x.psl - 1 | 0;
            _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
            _tmp$2 = next;
            continue;
          }
        }
      }
      self.entries[cur] = undefined;
      return;
    }
  }
  function _M0MPC13set3Set6removeGRPC35async8internal9coroutine9CoroutineE(self, key) {
    const hash = _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key);
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const i = _tmp$2;
      const idx = _tmp$3;
      const _bind$3 = self.entries[idx];
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _entry = _Some;
        let _tmp$4;
        if (_entry.hash === hash) {
          const _p = _entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          _M0MPC13set3Set13remove__entryGRPC35async8internal9coroutine9CoroutineE(self, _entry);
          _M0MPC13set3Set11shift__backGRPC35async8internal9coroutine9CoroutineE(self, idx);
          self.size = self.size - 1 | 0;
          return;
        }
        if (i > _entry.psl) {
          return;
        }
        _tmp$2 = i + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  function _M0MPC13set3Set4iterGRPC35async8internal9coroutine9CoroutineE(self) {
    const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRPC35async8internal9coroutine9CoroutineEE(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
      _L: {
        if (remaining.val > 0) {
          const _bind$3 = curr_entry.val;
          if (_bind$3 === undefined) {
            break _L;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _key = _x.key;
            const _next = _x.next;
            curr_entry.val = _next;
            remaining.val = remaining.val - 1 | 0;
            return _key;
          }
        } else {
          break _L;
        }
      }
      return undefined;
    }, len);
  }
  function _M0FPC35async8internal9coroutine29has__immediately__ready__task() {
    const _p = _M0FPC35async8internal9coroutine9scheduler.run_later;
    return !(_p.len === 0);
  }
  function _M0FPC35async8internal9coroutine10reschedule() {
    const _p = _M0FPC35async8internal9coroutine9scheduler.run_later;
    const n = _p.len;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < n) {
        const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FPC35async8internal9coroutine9scheduler.run_later);
        if (_bind$3 === undefined) {
          return;
        } else {
          const _Some = _bind$3;
          const _coro = _Some;
          _coro.ready = false;
          const _bind$4 = _coro.state;
          if (_bind$4.$tag === 4) {
            const _Suspend = _bind$4;
            const _cont = _Suspend._0;
            _coro.state = _M0DTPC35async8internal9coroutine5State7Running__;
            const last_coro = _M0FPC35async8internal9coroutine9scheduler.curr_coro;
            _M0FPC35async8internal9coroutine9scheduler.curr_coro = _coro;
            if (_coro.cancelled && !_coro.shielded) {
              _cont(1);
            } else {
              _cont(0);
            }
            _M0FPC35async8internal9coroutine9scheduler.curr_coro = last_coro;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
    _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
  }
  function _M0MPC35async8internal9coroutine9Coroutine4wake(self) {
    if (!self.ready) {
      const _bind$3 = self.state;
      if (_bind$3.$tag === 4) {
        self.ready = true;
        _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FPC35async8internal9coroutine9scheduler.run_later, self);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS3472(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const coro = _State_0._1;
          const _it = _M0MPC13set3Set4iterGRPC35async8internal9coroutine9CoroutineE(coro.downstream);
          while (true) {
            const _bind$3 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
            if (_bind$3 === undefined) {
              break;
            } else {
              const _Some = _bind$3;
              const _coro = _Some;
              _M0MPC35async8internal9coroutine9Coroutine4wake(_coro);
              continue;
            }
          }
          return _M0MPC13set3Set6removeGRPC35async8internal9coroutine9CoroutineE(_M0FPC35async8internal9coroutine9scheduler.all_coros, coro);
        }
        case 1: {
          const _$42$try$47$98 = _state$2;
          const coro$2 = _$42$try$47$98._1;
          const _try_err = _$42$try$47$98._0;
          coro$2.state = new _M0DTPC35async8internal9coroutine5State4Fail(_try_err);
          _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
          continue _L;
        }
        case 2: {
          const _State_2 = _state$2;
          const coro$3 = _State_2._1;
          const _bind$3 = coro$3.state;
          if (_bind$3.$tag === 3) {
            coro$3.state = _M0DTPC35async8internal9coroutine5State4Done__;
            _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
            continue _L;
          } else {
            _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
            continue _L;
          }
        }
        default: {
          const _$42$cancellation_handler$47$101 = _state$2;
          const coro$4 = _$42$cancellation_handler$47$101._1;
          const _err = _$42$cancellation_handler$47$101._0;
          if (_err.$tag === 8) {
            coro$4.state = _M0DTPC35async8internal9coroutine5State9Cancelled__;
            _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
            continue _L;
          } else {
            _tmp$2 = new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
            continue _L;
          }
        }
      }
    }
  }
  function _M0FPC35async8internal9coroutine5spawn(f, loc) {
    _M0FPC35async8internal9coroutine9scheduler.coro_id = _M0FPC35async8internal9coroutine9scheduler.coro_id + 1 | 0;
    const _bind$3 = _M0DTPC35async8internal9coroutine5State7Running__;
    const _bind$4 = [];
    const _bind$5 = _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
    const _bind$6 = _M0FPC35async8internal9coroutine9scheduler.coro_id;
    const coro = new _M0TPC35async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
    const run = (_discard_) => {
      let _err;
      _L: {
        _L$2: {
          const _bind$7 = f((_cont_param) => {
            const _bind$8 = _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS3472(new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
            if (_bind$8 === -1) {
              return;
            } else {
              return;
            }
          }, (_cont_param) => {
            const _bind$8 = _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS3472(new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
            if (_bind$8 === -1) {
              return;
            } else {
              return;
            }
          });
          let _bind$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _bind$8 = _ok._0;
          } else {
            const _err$2 = _bind$7;
            _err = _err$2._0;
            break _L$2;
          }
          if (_bind$8 === -1) {
          } else {
            const _Some = _bind$8;
            const _payload = _Some;
            _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS3472(new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
          }
          break _L;
        }
        _M0FPC35async8internal9coroutine5spawnN16_2aasync__driverS3472(new _M0DTPC35async8internal9coroutine66_24moonbitlang_2fcore_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
      }
    };
    coro.state = new _M0DTPC35async8internal9coroutine5State7Suspend(run);
    _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FPC35async8internal9coroutine9scheduler.run_later, coro);
    _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(_M0FPC35async8internal9coroutine9scheduler.all_coros, coro);
    return coro;
  }
  function _M0MPC13ref3Ref3RefGsE(x) {
    return new _M0TPC13ref3RefGsE(x);
  }
  function _M0MPC13ref3Ref3RefGiE(x) {
    return new _M0TPC13ref3RefGiE(x);
  }
  function _M0MPC13ref3Ref3RefGdE(x) {
    return new _M0TPC13ref3RefGdE(x);
  }
  function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
    return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
  }
  function _M0FPC35async8internal11event__loop10reschedule() {
    const _p = _M0FPC35async8internal9coroutine9scheduler.all_coros;
    if (!(_p.size === 0)) {
      _M0FPC35async8internal9coroutine10reschedule();
      if (_M0FPC35async8internal9coroutine29has__immediately__ready__task()) {
        _M0FPC35async8internal11event__loop12set__timeout(0, _M0FPC35async8internal11event__loop10reschedule);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function _M0FPC15async16run__async__mainN16_2aasync__driverS3516(_state) {
    const _$42$try$47$563 = _state;
    const _try_err = _$42$try$47$563._0;
    if (_try_err.$tag === 8) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_try_err);
    } else {
      _M0FPB8eprintlnGsE(_M0FP15Error10to__string(_try_err));
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
    }
  }
  function _M0FPC15async16run__async__main(main) {
    _M0FPC35async8internal9coroutine5spawn((_cont, _err_cont) => {
      let _err;
      _L: {
        const _bind$3 = main(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0FPC15async16run__async__mainN16_2aasync__driverS3516(new _M0DTPC15async48_24moonbitlang_2fcore_2fasync_2erun__async__mainL5StateS107912_2atry_2f563(_cont_param));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
        }
      }
      return _M0FPC15async16run__async__mainN16_2aasync__driverS3516(new _M0DTPC15async48_24moonbitlang_2fcore_2fasync_2erun__async__mainL5StateS107912_2atry_2f563(_err));
    }, "async/integration.mbt:65:11-72:4@moonbitlang/core");
    _M0FPC35async8internal11event__loop10reschedule();
  }
  function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
    const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
    if (_p === undefined) {
      return $panic();
    } else {
      const _p$2 = _p;
      return _p$2;
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
    const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
    return !(_p.len === 0);
  }
  function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
    const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
    const n = _p.len;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < n) {
        const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later);
        if (_bind$3 === undefined) {
          return;
        } else {
          const _Some = _bind$3;
          const _coro = _Some;
          _coro.ready = false;
          const _bind$4 = _coro.state;
          if (_bind$4.$tag === 4) {
            const _Suspend = _bind$4;
            const _cont = _Suspend._0;
            _coro.state = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
            const last_coro = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
            _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = _coro;
            if (_coro.cancelled && !_coro.shielded) {
              _cont(1);
            } else {
              _cont(0);
            }
            _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = last_coro;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self) {
    if (!self.ready) {
      const _bind$3 = self.state;
      if (_bind$3.$tag === 4) {
        self.ready = true;
        _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, self);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel(_cont) {
    const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
    if (_bind$3 === undefined) {
      return $panic();
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      if (_coro.cancelled && !_coro.shielded) {
        return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS3544;
      }
      const _bind$4 = _coro.state;
      if (_bind$4.$tag === 3) {
        _coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(_cont);
      } else {
        $panic();
      }
      return undefined;
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS3550(_state) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    if (_cont_param === 0) {
      return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(undefined);
    } else {
      return new _M0DTPC16result6ResultGOuRPB9CancelledE3Err(_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__);
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont, _err_cont) {
    const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel((_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS3550(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    });
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(-1);
    } else {
      const _Some = _bind$3;
      const _payload = _Some;
      return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS3550(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS3563GuE(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$cancellation_handler$47$167 = _state$2;
          const _err = _$42$cancellation_handler$47$167._0;
          if (_err.$tag === 8) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
          }
        }
        case 1: {
          const _$42$defer_try$47$162 = _state$2;
          const _defer = _$42$defer_try$47$162._1;
          const _err$2 = _$42$defer_try$47$162._0;
          _defer();
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err$2);
          continue _L;
        }
        default: {
          const _State_2 = _state$2;
          const _defer$2 = _State_2._1;
          const _cont_param = _State_2._0;
          _defer$2();
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
        }
      }
    }
  }
  function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE(f, _cont, _err_cont) {
    const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      if (_coro.shielded) {
        let _err;
        _L: {
          const _bind$4 = f(_cont, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS3563GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$6 === -1) {
                return;
              } else {
                const _Some$2 = _bind$6;
                const _payload = _Some$2;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          });
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$5 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some$2 = _bind$5;
            const _payload = _Some$2;
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
          }
        }
        return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS3563GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
      } else {
        _coro.shielded = true;
        const _defer = () => {
          _coro.shielded = false;
        };
        let _err;
        _L: {
          const _bind$4 = f((_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS3563GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$6 === -1) {
                return;
              } else {
                const _Some$2 = _bind$6;
                const _payload = _Some$2;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          }, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS3563GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$3 = _bind$5;
                _err$2 = _err$3._0;
                break _L$2;
              }
              if (_bind$6 === -1) {
                return;
              } else {
                const _Some$2 = _bind$6;
                const _payload = _Some$2;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err$2);
          });
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$5 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some$2 = _bind$5;
            const _payload = _Some$2;
            return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS3563GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
          }
        }
        return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS3563GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
      }
    }
  }
  function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
    const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
    if (!(_p.size === 0)) {
      _M0FP411moonbitlang5async8internal9coroutine10reschedule();
      if (_M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task()) {
        _M0FP411moonbitlang5async8internal11event__loop12set__timeout(0, _M0FP411moonbitlang5async8internal11event__loop10reschedule);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$defer_try$47$94 = _state$2;
          const _defer = _$42$defer_try$47$94._1;
          const _err = _$42$defer_try$47$94._0;
          _defer();
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
        }
        case 1: {
          const _State_1 = _state$2;
          const _defer$2 = _State_1._2;
          const waiter = _State_1._1;
          const _bind$3 = waiter.err;
          let _defer_result;
          if (_bind$3 === undefined) {
            _defer_result = _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(waiter.ret);
          } else {
            const _Some = _bind$3;
            const _err$2 = _Some;
            _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$2);
            continue _L;
          }
          _defer$2();
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_defer_result));
        }
        default: {
          const _$42$defer_try$47$95 = _state$2;
          const _defer$3 = _$42$defer_try$47$95._2;
          const controller = _$42$defer_try$47$95._1;
          const _err$2 = _$42$defer_try$47$95._0;
          _M0MP311moonbitlang5async9js__async15AbortController5abort(controller);
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$3);
          continue _L;
        }
      }
    }
  }
  function _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(promise, abort_controller, _cont, _err_cont) {
    const waiter = new _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP411moonbitlang5async8internal9coroutine18current__coroutine(), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, undefined);
    const resolve = (value) => {
      waiter.ret = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(value);
      const _bind$3 = waiter.coro;
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
        _M0FP411moonbitlang5async8internal11event__loop10reschedule();
        return;
      }
    };
    const reject = (err) => {
      waiter.err = new _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(err);
      const _bind$3 = waiter.coro;
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
        _M0FP411moonbitlang5async8internal11event__loop10reschedule();
        return;
      }
    };
    _M0MP311moonbitlang5async9js__async7JsValue4then(promise, resolve, reject);
    const _defer = () => {
      waiter.coro = undefined;
    };
    if (abort_controller.$tag === 1) {
      const _Some = abort_controller;
      const _controller = _Some._0;
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine7suspend((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            if (_tmp$3.$tag === 1) {
              const _Some$2 = _tmp$3;
              const _payload = _Some$2._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            if (_tmp$3.$tag === 1) {
              const _Some$2 = _tmp$3;
              const _payload = _Some$2._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some$2 = _bind$4;
          const _payload = _Some$2;
          return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
    } else {
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            if (_tmp$3.$tag === 1) {
              const _Some = _tmp$3;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$3 = _tmp$2;
            if (_tmp$3.$tag === 1) {
              const _Some = _tmp$3;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === -1) {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS3605GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
    }
  }
  function _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, logger) {
    const _JsError = self;
    const _value = _JsError._0;
    logger.method_table.method_4(logger.self, { self: _M0MP311moonbitlang5async9js__async7JsValue10to__string(_value), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWEsE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
  }
  function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
  }
  function _M0FP319moonbit_2dcommunity7rabbita2js15require_2einner(path, keys) {
    const _p = _M0FP319moonbit_2dcommunity7rabbita2js12require__ffi(path);
    const _p$2 = keys.len;
    const _p$3 = keys.buf;
    let _tmp$2 = 0;
    let _tmp$3 = _p;
    while (true) {
      const _p$4 = _tmp$2;
      const _p$5 = _tmp$3;
      if (_p$4 < _p$2) {
        const _p$6 = _p$3[_p$4];
        _tmp$2 = _p$4 + 1 | 0;
        _tmp$3 = _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(_p$5, _p$6);
        continue;
      } else {
        return _p$5;
      }
    }
  }
  function _M0FP319moonbit_2dcommunity7rabbita2js7require(path, keys$46$opt) {
    let keys;
    if (keys$46$opt === undefined) {
      keys = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = keys$46$opt;
      keys = _Some;
    }
    return _M0FP319moonbit_2dcommunity7rabbita2js15require_2einner(path, keys);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom4prop(v, key) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(v, key);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom6global(key) {
    return _M0FP36vectie18moonfort_2dbrowser3dom4prop(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, key);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom4call(v, key, args) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(v, key, args);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom6invoke(v, key, args) {
    _M0FP36vectie18moonfort_2dbrowser3dom4call(v, key, args);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(v, key, x) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGWEsE(v, key, x);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom3setGiE(v, key, x) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGiE(v, key, x);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom3setGbE(v, key, x) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGbE(v, key, x);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(v, key, x) {
    _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(v, key, x);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom6absent(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(v) || _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(v);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom4text(v) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(v) ? v : "";
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom3obj() {
    return _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom5value(v) {
    return _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(v, "value"));
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom5child(v, i) {
    return _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moonfort_2dbrowser3dom4prop(v, "children"), i);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom8children(v) {
    const items = _M0FP36vectie18moonfort_2dbrowser3dom4prop(v, "children");
    const _p = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
    if (_p <= 0) {
      return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    } else {
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p);
      let _tmp$2 = 0;
      while (true) {
        const _p$3 = _tmp$2;
        if (_p$3 < _p) {
          const _p$4 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$3);
          _p$2.buf[_p$3] = _p$4;
          _tmp$2 = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p$2;
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom3get(j, key) {
    if (j.$tag === 6) {
      const _Object = j;
      const _o = _Object._0;
      return _M0MPC16option6Option10unwrap__orGRPC16string10StringViewE(_M0MPB3Map3getGsRPC14json4JsonE(_o, key), _M0FPC17prelude4null);
    } else {
      return _M0FPC17prelude4null;
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom3str(j) {
    if (j.$tag === 4) {
      const _String = j;
      return _String._0;
    } else {
      return "";
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom5field(j, key) {
    return _M0FP36vectie18moonfort_2dbrowser3dom3str(_M0FP36vectie18moonfort_2dbrowser3dom3get(j, key));
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom5merge(j, v) {
    const _bind$3 = [];
    const out = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 0), undefined);
    let _bind_buf = [j, v];
    let _bind_len = 2;
    const _bind$4 = _bind_len;
    const _bind$5 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const x = _bind$5[_];
        if (x.$tag === 6) {
          const _Object = x;
          const _o = _Object._0;
          const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_o);
          while (true) {
            const _bind$6 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
            if (_bind$6 === undefined) {
              break;
            } else {
              const _Some = _bind$6;
              const _x = _Some;
              const _k = _x._0;
              const _item = _x._1;
              _M0MPB3Map3setGsRPC14json4JsonE(out, _k, _item);
              continue;
            }
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC14json4Json6Object(out);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom4wait(v, _cont, _err_cont) {
    const p = v;
    return _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(p, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, _cont, _err_cont);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom4json(j) {
    const _tmp$2 = _M0FP36vectie18moonfort_2dbrowser3dom6global("JSON");
    const _p = _M0MPC14json4Json17stringify_2einner(j, false, 0, undefined);
    return _M0FP36vectie18moonfort_2dbrowser3dom4call(_tmp$2, "parse", [_p]);
  }
  function _M0FP36vectie18moonfort_2dbrowser3dom6pretty(j) {
    return _M0FP36vectie18moonfort_2dbrowser3dom4call(_M0FP36vectie18moonfort_2dbrowser3dom6global("JSON"), "stringify", [_M0FP36vectie18moonfort_2dbrowser3dom4json(j), 0, 2]);
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness4argv(i) {
    return _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moonfort_2dbrowser3dom4prop(_M0FP36vectie18moonfort_2dbrowser3dom6global("process"), "argv"), i));
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness4read(path) {
    const _tmp$2 = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:fs", undefined);
    const _p = "utf8";
    return _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4call(_tmp$2, "readFileSync", [path, _p]));
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, id) {
    const v = _M0FP36vectie18moonfort_2dbrowser3dom4prop(b.nodes, id);
    return !_M0FP36vectie18moonfort_2dbrowser3dom6absent(v) ? v : $panic(`No such element ${id}`);
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness5label(v) {
    return _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(v, "textContent"));
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser7content(b, id) {
    return _M0FP36vectie18moonfort_2dbrowser7harness5label(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, id));
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b, id, s) {
    const result = _M0MP36vectie18moonfort_2dbrowser7harness7Browser7content(b, id);
    const _tmp$2 = _M0MPC16string6String8contains(result, new _M0TPC16string10StringView(s, 0, s.length));
    const _bind$3 = `${id} expected ${s} in ${result}`;
    return _M0FPB12assert__true(_tmp$2, new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length), "harness/dom.mbt:70:3-70:79@vectie/moonfort-browser");
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b, id) {
    return _M0FP36vectie18moonfort_2dbrowser3dom4prop(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, id), "disabled");
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser13start_2einner(b, id, event) {
    return _M0FP36vectie18moonfort_2dbrowser3dom4call(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, id), event, []);
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einnerN16_2aasync__driverS3857(_state) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einner(v, event, _cont, _err_cont) {
    const result = _M0FP36vectie18moonfort_2dbrowser3dom4call(v, event, []);
    if (!_M0FP36vectie18moonfort_2dbrowser3dom6absent(result) && !_M0FP36vectie18moonfort_2dbrowser3dom6absent(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "then"))) {
      const _bind$3 = _M0FP36vectie18moonfort_2dbrowser3dom4wait(result, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einnerN16_2aasync__driverS3857(new _M0DTP36vectie18moonfort_2dbrowser7harness55_24vectie_2fmoonfort_2dbrowser_2fharness_2efire_2einnerL5StateS1298State__0(_cont_param));
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            const _err$2 = _bind$4;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$5 === -1) {
            return;
          } else {
            const _Some = _bind$5;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einnerN16_2aasync__driverS3857(new _M0DTP36vectie18moonfort_2dbrowser7harness55_24vectie_2fmoonfort_2dbrowser_2fharness_2efire_2einnerL5StateS1298State__0(_payload));
      } else {
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
      }
    } else {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
    }
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b, id, event, _cont, _err_cont) {
    return _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einner(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, id), event, _cont, _err_cont);
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser8downloadN16_2aasync__driverS3878(_state) {
    let _tmp$2 = _state;
    while (true) {
      const _state$2 = _tmp$2;
      if (_state$2.$tag === 0) {
        const _State_0 = _state$2;
        const _cont_param = _State_0._0;
        return new _M0DTPC16result6ResultGOsRPC15error5ErrorE2Ok(_M0FP36vectie18moonfort_2dbrowser3dom4text(_cont_param));
      } else {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const n = _State_1._3;
        const name = _State_1._2;
        const b = _State_1._1;
        const _bind$3 = _M0FPC15debug10assert__eqGiE(b.downloads.len, n + 1 | 0, _M0MP36vectie18moonfort_2dbrowser7harness7Browser7content(b, "status"), "harness/dom.mbt:112:3-112:66@vectie/moonfort-browser");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = b.downloads;
        if (n < 0 || n >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _bind$4.buf[n];
        const _file = _bind$5._0;
        const _blob = _bind$5._1;
        const _bind$6 = _M0FPC15debug10assert__eqGsE(_file, name, undefined, "harness/dom.mbt:114:3-114:24@vectie/moonfort-browser");
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _p = _M0FP36vectie18moonfort_2dbrowser3dom8children(b.body);
        const _bind$7 = _M0FPB12assert__true(_p.len === 0, undefined, "harness/dom.mbt:115:3-115:43@vectie/moonfort-browser");
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie18moonfort_2dbrowser3dom4wait(_M0FP36vectie18moonfort_2dbrowser3dom4call(_blob, "text", []), (_cont_param) => {
          let _err;
          _L: {
            const _bind$9 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser8downloadN16_2aasync__driverS3878(new _M0DTP36vectie18moonfort_2dbrowser7harness64_40vectie_2fmoonfort_2dbrowser_2fharness_2eBrowser_3a_3adownloadL5StateS1588State__0(_cont_param));
            let _bind$10;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _bind$10 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L;
            }
            if (_bind$10 === undefined) {
              return;
            } else {
              const _Some = _bind$10;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$3;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$3 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser7harness64_40vectie_2fmoonfort_2dbrowser_2fharness_2eBrowser_3a_3adownloadL5StateS1588State__0(_payload);
          continue;
        } else {
          return new _M0DTPC16result6ResultGOsRPC15error5ErrorE2Ok(undefined);
        }
      }
    }
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser8download(b, id, name, _cont, _err_cont) {
    const n = b.downloads.len;
    const _bind$3 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b, id, "onclick", (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser8downloadN16_2aasync__driverS3878(new _M0DTP36vectie18moonfort_2dbrowser7harness64_40vectie_2fmoonfort_2dbrowser_2fharness_2eBrowser_3a_3adownloadL5StateS1588State__1(_cont_param, b, name, n, _cont, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOsRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0MP36vectie18moonfort_2dbrowser7harness7Browser8downloadN16_2aasync__driverS3878(new _M0DTP36vectie18moonfort_2dbrowser7harness64_40vectie_2fmoonfort_2dbrowser_2fharness_2eBrowser_3a_3adownloadL5StateS1588State__1(_payload, b, name, n, _cont, _err_cont));
    }
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser6finish(b) {
    const _bind$3 = _M0FPC15debug10assert__eqGiE(b.downloads.len, b.timers.len, undefined, "harness/dom.mbt:121:3-121:53@vectie/moonfort-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = b.timers;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const cb = _bind$6[_];
        _M0FP36vectie18moonfort_2dbrowser3dom6invoke(cb, "call", []);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FPC15debug10assert__eqGiE(b.revoked.len, b.downloads.len, undefined, "harness/dom.mbt:125:3-125:54@vectie/moonfort-browser");
  }
  function _M0MP36vectie18moonfort_2dbrowser7harness7Browser4load(b, script) {
    const vm = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:vm", undefined);
    const context = _M0FP36vectie18moonfort_2dbrowser3dom4call(vm, "createContext", [b.context]);
    const _p = undefined;
    const _bind$3 = [{ _0: "timeout", _1: new _M0DTPC14json4Json6Number(5000, _p) }];
    const _p$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 1), undefined);
    _M0FP36vectie18moonfort_2dbrowser3dom6invoke(vm, "runInContext", [script, context, _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json6Object(_p$2))]);
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness6create(html) {
    const _bind$3 = [];
    const blobs = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind$3, 0, 0), undefined);
    const downloads = new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0);
    const node = (tag) => {
      const e = _M0FP36vectie18moonfort_2dbrowser3dom3obj();
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(e, "tagName", tag);
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(e, "textContent", "");
      _M0FP36vectie18moonfort_2dbrowser3dom3setGbE(e, "disabled", false);
      const _p = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(e, "files", _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json5Array(_p)));
      const _p$2 = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
      _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(e, "children", _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json5Array(_p$2)));
      _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(e, "attributes", _M0FP36vectie18moonfort_2dbrowser3dom3obj());
      const raw = _M0MPC13ref3Ref3RefGsE("");
      const descriptor = _M0FP36vectie18moonfort_2dbrowser3dom3obj();
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(descriptor, "get", () => {
        if (raw.val === "" && (tag === "select" && _M0FP36vectie18moonfort_2dbrowser3dom8children(e).len > 0)) {
          const _bind$4 = _M0FP36vectie18moonfort_2dbrowser3dom8children(e);
          if (0 >= _bind$4.len) {
            $panic();
          }
          return _M0FP36vectie18moonfort_2dbrowser3dom5value(_bind$4.buf[0]);
        } else {
          return raw.val;
        }
      });
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(descriptor, "set", (s) => {
        raw.val = tag === "input" && _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(e, "type")) === "text" ? _M0MPC16string6String12replace__all(_M0MPC16string6String12replace__all(s, _M0FP36vectie18moonfort_2dbrowser7harness6createN6recordS3926, _M0FP36vectie18moonfort_2dbrowser7harness6createN6recordS3927), _M0FP36vectie18moonfort_2dbrowser7harness6createN6recordS3928, _M0FP36vectie18moonfort_2dbrowser7harness6createN6recordS3929) : s;
      });
      const _tmp$2 = _M0FP36vectie18moonfort_2dbrowser3dom6global("Object");
      const _p$3 = "value";
      _M0FP36vectie18moonfort_2dbrowser3dom6invoke(_tmp$2, "defineProperty", [e, _p$3, descriptor]);
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(e, "setAttribute", (k, v) => {
        _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(_M0FP36vectie18moonfort_2dbrowser3dom4prop(e, "attributes"), k, v);
      });
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(e, "addEventListener", (k, f) => {
        _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(e, `on${k}`, f);
      });
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(e, "append", (child) => {
        _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(child, "parent", e);
        _M0FP36vectie18moonfort_2dbrowser3dom6invoke(_M0FP36vectie18moonfort_2dbrowser3dom4prop(e, "children"), "push", [child]);
      });
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(e, "replaceChildren", () => {
        const _p$4 = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(e, "children", _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json5Array(_p$4)));
        raw.val = "";
      });
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(e, "remove", () => {
        const parent = _M0FP36vectie18moonfort_2dbrowser3dom4prop(e, "parent");
        if (!_M0FP36vectie18moonfort_2dbrowser3dom6absent(parent)) {
          const list = _M0FP36vectie18moonfort_2dbrowser3dom4prop(parent, "children");
          const i = _M0FP36vectie18moonfort_2dbrowser3dom4call(list, "indexOf", [e]);
          if (i >= 0) {
            _M0FP36vectie18moonfort_2dbrowser3dom6invoke(list, "splice", [i, 1]);
          }
          _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(e, "parent", _M0FP36vectie18moonfort_2dbrowser3dom4json(_M0FPC17prelude4null));
          return;
        } else {
          return;
        }
      });
      _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(e, "click", () => {
        if (tag === "a") {
          _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(downloads, { _0: _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(e, "download")), _1: _M0MPB3Map2atGsRP319moonbit_2dcommunity7rabbita2js5ValueE(blobs, _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(e, "href"))) });
          return;
        } else {
          return;
        }
      });
      return e;
    };
    const doc = _M0FP36vectie18moonfort_2dbrowser3dom3obj();
    const body = node("body");
    const context = _M0FP36vectie18moonfort_2dbrowser3dom3obj();
    const nodes = _M0FP36vectie18moonfort_2dbrowser3dom3obj();
    const timers = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    const revoked = new _M0TPB5ArrayGsE([], 0);
    const b = new _M0TP36vectie18moonfort_2dbrowser7harness7Browser(context, nodes, body, downloads, timers, revoked);
    const _tmp$2 = _M0FP36vectie18moonfort_2dbrowser3dom6global("RegExp");
    const _p = "<(\\w+)[^>]*\\bid=\"([^\"]+)\"";
    const _p$2 = "g";
    const re = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$2, [_p, _p$2]);
    while (true) {
      const m = _M0FP36vectie18moonfort_2dbrowser3dom4call(re, "exec", [html]);
      if (_M0FP36vectie18moonfort_2dbrowser3dom6absent(m)) {
        break;
      }
      _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(nodes, _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(m, 2)), node(_M0FP36vectie18moonfort_2dbrowser3dom4text(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(m, 1))));
      continue;
    }
    _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(doc, "body", body);
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(doc, "getElementById", (id) => _M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, id));
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(doc, "createElement", node);
    _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, "document", doc);
    let _bind_buf = ["Blob", "TextDecoder", "TextEncoder", "console", "structuredClone"];
    let _bind_len = 5;
    const _bind$4 = _bind_len;
    const _bind$5 = _bind_buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$4) {
        const k = _bind$5[_];
        _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, k, _M0FP36vectie18moonfort_2dbrowser3dom6global(k));
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const urls = _M0FP36vectie18moonfort_2dbrowser3dom3obj();
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(urls, "createObjectURL", (blob) => {
      const id = `blob:test-${_M0MPC13int3Int18to__string_2einner(blobs.size, 10)}`;
      _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(blobs, id, blob);
      return id;
    });
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(urls, "revokeObjectURL", (id) => {
      _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(revoked, id);
    });
    _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(context, "URL", urls);
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(context, "setTimeout", (cb) => {
      _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(timers, cb);
    });
    return b;
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness8resolved(v) {
    return _M0FP36vectie18moonfort_2dbrowser3dom4call(_M0FP36vectie18moonfort_2dbrowser3dom6global("Promise"), "resolve", [v]);
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness8rejected(s) {
    const err = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moonfort_2dbrowser3dom6global("Error"), [s]);
    return _M0FP36vectie18moonfort_2dbrowser3dom4call(_M0FP36vectie18moonfort_2dbrowser3dom6global("Promise"), "reject", [err]);
  }
  function _M0FP36vectie18moonfort_2dbrowser7harness8deferred() {
    const callback = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie18moonfort_2dbrowser3dom6global("undefined"));
    const _tmp$2 = _M0FP36vectie18moonfort_2dbrowser3dom6global("Promise");
    const _p = (resolve) => {
      callback.val = resolve;
    };
    const promise = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$2, [_p]);
    return { _0: promise, _1: (v) => {
      _M0FP36vectie18moonfort_2dbrowser3dom6invoke(callback.val, "call", [_M0FP36vectie18moonfort_2dbrowser3dom6global("undefined"), v]);
    } };
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test12hash_2einner(s, format) {
    const _tmp$2 = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:crypto", undefined);
    const _p = "sha256";
    const digest = _M0FP36vectie18moonfort_2dbrowser3dom4call(_tmp$2, "createHash", [_p]);
    _M0FP36vectie18moonfort_2dbrowser3dom6invoke(digest, "update", [s]);
    return _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4call(digest, "digest", [format]));
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test8snapshotN5visitS3982(_env, path) {
    const fs = _env._1;
    const result = _env._0;
    const stat = _M0FP36vectie18moonfort_2dbrowser3dom4call(fs, "lstatSync", [path]);
    const mode = _M0FP36vectie18moonfort_2dbrowser3dom4prop(stat, "mode");
    if (_M0FP36vectie18moonfort_2dbrowser3dom4call(stat, "isDirectory", [])) {
      const _bind$3 = [{ _0: "mode", _1: _M0IPC13int3IntPC14json6ToJson8to__json(mode) }];
      const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 1), undefined);
      _M0MPB3Map3setGsRPC14json4JsonE(result, path, new _M0DTPC14json4Json6Object(_p));
      const children = _M0FP36vectie18moonfort_2dbrowser3dom4call(fs, "readdirSync", [path]);
      const n = _M0FP36vectie18moonfort_2dbrowser3dom4prop(children, "length");
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < n) {
          _M0FP36vectie18moonfort_2dbrowser11grant__test8snapshotN5visitS3982(_env, `${path}/${_M0FP36vectie18moonfort_2dbrowser3dom4text(_M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(children, i))}`);
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    } else {
      const _tmp$2 = { _0: "mode", _1: _M0IPC13int3IntPC14json6ToJson8to__json(mode) };
      const _p = _M0FP36vectie18moonfort_2dbrowser11grant__test12hash_2einner(_M0FP36vectie18moonfort_2dbrowser7harness4read(path), "hex");
      const _bind$3 = [_tmp$2, { _0: "hash", _1: new _M0DTPC14json4Json6String(_p) }];
      const _p$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 2), undefined);
      _M0MPB3Map3setGsRPC14json4JsonE(result, path, new _M0DTPC14json4Json6Object(_p$2));
      return;
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test8snapshot(fs, root) {
    const _bind$3 = [];
    const result = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 0), undefined);
    const _env = { _0: result, _1: fs };
    _M0FP36vectie18moonfort_2dbrowser11grant__test8snapshotN5visitS3982(_env, root);
    return new _M0DTPC14json4Json6Object(result);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test5alter(j, changes) {
    const _bind$3 = [{ _0: "grant", _1: _M0FP36vectie18moonfort_2dbrowser3dom5merge(_M0FP36vectie18moonfort_2dbrowser3dom3get(j, "grant"), changes) }];
    const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 1), undefined);
    return _M0FP36vectie18moonfort_2dbrowser3dom5merge(j, new _M0DTPC14json4Json6Object(_p));
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test8argument(b, i) {
    return _M0FP36vectie18moonfort_2dbrowser3dom5child(_M0FP36vectie18moonfort_2dbrowser3dom5child(_M0FP36vectie18moonfort_2dbrowser3dom5child(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, "arguments"), i), 0), 1);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b, _cont, _err_cont) {
    return _M0MP36vectie18moonfort_2dbrowser7harness7Browser8download(b, "download", "moonfort-request.json", _cont, _err_cont);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test5input(b, key) {
    const _bind$3 = _M0FP36vectie18moonfort_2dbrowser3dom8children(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, "fields"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const row = _bind$5[_];
        if (_M0FP36vectie18moonfort_2dbrowser7harness5label(_M0FP36vectie18moonfort_2dbrowser3dom5child(row, 0)) === key) {
          return _M0FP36vectie18moonfort_2dbrowser3dom5child(row, 1);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return $panic(`Missing field ${key}`);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b, key, v, _cont, _err_cont) {
    const box = _M0FP36vectie18moonfort_2dbrowser11grant__test5input(b, key);
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(box, "value", v);
    return _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einner(box, "oninput", _cont, _err_cont);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture() {
    const _p = undefined;
    const _tmp$2 = { _0: "protocol_version", _1: new _M0DTPC14json4Json6Number(3, _p) };
    const _p$2 = undefined;
    const _tmp$3 = { _0: "protocol_version", _1: new _M0DTPC14json4Json6Number(3, _p$2) };
    const _p$3 = "synthetic-request-authoring";
    const _tmp$4 = { _0: "approval_id", _1: new _M0DTPC14json4Json6String(_p$3) };
    const _p$4 = "request-authoring";
    const _tmp$5 = { _0: "request_id", _1: new _M0DTPC14json4Json6String(_p$4) };
    const _p$5 = "demo";
    const _tmp$6 = { _0: "workspace_id", _1: new _M0DTPC14json4Json6String(_p$5) };
    const _p$6 = "LocalOs";
    const _tmp$7 = { _0: "backend", _1: new _M0DTPC14json4Json6String(_p$6) };
    const _p$7 = "AllowDegraded";
    const _tmp$8 = { _0: "enforcement_requirement", _1: new _M0DTPC14json4Json6String(_p$7) };
    const _p$8 = "Deny";
    const _tmp$9 = { _0: "network", _1: new _M0DTPC14json4Json6String(_p$8) };
    const _p$9 = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _tmp$10 = { _0: "allowed_egress", _1: new _M0DTPC14json4Json5Array(_p$9) };
    const _p$10 = "probe";
    const _p$11 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(_p$10)], 1);
    const _tmp$11 = { _0: "allowed_commands", _1: new _M0DTPC14json4Json5Array(_p$11) };
    const _p$12 = undefined;
    const _tmp$12 = { _0: "wall_clock_ms", _1: new _M0DTPC14json4Json6Number(2000, _p$12) };
    const _p$13 = undefined;
    const _tmp$13 = { _0: "cpu_seconds", _1: new _M0DTPC14json4Json6Number(1, _p$13) };
    const _p$14 = undefined;
    const _tmp$14 = { _0: "memory_mib", _1: new _M0DTPC14json4Json6Number(128, _p$14) };
    const _p$15 = undefined;
    const _tmp$15 = { _0: "disk_mib", _1: new _M0DTPC14json4Json6Number(16, _p$15) };
    const _p$16 = undefined;
    const _tmp$16 = { _0: "processes", _1: new _M0DTPC14json4Json6Number(16, _p$16) };
    const _p$17 = undefined;
    const _bind$3 = [_tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, { _0: "output_bytes", _1: new _M0DTPC14json4Json6Number(8192, _p$17) }];
    const _p$18 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 6), undefined);
    const _tmp$17 = { _0: "limits", _1: new _M0DTPC14json4Json6Object(_p$18) };
    const _p$19 = "";
    const _tmp$18 = { _0: "working_directory", _1: new _M0DTPC14json4Json6String(_p$19) };
    const _p$20 = "Exec";
    const _tmp$19 = new _M0DTPC14json4Json6String(_p$20);
    const _p$21 = "probe";
    const _tmp$20 = { _0: "tool", _1: new _M0DTPC14json4Json6String(_p$21) };
    const _p$22 = "two words";
    const _tmp$21 = new _M0DTPC14json4Json6String(_p$22);
    const _p$23 = "";
    const _tmp$22 = new _M0DTPC14json4Json6String(_p$23);
    const _p$24 = "line\nnext";
    const _tmp$23 = new _M0DTPC14json4Json6String(_p$24);
    const _p$25 = "\r\n";
    const _tmp$24 = new _M0DTPC14json4Json6String(_p$25);
    const _p$26 = "\"quoted\"";
    const _tmp$25 = new _M0DTPC14json4Json6String(_p$26);
    const _p$27 = "雪 🚀";
    const _p$28 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, new _M0DTPC14json4Json6String(_p$27)], 6);
    const _bind$4 = [_tmp$20, { _0: "args", _1: new _M0DTPC14json4Json5Array(_p$28) }];
    const _p$29 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 2), undefined);
    const _p$30 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$19, new _M0DTPC14json4Json6Object(_p$29)], 2);
    const _tmp$26 = { _0: "command", _1: new _M0DTPC14json4Json5Array(_p$30) };
    const _p$31 = "local";
    const _tmp$27 = { _0: "backend_config_id", _1: new _M0DTPC14json4Json6String(_p$31) };
    const _p$32 = _M0MPC15int645Int6418to__string_2einner(BigInt.asUintN(64, $i64_trunc_f64(_M0FP36vectie18moonfort_2dbrowser11grant__test3now.val) + 300000n), 10);
    const _bind$5 = [_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$17, _tmp$18, _tmp$26, _tmp$27, { _0: "expires_at_ms", _1: new _M0DTPC14json4Json6String(_p$32) }];
    const _p$33 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 14), undefined);
    const _bind$6 = [_tmp$2, { _0: "grant", _1: new _M0DTPC14json4Json6Object(_p$33) }];
    const _p$34 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$6, 0, 2), undefined);
    return new _M0DTPC14json4Json6Object(_p$34);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test12pick_2einner(b, reader, size, _cont, _err_cont) {
    const file = _M0FP36vectie18moonfort_2dbrowser3dom3obj();
    _M0FP36vectie18moonfort_2dbrowser3dom3setGiE(file, "size", size);
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(file, "text", reader);
    const files = [file];
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b, "template-file"), "files", files);
    return _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b, "template-file", "onchange", _cont, _err_cont);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test4openN16_2aasync__driverS4033(_state) {
    const _State_0 = _state;
    const _err_cont = _State_0._3;
    const _cont = _State_0._2;
    const b = _State_0._1;
    return _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b, "open", "onclick", _cont, _err_cont);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b, j, _cont, _err_cont) {
    const raw = _M0MPC14json4Json17stringify_2einner(j, false, 0, undefined);
    const _bind$3 = _M0FP36vectie18moonfort_2dbrowser11grant__test12pick_2einner(b, () => _M0FP36vectie18moonfort_2dbrowser7harness8resolved(raw), 2, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moonfort_2dbrowser11grant__test4openN16_2aasync__driverS4033(new _M0DTP36vectie18moonfort_2dbrowser11grant__test51_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eopenL5StateS3738State__0(_cont_param, b, _cont, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moonfort_2dbrowser11grant__test4openN16_2aasync__driverS4033(new _M0DTP36vectie18moonfort_2dbrowser11grant__test51_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eopenL5StateS3738State__0(_payload, b, _cont, _err_cont));
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(changes) {
    return _M0FP36vectie18moonfort_2dbrowser11grant__test5alter(_M0FP36vectie18moonfort_2dbrowser11grant__test7fixture(), changes);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test7previewN16_2aasync__driverS4052(_state) {
    const _State_0 = _state;
    const b = _State_0._1;
    return new _M0DTPC16result6ResultGOsRPC15error5ErrorE2Ok(_M0MP36vectie18moonfort_2dbrowser7harness7Browser7content(b, "preview-json"));
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b, _cont, _err_cont) {
    const _bind$3 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b, "preview", "onclick", (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moonfort_2dbrowser11grant__test7previewN16_2aasync__driverS4052(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2epreviewL5StateS3908State__0(_cont_param, b));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOsRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moonfort_2dbrowser11grant__test7previewN16_2aasync__driverS4052(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2epreviewL5StateS3908State__0(_payload, b));
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const output = _State_0._3;
          const check = _State_0._2;
          const root = _State_0._1;
          const _cont_param = _State_0._0;
          const _bind$3 = check(_cont_param);
          let _tmp$3;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$3 = _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_M0FP36vectie18moonfort_2dbrowser3dom3get(_tmp$3, "ready_for_review"), _M0DTPC14json4Json4True__, undefined, "grant_test/native.mbt:159:3-159:63@vectie/moonfort-browser");
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          let _bind_buf = [_M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN5tupleS4067, _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN5tupleS4068];
          let _bind_len = 2;
          const _bind$5 = _bind_len;
          const _bind$6 = _bind_buf;
          let _tmp$4 = 0;
          while (true) {
            const _ = _tmp$4;
            if (_ < _bind$5) {
              const _foreach_element = _bind$6[_];
              const _key = _foreach_element._0;
              const _v = _foreach_element._1;
              const _bind$7 = [{ _0: _key, _1: new _M0DTPC14json4Json6String(_v) }];
              const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$7, 0, 1), undefined);
              const change = new _M0DTPC14json4Json6Object(_p);
              const _bind$8 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(output, 0, output.length), 128, false, false);
              let _tmp$5;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$5 = _ok._0;
              } else {
                return _bind$8;
              }
              const _bind$9 = check(_M0MPC14json4Json17stringify_2einner(_M0FP36vectie18moonfort_2dbrowser11grant__test5alter(_tmp$5, change), false, 0, undefined));
              let response;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                response = _ok._0;
              } else {
                return _bind$9;
              }
              const _bind$10 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5field(_M0FP36vectie18moonfort_2dbrowser3dom3get(response, "correction"), "field"), _key, undefined, "grant_test/native.mbt:163:5-163:64@vectie/moonfort-browser");
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _ok._0;
              } else {
                return _bind$10;
              }
              _tmp$4 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_M0FPB7printlnGsE(`PASS: five native check-only journeys with immutable fixture ${root}`));
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont = _State_1._6;
          const _cont = _State_1._5;
          const output$2 = _State_1._4;
          const check$2 = _State_1._3;
          const root$2 = _State_1._2;
          const b = _State_1._1;
          const _bind$7 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__0(_cont_param$2, root$2, check$2, output$2));
              let _bind$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _bind$9 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$9 === -1) {
                return;
              } else {
                const _Some = _bind$9;
                const _payload = _Some;
                _cont(_payload);
                return;
              }
            }
            _err_cont(_err);
          }, _err_cont);
          let _bind$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _bind$8 = _ok._0;
          } else {
            return _bind$7;
          }
          if (_bind$8 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$8;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__0(_payload, root$2, check$2, output$2);
            continue _L;
          }
        }
        case 2: {
          const _State_2 = _state$2;
          const _err_cont$2 = _State_2._6;
          const _cont$2 = _State_2._5;
          const output$3 = _State_2._4;
          const check$3 = _State_2._3;
          const root$3 = _State_2._2;
          const b$2 = _State_2._1;
          const _bind$9 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$2, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__1(_cont_param$2, b$2, root$3, check$3, output$3, _cont$2, _err_cont$2));
              let _bind$11;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _bind$11 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$11 === -1) {
                return;
              } else {
                const _Some = _bind$11;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            return _bind$9;
          }
          if (_bind$10 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$10;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__1(_payload, b$2, root$3, check$3, output$3, _cont$2, _err_cont$2);
            continue _L;
          }
        }
        case 3: {
          const _State_3 = _state$2;
          const _err_cont$3 = _State_3._6;
          const _cont$3 = _State_3._5;
          const output$4 = _State_3._4;
          const check$4 = _State_3._3;
          const root$4 = _State_3._2;
          const b$3 = _State_3._1;
          const _cont_param$2 = _State_3._0;
          const _bind$11 = check$4(_cont_param$2);
          let bad;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            bad = _ok._0;
          } else {
            return _bind$11;
          }
          const _bind$12 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_M0FP36vectie18moonfort_2dbrowser3dom3get(bad, "ready_for_review"), _M0DTPC14json4Json5False__, undefined, "grant_test/native.mbt:155:3-155:49@vectie/moonfort-browser");
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
          const _bind$13 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5field(_M0FP36vectie18moonfort_2dbrowser3dom3get(bad, "correction"), "field"), "limits.memory_mib", undefined, "grant_test/native.mbt:156:3-156:73@vectie/moonfort-browser");
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _ok._0;
          } else {
            return _bind$13;
          }
          const _bind$14 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$3, "limits.memory_mib", "128", (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$15 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__2(_cont_param$3, b$3, root$4, check$4, output$4, _cont$3, _err_cont$3));
              let _bind$16;
              if (_bind$15.$tag === 1) {
                const _ok = _bind$15;
                _bind$16 = _ok._0;
              } else {
                const _err$2 = _bind$15;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$16 === -1) {
                return;
              } else {
                const _Some = _bind$16;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _bind$15;
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _bind$15 = _ok._0;
          } else {
            return _bind$14;
          }
          if (_bind$15 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$15;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__2(_payload, b$3, root$4, check$4, output$4, _cont$3, _err_cont$3);
            continue _L;
          }
        }
        case 4: {
          const _State_4 = _state$2;
          const _err_cont$4 = _State_4._6;
          const _cont$4 = _State_4._5;
          const output$5 = _State_4._4;
          const check$5 = _State_4._3;
          const root$5 = _State_4._2;
          const b$4 = _State_4._1;
          const _bind$16 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$4, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$17 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__3(_cont_param$3, b$4, root$5, check$5, output$5, _cont$4, _err_cont$4));
              let _bind$18;
              if (_bind$17.$tag === 1) {
                const _ok = _bind$17;
                _bind$18 = _ok._0;
              } else {
                const _err$2 = _bind$17;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$18 === -1) {
                return;
              } else {
                const _Some = _bind$18;
                const _payload = _Some;
                _cont$4(_payload);
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _bind$17;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _bind$17 = _ok._0;
          } else {
            return _bind$16;
          }
          if (_bind$17 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$17;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__3(_payload, b$4, root$5, check$5, output$5, _cont$4, _err_cont$4);
            continue _L;
          }
        }
        case 5: {
          const _State_5 = _state$2;
          const _err_cont$5 = _State_5._6;
          const _cont$5 = _State_5._5;
          const output$6 = _State_5._4;
          const check$6 = _State_5._3;
          const root$6 = _State_5._2;
          const b$5 = _State_5._1;
          const _bind$18 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$5, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$19 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__4(_cont_param$3, b$5, root$6, check$6, output$6, _cont$5, _err_cont$5));
              let _bind$20;
              if (_bind$19.$tag === 1) {
                const _ok = _bind$19;
                _bind$20 = _ok._0;
              } else {
                const _err$2 = _bind$19;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$20 === -1) {
                return;
              } else {
                const _Some = _bind$20;
                const _payload = _Some;
                _cont$5(_payload);
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _bind$19;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            _bind$19 = _ok._0;
          } else {
            return _bind$18;
          }
          if (_bind$19 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$19;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__4(_payload, b$5, root$6, check$6, output$6, _cont$5, _err_cont$5);
            continue _L;
          }
        }
        case 6: {
          const _State_6 = _state$2;
          const _err_cont$6 = _State_6._7;
          const _cont$6 = _State_6._6;
          const j = _State_6._5;
          const output$7 = _State_6._4;
          const check$7 = _State_6._3;
          const root$7 = _State_6._2;
          const b$6 = _State_6._1;
          const _cont_param$3 = _State_6._0;
          const _bind$20 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$3, 0, _cont_param$3.length), 128, false, false);
          let _tmp$5;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _tmp$5 = _ok._0;
          } else {
            return _bind$20;
          }
          const _bind$21 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$5, j, undefined, "grant_test/native.mbt:146:3-146:31@vectie/moonfort-browser");
          if (_bind$21.$tag === 1) {
            const _ok = _bind$21;
            _ok._0;
          } else {
            return _bind$21;
          }
          const _bind$22 = check$7(_M0MPC14json4Json17stringify_2einner(j, false, 0, undefined));
          let original;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            original = _ok._0;
          } else {
            return _bind$22;
          }
          const _bind$23 = check$7(_cont_param$3);
          let authored;
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            authored = _ok._0;
          } else {
            return _bind$23;
          }
          const _bind$24 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_M0FP36vectie18moonfort_2dbrowser3dom3get(original, "ready_for_review"), _M0DTPC14json4Json4True__, undefined, "grant_test/native.mbt:149:3-149:53@vectie/moonfort-browser");
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _ok._0;
          } else {
            return _bind$24;
          }
          const _bind$25 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_M0FP36vectie18moonfort_2dbrowser3dom3get(authored, "candidate"), _M0FP36vectie18moonfort_2dbrowser3dom3get(j, "grant"), undefined, "grant_test/native.mbt:150:3-150:57@vectie/moonfort-browser");
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _ok._0;
          } else {
            return _bind$25;
          }
          const _bind$26 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_M0FP36vectie18moonfort_2dbrowser3dom3get(authored, "review_digest"), _M0FP36vectie18moonfort_2dbrowser3dom3get(original, "review_digest"), undefined, "grant_test/native.mbt:151:3-151:76@vectie/moonfort-browser");
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _ok._0;
          } else {
            return _bind$26;
          }
          const _bind$27 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$6, "limits.memory_mib", "1000", (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$28 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__5(_cont_param$4, b$6, root$7, check$7, output$7, _cont$6, _err_cont$6));
              let _bind$29;
              if (_bind$28.$tag === 1) {
                const _ok = _bind$28;
                _bind$29 = _ok._0;
              } else {
                const _err$2 = _bind$28;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$29 === -1) {
                return;
              } else {
                const _Some = _bind$29;
                const _payload = _Some;
                _cont$6(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _bind$28;
          if (_bind$27.$tag === 1) {
            const _ok = _bind$27;
            _bind$28 = _ok._0;
          } else {
            return _bind$27;
          }
          if (_bind$28 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$28;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__5(_payload, b$6, root$7, check$7, output$7, _cont$6, _err_cont$6);
            continue _L;
          }
        }
        case 7: {
          const _State_7 = _state$2;
          const _err_cont$7 = _State_7._7;
          const _cont$7 = _State_7._6;
          const j$2 = _State_7._5;
          const output$8 = _State_7._4;
          const check$8 = _State_7._3;
          const root$8 = _State_7._2;
          const b$7 = _State_7._1;
          const _bind$29 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$7, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$30 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__6(_cont_param$4, b$7, root$8, check$8, output$8, j$2, _cont$7, _err_cont$7));
              let _bind$31;
              if (_bind$30.$tag === 1) {
                const _ok = _bind$30;
                _bind$31 = _ok._0;
              } else {
                const _err$2 = _bind$30;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$31 === -1) {
                return;
              } else {
                const _Some = _bind$31;
                const _payload = _Some;
                _cont$7(_payload);
                return;
              }
            }
            _err_cont$7(_err);
          }, _err_cont$7);
          let _bind$30;
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _bind$30 = _ok._0;
          } else {
            return _bind$29;
          }
          if (_bind$30 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$30;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__6(_payload, b$7, root$8, check$8, output$8, j$2, _cont$7, _err_cont$7);
            continue _L;
          }
        }
        case 8: {
          const _State_8 = _state$2;
          const _err_cont$8 = _State_8._7;
          const _cont$8 = _State_8._6;
          const j$3 = _State_8._5;
          const output$9 = _State_8._4;
          const check$9 = _State_8._3;
          const root$9 = _State_8._2;
          const b$8 = _State_8._1;
          const _bind$31 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$8, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$32 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__7(_cont_param$4, b$8, root$9, check$9, output$9, j$3, _cont$8, _err_cont$8));
              let _bind$33;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _bind$33 = _ok._0;
              } else {
                const _err$2 = _bind$32;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$33 === -1) {
                return;
              } else {
                const _Some = _bind$33;
                const _payload = _Some;
                _cont$8(_payload);
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _bind$32;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _bind$32 = _ok._0;
          } else {
            return _bind$31;
          }
          if (_bind$32 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$32;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__7(_payload, b$8, root$9, check$9, output$9, j$3, _cont$8, _err_cont$8);
            continue _L;
          }
        }
        case 9: {
          const _State_9 = _state$2;
          const _err_cont$9 = _State_9._5;
          const _cont$9 = _State_9._4;
          const check$10 = _State_9._3;
          const root$10 = _State_9._2;
          const b$9 = _State_9._1;
          const _cont_param$4 = _State_9._0;
          const _bind$33 = check$10(_cont_param$4);
          let review;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            review = _ok._0;
          } else {
            return _bind$33;
          }
          const _bind$34 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_M0FP36vectie18moonfort_2dbrowser3dom3get(review, "ready_for_review"), _M0DTPC14json4Json4True__, undefined, "grant_test/native.mbt:134:3-134:51@vectie/moonfort-browser");
          if (_bind$34.$tag === 1) {
            const _ok = _bind$34;
            _ok._0;
          } else {
            return _bind$34;
          }
          const _tmp$6 = _M0FP36vectie18moonfort_2dbrowser3dom3get(review, "candidate");
          const _bind$35 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$4, 0, _cont_param$4.length), 128, false, false);
          let _tmp$7;
          if (_bind$35.$tag === 1) {
            const _ok = _bind$35;
            _tmp$7 = _ok._0;
          } else {
            return _bind$35;
          }
          const _bind$36 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$6, _M0FP36vectie18moonfort_2dbrowser3dom3get(_tmp$7, "grant"), undefined, "grant_test/native.mbt:135:3-135:73@vectie/moonfort-browser");
          if (_bind$36.$tag === 1) {
            const _ok = _bind$36;
            _ok._0;
          } else {
            return _bind$36;
          }
          const digest = _M0FP36vectie18moonfort_2dbrowser3dom5field(review, "review_digest");
          let _tmp$8;
          if (digest.length === 64) {
            const _p = _M0MPC16string6String4iter(digest);
            let _tmp$9;
            while (true) {
              const _p$2 = _M0MPB4Iter4nextGcE(_p);
              if (_p$2 === -1) {
                _tmp$9 = true;
                break;
              } else {
                const _p$3 = _p$2;
                const _p$4 = _p$3;
                if (_p$4 >= 48 && _p$4 <= 57 ? true : _p$4 >= 97 && _p$4 <= 102) {
                } else {
                  _tmp$9 = false;
                  break;
                }
                continue;
              }
            }
            _tmp$8 = _tmp$9;
          } else {
            _tmp$8 = false;
          }
          const _bind$37 = _M0FPB12assert__true(_tmp$8, undefined, "grant_test/native.mbt:137:3-140:4@vectie/moonfort-browser");
          if (_bind$37.$tag === 1) {
            const _ok = _bind$37;
            _ok._0;
          } else {
            return _bind$37;
          }
          const _bind$38 = check$10(_cont_param$4);
          let _tmp$9;
          if (_bind$38.$tag === 1) {
            const _ok = _bind$38;
            _tmp$9 = _ok._0;
          } else {
            return _bind$38;
          }
          const _bind$39 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5field(_tmp$9, "review_digest"), digest, undefined, "grant_test/native.mbt:141:3-141:59@vectie/moonfort-browser");
          if (_bind$39.$tag === 1) {
            const _ok = _bind$39;
            _ok._0;
          } else {
            return _bind$39;
          }
          const _p = "src\r\nreview";
          const _bind$40 = [{ _0: "working_directory", _1: new _M0DTPC14json4Json6String(_p) }];
          const _p$2 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$40, 0, 1), undefined);
          const j$4 = _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(new _M0DTPC14json4Json6Object(_p$2));
          const _bind$41 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$9, j$4, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$42 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__8(_cont_param$5, b$9, root$10, check$10, _cont_param$4, j$4, _cont$9, _err_cont$9));
              let _bind$43;
              if (_bind$42.$tag === 1) {
                const _ok = _bind$42;
                _bind$43 = _ok._0;
              } else {
                const _err$2 = _bind$42;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$43 === -1) {
                return;
              } else {
                const _Some = _bind$43;
                const _payload = _Some;
                _cont$9(_payload);
                return;
              }
            }
            _err_cont$9(_err);
          }, _err_cont$9);
          let _bind$42;
          if (_bind$41.$tag === 1) {
            const _ok = _bind$41;
            _bind$42 = _ok._0;
          } else {
            return _bind$41;
          }
          if (_bind$42 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$42;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__8(_payload, b$9, root$10, check$10, _cont_param$4, j$4, _cont$9, _err_cont$9);
            continue _L;
          }
        }
        case 10: {
          const _State_10 = _state$2;
          const _err_cont$10 = _State_10._5;
          const _cont$10 = _State_10._4;
          const check$11 = _State_10._3;
          const root$11 = _State_10._2;
          const b$10 = _State_10._1;
          const _bind$43 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$10, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$44 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__9(_cont_param$5, b$10, root$11, check$11, _cont$10, _err_cont$10));
              let _bind$45;
              if (_bind$44.$tag === 1) {
                const _ok = _bind$44;
                _bind$45 = _ok._0;
              } else {
                const _err$2 = _bind$44;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$45 === -1) {
                return;
              } else {
                const _Some = _bind$45;
                const _payload = _Some;
                _cont$10(_payload);
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _bind$44;
          if (_bind$43.$tag === 1) {
            const _ok = _bind$43;
            _bind$44 = _ok._0;
          } else {
            return _bind$43;
          }
          if (_bind$44 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$44;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4058State__9(_payload, b$10, root$11, check$11, _cont$10, _err_cont$10);
            continue _L;
          }
        }
        case 11: {
          const _State_11 = _state$2;
          const _err_cont$11 = _State_11._5;
          const _cont$11 = _State_11._4;
          const check$12 = _State_11._3;
          const root$12 = _State_11._2;
          const b$11 = _State_11._1;
          const _bind$45 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$11, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$46 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__10(_cont_param$5, b$11, root$12, check$12, _cont$11, _err_cont$11));
              let _bind$47;
              if (_bind$46.$tag === 1) {
                const _ok = _bind$46;
                _bind$47 = _ok._0;
              } else {
                const _err$2 = _bind$46;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$47 === -1) {
                return;
              } else {
                const _Some = _bind$47;
                const _payload = _Some;
                _cont$11(_payload);
                return;
              }
            }
            _err_cont$11(_err);
          }, _err_cont$11);
          let _bind$46;
          if (_bind$45.$tag === 1) {
            const _ok = _bind$45;
            _bind$46 = _ok._0;
          } else {
            return _bind$45;
          }
          if (_bind$46 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$46;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__10(_payload, b$11, root$12, check$12, _cont$11, _err_cont$11);
            continue _L;
          }
        }
        case 12: {
          const _State_12 = _state$2;
          const _err_cont$12 = _State_12._5;
          const _cont$12 = _State_12._4;
          const check$13 = _State_12._3;
          const root$13 = _State_12._2;
          const b$12 = _State_12._1;
          _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(_M0FP36vectie18moonfort_2dbrowser11grant__test8argument(b$12, 0), "value", "\"one argument with spaces\"");
          const _bind$47 = _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einner(_M0FP36vectie18moonfort_2dbrowser11grant__test8argument(b$12, 0), "oninput", (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$48 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__11(_cont_param$5, b$12, root$13, check$13, _cont$12, _err_cont$12));
              let _bind$49;
              if (_bind$48.$tag === 1) {
                const _ok = _bind$48;
                _bind$49 = _ok._0;
              } else {
                const _err$2 = _bind$48;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$49 === -1) {
                return;
              } else {
                const _Some = _bind$49;
                const _payload = _Some;
                _cont$12(_payload);
                return;
              }
            }
            _err_cont$12(_err);
          }, _err_cont$12);
          let _bind$48;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _bind$48 = _ok._0;
          } else {
            return _bind$47;
          }
          if (_bind$48 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$48;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__11(_payload, b$12, root$13, check$13, _cont$12, _err_cont$12);
            continue _L;
          }
        }
        case 13: {
          const _State_13 = _state$2;
          const _err_cont$13 = _State_13._5;
          const _cont$13 = _State_13._4;
          const check$14 = _State_13._3;
          const root$14 = _State_13._2;
          const b$13 = _State_13._1;
          const _bind$49 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$13, "working_directory", "\"src\"", (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$50 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__12(_cont_param$5, b$13, root$14, check$14, _cont$13, _err_cont$13));
              let _bind$51;
              if (_bind$50.$tag === 1) {
                const _ok = _bind$50;
                _bind$51 = _ok._0;
              } else {
                const _err$2 = _bind$50;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$51 === -1) {
                return;
              } else {
                const _Some = _bind$51;
                const _payload = _Some;
                _cont$13(_payload);
                return;
              }
            }
            _err_cont$13(_err);
          }, _err_cont$13);
          let _bind$50;
          if (_bind$49.$tag === 1) {
            const _ok = _bind$49;
            _bind$50 = _ok._0;
          } else {
            return _bind$49;
          }
          if (_bind$50 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$50;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__12(_payload, b$13, root$14, check$14, _cont$13, _err_cont$13);
            continue _L;
          }
        }
        default: {
          const _State_14 = _state$2;
          const _err_cont$14 = _State_14._5;
          const _cont$14 = _State_14._4;
          const check$15 = _State_14._3;
          const root$15 = _State_14._2;
          const b$14 = _State_14._1;
          const _bind$51 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$14, "request_id", "edited-native-request", (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$52 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__13(_cont_param$5, b$14, root$15, check$15, _cont$14, _err_cont$14));
              let _bind$53;
              if (_bind$52.$tag === 1) {
                const _ok = _bind$52;
                _bind$53 = _ok._0;
              } else {
                const _err$2 = _bind$52;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$53 === -1) {
                return;
              } else {
                const _Some = _bind$53;
                const _payload = _Some;
                _cont$14(_payload);
                return;
              }
            }
            _err_cont$14(_err);
          }, _err_cont$14);
          let _bind$52;
          if (_bind$51.$tag === 1) {
            const _ok = _bind$51;
            _bind$52 = _ok._0;
          } else {
            return _bind$51;
          }
          if (_bind$52 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$52;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__13(_payload, b$14, root$15, check$15, _cont$14, _err_cont$14);
            continue _L;
          }
        }
      }
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checks(b, binary, _cont, _err_cont) {
    const fs = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:fs", undefined);
    const os = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:os", undefined);
    const _p = `${_M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4call(os, "tmpdir", []))}/grant-authoring-`;
    const root = _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4call(fs, "mkdtempSync", [_p]));
    let _bind_buf = ["approval", "approval/pending", "approval/consumed", "scratch", "retention", "retention/output-artifacts", "retention/live-output", "workspace"];
    let _bind_len = 8;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const name = _bind$4[_];
        const _p$2 = `${root}/${name}`;
        const _p$3 = undefined;
        const _bind$5 = [{ _0: "mode", _1: new _M0DTPC14json4Json6Number(448, _p$3) }];
        const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 1), undefined);
        _M0FP36vectie18moonfort_2dbrowser3dom6invoke(fs, "mkdirSync", [_p$2, _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json6Object(_p$4))]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const sentinel = `${root}/PROCESS_STARTED`;
    const probe = `${root}/synthetic-probe`;
    const _p$2 = `#!/bin/sh\nprintf unexpected > \"${sentinel}\"\nexit 99\n`;
    const _p$3 = undefined;
    const _bind$5 = [{ _0: "mode", _1: new _M0DTPC14json4Json6Number(448, _p$3) }];
    const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 1), undefined);
    _M0FP36vectie18moonfort_2dbrowser3dom6invoke(fs, "writeFileSync", [probe, _p$2, _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json6Object(_p$4))]);
    const workspace = `${root}/workspace`;
    const _p$5 = `${root}/approval`;
    const _tmp$3 = { _0: "approval_root", _1: new _M0DTPC14json4Json6String(_p$5) };
    const _p$6 = `${root}/scratch`;
    const _tmp$4 = { _0: "scratch_root", _1: new _M0DTPC14json4Json6String(_p$6) };
    const _p$7 = `${root}/retention`;
    const _tmp$5 = { _0: "retention_root", _1: new _M0DTPC14json4Json6String(_p$7) };
    const _p$8 = "synthetic-only";
    const _tmp$6 = { _0: "artifact_key_id", _1: new _M0DTPC14json4Json6String(_p$8) };
    const _p$9 = "synthetic-fixture-not-real-secret-0123456789";
    const _tmp$7 = { _0: "artifact_signing_key", _1: new _M0DTPC14json4Json6String(_p$9) };
    const _tmp$8 = { _0: "root", _1: new _M0DTPC14json4Json6String(workspace) };
    const _p$10 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(workspace)], 1);
    const _tmp$9 = { _0: "read_only_roots", _1: new _M0DTPC14json4Json5Array(_p$10) };
    const _p$11 = "LocalOs";
    const _p$12 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(_p$11)], 1);
    const _tmp$10 = { _0: "allowed_backends", _1: new _M0DTPC14json4Json5Array(_p$12) };
    const _p$13 = "Deny";
    const _p$14 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(_p$13)], 1);
    const _tmp$11 = { _0: "allowed_networks", _1: new _M0DTPC14json4Json5Array(_p$14) };
    const _p$15 = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
    const _tmp$12 = { _0: "allowed_egress", _1: new _M0DTPC14json4Json5Array(_p$15) };
    const _p$16 = "probe";
    const _p$17 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(_p$16)], 1);
    const _bind$6 = [_tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, { _0: "allowed_commands", _1: new _M0DTPC14json4Json5Array(_p$17) }, { _0: "allow_degraded", _1: _M0DTPC14json4Json4True__ }];
    const _p$18 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$6, 0, 7), undefined);
    const _bind$7 = [{ _0: "demo", _1: new _M0DTPC14json4Json6Object(_p$18) }];
    const _p$19 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$7, 0, 1), undefined);
    const _tmp$13 = { _0: "workspaces", _1: new _M0DTPC14json4Json6Object(_p$19) };
    const _bind$8 = [{ _0: "probe", _1: new _M0DTPC14json4Json6String(probe) }];
    const _p$20 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$8, 0, 1), undefined);
    const _tmp$14 = { _0: "local_tools", _1: new _M0DTPC14json4Json6Object(_p$20) };
    const _bind$9 = [];
    const _p$21 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$9, 0, 0), undefined);
    const _tmp$15 = { _0: "aen_backends", _1: new _M0DTPC14json4Json6Object(_p$21) };
    const _p$22 = undefined;
    const _tmp$16 = { _0: "max_protocol_bytes", _1: new _M0DTPC14json4Json6Number(65536, _p$22) };
    const _p$23 = undefined;
    const _tmp$17 = { _0: "max_wall_clock_ms", _1: new _M0DTPC14json4Json6Number(5000, _p$23) };
    const _p$24 = undefined;
    const _tmp$18 = { _0: "max_cpu_seconds", _1: new _M0DTPC14json4Json6Number(2, _p$24) };
    const _p$25 = undefined;
    const _tmp$19 = { _0: "max_memory_mib", _1: new _M0DTPC14json4Json6Number(256, _p$25) };
    const _p$26 = undefined;
    const _tmp$20 = { _0: "max_disk_mib", _1: new _M0DTPC14json4Json6Number(32, _p$26) };
    const _p$27 = undefined;
    const _tmp$21 = { _0: "max_processes", _1: new _M0DTPC14json4Json6Number(32, _p$27) };
    const _p$28 = undefined;
    const _tmp$22 = { _0: "max_output_bytes", _1: new _M0DTPC14json4Json6Number(65536, _p$28) };
    const _p$29 = undefined;
    const _tmp$23 = { _0: "max_model_output_bytes", _1: new _M0DTPC14json4Json6Number(32768, _p$29) };
    const _p$30 = undefined;
    const _tmp$24 = { _0: "max_command_args", _1: new _M0DTPC14json4Json6Number(16, _p$30) };
    const _p$31 = undefined;
    const _tmp$25 = { _0: "max_argument_bytes", _1: new _M0DTPC14json4Json6Number(4096, _p$31) };
    const _p$32 = undefined;
    const _tmp$26 = { _0: "max_changed_paths", _1: new _M0DTPC14json4Json6Number(32, _p$32) };
    const _p$33 = "60000";
    const _bind$10 = [_tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, { _0: "retention_ms", _1: new _M0DTPC14json4Json6String(_p$33) }];
    const _p$34 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$10, 0, 12), undefined);
    const _bind$11 = [_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$13, _tmp$14, _tmp$15, { _0: "limits", _1: new _M0DTPC14json4Json6Object(_p$34) }];
    const _p$35 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$11, 0, 9), undefined);
    const config = new _M0DTPC14json4Json6Object(_p$35);
    const path = `${root}/config.json`;
    const _p$36 = _M0MPC14json4Json17stringify_2einner(config, false, 0, undefined);
    const _p$37 = undefined;
    const _bind$12 = [{ _0: "mode", _1: new _M0DTPC14json4Json6Number(384, _p$37) }];
    const _p$38 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$12, 0, 1), undefined);
    _M0FP36vectie18moonfort_2dbrowser3dom6invoke(fs, "writeFileSync", [path, _p$36, _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json6Object(_p$38))]);
    const before = _M0FP36vectie18moonfort_2dbrowser11grant__test8snapshot(fs, root);
    const check = (raw) => {
      const _p$39 = "/usr/bin:/bin";
      const _bind$13 = [{ _0: "PATH", _1: new _M0DTPC14json4Json6String(_p$39) }, { _0: "TMPDIR", _1: new _M0DTPC14json4Json6String(root) }, { _0: "MOONFORT_EXECUTOR_CONFIG", _1: new _M0DTPC14json4Json6String(path) }];
      const _p$40 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$13, 0, 3), undefined);
      const env = _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json6Object(_p$40));
      let _bind_buf$2 = ["HOME", "XDG_CONFIG_HOME", "XDG_CACHE_HOME", "XDG_DATA_HOME", "XDG_STATE_HOME", "XDG_RUNTIME_DIR"];
      let _bind_len$2 = 6;
      const _bind$14 = _bind_len$2;
      const _bind$15 = _bind_buf$2;
      let _tmp$27 = 0;
      while (true) {
        const _ = _tmp$27;
        if (_ < _bind$14) {
          const k = _bind$15[_];
          _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(env, k, _M0FP36vectie18moonfort_2dbrowser3dom4prop(_M0FP36vectie18moonfort_2dbrowser3dom4prop(_M0FP36vectie18moonfort_2dbrowser3dom6global("process"), "env"), k));
          _tmp$27 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$28 = { _0: "input", _1: new _M0DTPC14json4Json6String(raw) };
      const _p$41 = "utf8";
      const _tmp$29 = { _0: "encoding", _1: new _M0DTPC14json4Json6String(_p$41) };
      const _p$42 = undefined;
      const _tmp$30 = { _0: "timeout", _1: new _M0DTPC14json4Json6Number(10000, _p$42) };
      const _p$43 = undefined;
      const _bind$16 = [_tmp$28, _tmp$29, _tmp$30, { _0: "maxBuffer", _1: new _M0DTPC14json4Json6Number(131072, _p$43) }];
      const _p$44 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$16, 0, 4), undefined);
      const options = _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json6Object(_p$44));
      _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(options, "env", env);
      const _tmp$31 = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:child_process", undefined);
      const _p$45 = "--check";
      const _p$46 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(_p$45)], 1);
      const result = _M0FP36vectie18moonfort_2dbrowser3dom4call(_tmp$31, "spawnSync", [binary, _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json5Array(_p$46)), options]);
      const _bind$17 = _M0FPB12assert__true(_M0FP36vectie18moonfort_2dbrowser3dom6absent(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "error")), undefined, "grant_test/native.mbt:115:5-115:47@vectie/moonfort-browser");
      if (_bind$17.$tag === 1) {
        const _ok = _bind$17;
        _ok._0;
      } else {
        return _bind$17;
      }
      const _bind$18 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "status"), 0, _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "stderr")), "grant_test/native.mbt:116:5-120:6@vectie/moonfort-browser");
      if (_bind$18.$tag === 1) {
        const _ok = _bind$18;
        _ok._0;
      } else {
        return _bind$18;
      }
      const _bind$19 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "stderr")), "", undefined, "grant_test/native.mbt:121:5-121:48@vectie/moonfort-browser");
      if (_bind$19.$tag === 1) {
        const _ok = _bind$19;
        _ok._0;
      } else {
        return _bind$19;
      }
      const _bind$20 = _M0FPB13assert__false(_M0FP36vectie18moonfort_2dbrowser3dom4call(fs, "existsSync", [sentinel]), undefined, "grant_test/native.mbt:122:5-122:65@vectie/moonfort-browser");
      if (_bind$20.$tag === 1) {
        const _ok = _bind$20;
        _ok._0;
      } else {
        return _bind$20;
      }
      const _bind$21 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_M0FP36vectie18moonfort_2dbrowser11grant__test8snapshot(fs, root), before, undefined, "grant_test/native.mbt:123:5-123:42@vectie/moonfort-browser");
      if (_bind$21.$tag === 1) {
        const _ok = _bind$21;
        _ok._0;
      } else {
        return _bind$21;
      }
      const _bind$22 = _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "stdout"));
      return _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_bind$22, 0, _bind$22.length), 128, false, false);
    };
    const _bind$13 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b, _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture(), (_cont_param) => {
      let _err;
      _L: {
        const _bind$14 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__14(_cont_param, b, root, check, _cont, _err_cont));
        let _bind$15;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _bind$15 = _ok._0;
        } else {
          const _err$2 = _bind$14;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$15 === -1) {
          return;
        } else {
          const _Some = _bind$15;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$14;
    if (_bind$13.$tag === 1) {
      const _ok = _bind$13;
      _bind$14 = _ok._0;
    } else {
      return _bind$13;
    }
    if (_bind$14 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$14;
      const _payload = _Some;
      return _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checksN16_2aasync__driverS4066(new _M0DTP36vectie18moonfort_2dbrowser11grant__test61_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2enative__checksL5StateS4059State__14(_payload, b, root, check, _cont, _err_cont));
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test13args__fixture(args) {
    const _p = "Exec";
    const _tmp$2 = new _M0DTPC14json4Json6String(_p);
    const _p$2 = "probe";
    const _bind$3 = [{ _0: "tool", _1: new _M0DTPC14json4Json6String(_p$2) }, { _0: "args", _1: _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(args) }];
    const _p$3 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 2), undefined);
    const _p$4 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$2, new _M0DTPC14json4Json6Object(_p$3)], 2);
    const _bind$4 = [{ _0: "command", _1: new _M0DTPC14json4Json5Array(_p$4) }];
    const _p$5 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 1), undefined);
    return _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(new _M0DTPC14json4Json6Object(_p$5));
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test4pageN6regionS4347(html, tag) {
    const _bind$3 = `<${tag}>`;
    const chunks = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string6String5split(html, new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length)));
    if (1 >= chunks.len) {
      $panic();
    }
    const _tmp$2 = chunks.buf[1];
    const _bind$4 = `</${tag}>`;
    const _bind$5 = _M0MPB4Iter9to__arrayGRPC16string10StringViewE(_M0MPC16string10StringView5split(_tmp$2, new _M0TPC16string10StringView(_bind$4, 0, _bind$4.length)));
    if (0 >= _bind$5.len) {
      $panic();
    }
    return _M0MPC16string10StringView9to__owned(_bind$5.buf[0]);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test4page() {
    const _tmp$2 = _M0FP319moonbit_2dcommunity7rabbita2js7require("node:child_process", undefined);
    const _tmp$3 = _M0FP36vectie18moonfort_2dbrowser3dom4prop(_M0FP36vectie18moonfort_2dbrowser3dom6global("process"), "execPath");
    const _p = "tools/grant-request-form.mjs";
    const _p$2 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(_p)], 1);
    const _tmp$4 = _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json5Array(_p$2));
    const _p$3 = "utf8";
    const _tmp$5 = { _0: "encoding", _1: new _M0DTPC14json4Json6String(_p$3) };
    const _p$4 = undefined;
    const _tmp$6 = { _0: "timeout", _1: new _M0DTPC14json4Json6Number(10000, _p$4) };
    const _p$5 = undefined;
    const _bind$3 = [_tmp$5, _tmp$6, { _0: "maxBuffer", _1: new _M0DTPC14json4Json6Number(2097152, _p$5) }];
    const _p$6 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 3), undefined);
    const result = _M0FP36vectie18moonfort_2dbrowser3dom4call(_tmp$2, "spawnSync", [_tmp$3, _tmp$4, _M0FP36vectie18moonfort_2dbrowser3dom4json(new _M0DTPC14json4Json6Object(_p$6))]);
    const _bind$4 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "status"), 0, _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "stderr")), "grant_test/main.mbt:99:3-99:80@vectie/moonfort-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const html = _M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(result, "stdout"));
    const script = _M0FP36vectie18moonfort_2dbrowser11grant__test4pageN6regionS4347(html, "script");
    const style = _M0FP36vectie18moonfort_2dbrowser11grant__test4pageN6regionS4347(html, "style");
    let _bind_buf = [{ _0: "script", _1: script }, { _0: "style", _1: style }];
    let _bind_len = 2;
    const _bind$5 = _bind_len;
    const _bind$6 = _bind_buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$5) {
        const _foreach_element = _bind$6[_];
        const _tag = _foreach_element._0;
        const _data = _foreach_element._1;
        const _bind$7 = `${_tag}-src 'sha256-${_M0FP36vectie18moonfort_2dbrowser11grant__test12hash_2einner(_data, "base64")}'`;
        const _bind$8 = _M0FPB12assert__true(_M0MPC16string6String8contains(html, new _M0TPC16string10StringView(_bind$7, 0, _bind$7.length)), undefined, "grant_test/main.mbt:108:5-108:73@vectie/moonfort-browser");
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = _M0FPB12assert__true(_M0MPC16string6String8contains(html, _M0FP36vectie18moonfort_2dbrowser11grant__test4pageN6recordS4348), undefined, "grant_test/main.mbt:110:3-110:51@vectie/moonfort-browser");
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _ok._0;
    } else {
      return _bind$7;
    }
    let _bind_buf$2 = ["fetch", "XMLHttpRequest", "WebSocket", "localStorage", "sessionStorage", "indexedDB"];
    let _bind_len$2 = 6;
    const _bind$8 = _bind_len$2;
    const _bind$9 = _bind_buf$2;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$8) {
        const key = _bind$9[_];
        const _tmp$9 = _M0FP36vectie18moonfort_2dbrowser3dom6global("RegExp");
        const _p$7 = `\\b${key}\\b`;
        const re = _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(_tmp$9, [_p$7]);
        const _bind$10 = _M0FPB13assert__false(_M0FP36vectie18moonfort_2dbrowser3dom4call(re, "test", [script]), undefined, "grant_test/main.mbt:116:5-116:57@vectie/moonfort-browser");
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$10 = _M0FPB13assert__false(_M0MPC16string6String8contains(script, _M0FP36vectie18moonfort_2dbrowser11grant__test4pageN6recordS4349), undefined, "grant_test/main.mbt:118:3-118:45@vectie/moonfort-browser");
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _ok._0;
    } else {
      return _bind$10;
    }
    const b = _M0FP36vectie18moonfort_2dbrowser7harness6create(html);
    const date = _M0FP36vectie18moonfort_2dbrowser3dom3obj();
    _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(date, "now", () => _M0FP36vectie18moonfort_2dbrowser11grant__test3now.val);
    _M0FP36vectie18moonfort_2dbrowser3dom3setGRP319moonbit_2dcommunity7rabbita2js5ValueE(b.context, "Date", date);
    _M0MP36vectie18moonfort_2dbrowser7harness7Browser4load(b, script);
    return new _M0DTPC16result6ResultGRP36vectie18moonfort_2dbrowser7harness7BrowserRPC15error5ErrorE2Ok(b);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test7blockedN16_2aasync__driverS4381(_state) {
    const _State_0 = _state;
    const count = _State_0._2;
    const b = _State_0._1;
    const _bind$3 = _M0FPC15debug10assert__eqGiE(b.downloads.len, count, undefined, "grant_test/main.mbt:181:3-181:41@vectie/moonfort-browser");
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FPB12assert__true(_M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b, "download"), undefined, "grant_test/main.mbt:182:3-182:38@vectie/moonfort-browser");
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(undefined);
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b, _cont, _err_cont) {
    const count = b.downloads.len;
    const _bind$3 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b, "download", "onclick", (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blockedN16_2aasync__driverS4381(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eblockedL5StateS6298State__0(_cont_param, b, count));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moonfort_2dbrowser11grant__test7blockedN16_2aasync__driverS4381(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eblockedL5StateS6298State__0(_payload, b, count));
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const _err_cont = _State_0._3;
          const _cont = _State_0._2;
          const b = _State_0._1;
          return _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b, _cont, _err_cont);
        }
        case 1: {
          const _State_1 = _state$2;
          const _cont_param = _State_1._4;
          const _err_cont$2 = _State_1._3;
          const _cont$2 = _State_1._2;
          const b$2 = _State_1._1;
          const _cont_param$2 = _State_1._0;
          const _bind$3 = _M0FPC15debug10assert__eqGsE(_cont_param, _cont_param$2, undefined, "grant_test/cases.mbt:145:3-145:38@vectie/moonfort-browser");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          const _bind$4 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$2, "reset", "onclick", (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$5 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__0(_cont_param$3, b$2, _cont$2, _err_cont$2));
              let _bind$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _bind$6 = _ok._0;
              } else {
                const _err$2 = _bind$5;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$6 === -1) {
                return;
              } else {
                const _Some = _bind$6;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _bind$5;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _bind$5 = _ok._0;
          } else {
            return _bind$4;
          }
          if (_bind$5 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$5;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__0(_payload, b$2, _cont$2, _err_cont$2);
            continue _L;
          }
        }
        case 2: {
          const _State_2 = _state$2;
          const _err_cont$3 = _State_2._3;
          const _cont$3 = _State_2._2;
          const b$3 = _State_2._1;
          const _cont_param$3 = _State_2._0;
          const _bind$6 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$3, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$7 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__1(_cont_param$4, b$3, _cont$3, _err_cont$3, _cont_param$3));
              let _bind$8;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _bind$8 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$8 === -1) {
                return;
              } else {
                const _Some = _bind$8;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            return _bind$6;
          }
          if (_bind$7 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__1(_payload, b$3, _cont$3, _err_cont$3, _cont_param$3);
            continue _L;
          }
        }
        case 3: {
          const _State_3 = _state$2;
          const _err_cont$4 = _State_3._4;
          const _cont$4 = _State_3._3;
          const strict = _State_3._2;
          const b$4 = _State_3._1;
          const _cont_param$4 = _State_3._0;
          const _bind$8 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$4, 0, _cont_param$4.length), 128, false, false);
          let _tmp$3;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$3 = _ok._0;
          } else {
            return _bind$8;
          }
          const _bind$9 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$3, strict, undefined, "grant_test/cases.mbt:143:3-143:45@vectie/moonfort-browser");
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$4, "authority", "RequireEnforced");
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$4, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$12 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__2(_cont_param$5, b$4, _cont$4, _err_cont$4));
              let _bind$13;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _bind$13 = _ok._0;
              } else {
                const _err$2 = _bind$12;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$13 === -1) {
                return;
              } else {
                const _Some = _bind$13;
                const _payload = _Some;
                _cont$4(_payload);
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _bind$12;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _bind$12 = _ok._0;
          } else {
            return _bind$11;
          }
          if (_bind$12 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$12;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__2(_payload, b$4, _cont$4, _err_cont$4);
            continue _L;
          }
        }
        case 4: {
          const _State_4 = _state$2;
          const _err_cont$5 = _State_4._4;
          const _cont$5 = _State_4._3;
          const strict$2 = _State_4._2;
          const b$5 = _State_4._1;
          const _bind$13 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$5, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__3(_cont_param$5, b$5, strict$2, _cont$5, _err_cont$5));
              let _bind$15;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _bind$15 = _ok._0;
              } else {
                const _err$2 = _bind$14;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$15 === -1) {
                return;
              } else {
                const _Some = _bind$15;
                const _payload = _Some;
                _cont$5(_payload);
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _bind$14;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _bind$14 = _ok._0;
          } else {
            return _bind$13;
          }
          if (_bind$14 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$14;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__3(_payload, b$5, strict$2, _cont$5, _err_cont$5);
            continue _L;
          }
        }
        case 5: {
          const _State_5 = _state$2;
          const _err_cont$6 = _State_5._3;
          const _cont$6 = _State_5._2;
          const b$6 = _State_5._1;
          const _bind$15 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$6, "status", "64 KiB");
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _ok._0;
          } else {
            return _bind$15;
          }
          const _p = "MicroVm";
          const _tmp$4 = { _0: "backend", _1: new _M0DTPC14json4Json6String(_p) };
          const _p$2 = "production";
          const _tmp$5 = { _0: "backend_config_id", _1: new _M0DTPC14json4Json6String(_p$2) };
          const _p$3 = "RequireEnforced";
          const _tmp$6 = { _0: "enforcement_requirement", _1: new _M0DTPC14json4Json6String(_p$3) };
          const _p$4 = "AllowList";
          const _tmp$7 = { _0: "network", _1: new _M0DTPC14json4Json6String(_p$4) };
          const _p$5 = "https://example.invalid";
          const _p$6 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(_p$5)], 1);
          const _bind$16 = [_tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "allowed_egress", _1: new _M0DTPC14json4Json5Array(_p$6) }];
          const _p$7 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$16, 0, 5), undefined);
          const strict$3 = _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(new _M0DTPC14json4Json6Object(_p$7));
          const _bind$17 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$6, strict$3, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$18 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__4(_cont_param$5, b$6, strict$3, _cont$6, _err_cont$6));
              let _bind$19;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _bind$19 = _ok._0;
              } else {
                const _err$2 = _bind$18;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$19 === -1) {
                return;
              } else {
                const _Some = _bind$19;
                const _payload = _Some;
                _cont$6(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _bind$18;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _bind$18 = _ok._0;
          } else {
            return _bind$17;
          }
          if (_bind$18 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$18;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__4(_payload, b$6, strict$3, _cont$6, _err_cont$6);
            continue _L;
          }
        }
        case 6: {
          const _State_6 = _state$2;
          const _err_cont$7 = _State_6._3;
          const _cont$7 = _State_6._2;
          const b$7 = _State_6._1;
          const _bind$19 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$7, "status", "256");
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
          const _bind$20 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$7, _M0FP36vectie18moonfort_2dbrowser11grant__test13args__fixture(new _M0TPB5ArrayGsE([_M0MPC16string6String6repeat("a", 65536)], 1)), (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$21 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__5(_cont_param$5, b$7, _cont$7, _err_cont$7));
              let _bind$22;
              if (_bind$21.$tag === 1) {
                const _ok = _bind$21;
                _bind$22 = _ok._0;
              } else {
                const _err$2 = _bind$21;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$22 === -1) {
                return;
              } else {
                const _Some = _bind$22;
                const _payload = _Some;
                _cont$7(_payload);
                return;
              }
            }
            _err_cont$7(_err);
          }, _err_cont$7);
          let _bind$21;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _bind$21 = _ok._0;
          } else {
            return _bind$20;
          }
          if (_bind$21 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$21;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__5(_payload, b$7, _cont$7, _err_cont$7);
            continue _L;
          }
        }
        case 7: {
          const _State_7 = _state$2;
          const _err_cont$8 = _State_7._3;
          const _cont$8 = _State_7._2;
          const b$8 = _State_7._1;
          const _bind$22 = _M0FPC15debug10assert__eqGiE(_M0FP36vectie18moonfort_2dbrowser3dom8children(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$8, "arguments")).len, 256, undefined, "grant_test/cases.mbt:129:3-129:55@vectie/moonfort-browser");
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _ok._0;
          } else {
            return _bind$22;
          }
          const _bind$23 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$8, "status", "256");
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _ok._0;
          } else {
            return _bind$23;
          }
          const _bind$24 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$8, _M0FP36vectie18moonfort_2dbrowser11grant__test13args__fixture(_M0MPC15array5Array4makeGsE(257, "")), (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$25 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__6(_cont_param$5, b$8, _cont$8, _err_cont$8));
              let _bind$26;
              if (_bind$25.$tag === 1) {
                const _ok = _bind$25;
                _bind$26 = _ok._0;
              } else {
                const _err$2 = _bind$25;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$26 === -1) {
                return;
              } else {
                const _Some = _bind$26;
                const _payload = _Some;
                _cont$8(_payload);
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _bind$25;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _bind$25 = _ok._0;
          } else {
            return _bind$24;
          }
          if (_bind$25 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$25;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__6(_payload, b$8, _cont$8, _err_cont$8);
            continue _L;
          }
        }
        case 8: {
          const _State_8 = _state$2;
          const _err_cont$9 = _State_8._3;
          const _cont$9 = _State_8._2;
          const b$9 = _State_8._1;
          const _bind$26 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$9, "add-argument", "onclick", (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$27 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__7(_cont_param$5, b$9, _cont$9, _err_cont$9));
              let _bind$28;
              if (_bind$27.$tag === 1) {
                const _ok = _bind$27;
                _bind$28 = _ok._0;
              } else {
                const _err$2 = _bind$27;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$28 === -1) {
                return;
              } else {
                const _Some = _bind$28;
                const _payload = _Some;
                _cont$9(_payload);
                return;
              }
            }
            _err_cont$9(_err);
          }, _err_cont$9);
          let _bind$27;
          if (_bind$26.$tag === 1) {
            const _ok = _bind$26;
            _bind$27 = _ok._0;
          } else {
            return _bind$26;
          }
          if (_bind$27 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$27;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__7(_payload, b$9, _cont$9, _err_cont$9);
            continue _L;
          }
        }
        case 9: {
          const _State_9 = _state$2;
          const _err_cont$10 = _State_9._3;
          const _cont$10 = _State_9._2;
          const b$10 = _State_9._1;
          const _bind$28 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$10, _M0FP36vectie18moonfort_2dbrowser11grant__test13args__fixture(_M0MPC15array5Array4makeGsE(256, "")), (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$29 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__8(_cont_param$5, b$10, _cont$10, _err_cont$10));
              let _bind$30;
              if (_bind$29.$tag === 1) {
                const _ok = _bind$29;
                _bind$30 = _ok._0;
              } else {
                const _err$2 = _bind$29;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$30 === -1) {
                return;
              } else {
                const _Some = _bind$30;
                const _payload = _Some;
                _cont$10(_payload);
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _bind$29;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _bind$29 = _ok._0;
          } else {
            return _bind$28;
          }
          if (_bind$29 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$29;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__8(_payload, b$10, _cont$10, _err_cont$10);
            continue _L;
          }
        }
        case 10: {
          const _$42$for_10 = _state$2;
          const _err_cont$11 = _$42$for_10._5;
          const _cont$11 = _$42$for_10._4;
          const _bind$30 = _$42$for_10._3;
          const _bind$31 = _$42$for_10._2;
          const b$11 = _$42$for_10._1;
          const _ = _$42$for_10._0;
          if (_ < _bind$31) {
            const j = _bind$30[_];
            const _bind$32 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$11, j, (_cont_param$5) => {
              let _err;
              _L$2: {
                const _bind$33 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__11(_cont_param$5, b$11, j, _, _bind$31, _bind$30, _cont$11, _err_cont$11));
                let _bind$34;
                if (_bind$33.$tag === 1) {
                  const _ok = _bind$33;
                  _bind$34 = _ok._0;
                } else {
                  const _err$2 = _bind$33;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$34 === -1) {
                  return;
                } else {
                  const _Some = _bind$34;
                  const _payload = _Some;
                  _cont$11(_payload);
                  return;
                }
              }
              _err_cont$11(_err);
            }, _err_cont$11);
            let _bind$33;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _bind$33 = _ok._0;
            } else {
              return _bind$32;
            }
            if (_bind$33 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$33;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__11(_payload, b$11, j, _, _bind$31, _bind$30, _cont$11, _err_cont$11);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6458State__9(undefined, b$11, _cont$11, _err_cont$11);
            continue _L;
          }
        }
        case 11: {
          const _State_11 = _state$2;
          const _err_cont$12 = _State_11._7;
          const _cont$12 = _State_11._6;
          const _bind$32 = _State_11._5;
          const _bind$33 = _State_11._4;
          const _$2 = _State_11._3;
          const j = _State_11._2;
          const b$12 = _State_11._1;
          const _tmp$8 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b$12, "editor");
          const _bind$34 = _M0MPC14json4Json17stringify_2einner(j, false, 0, undefined);
          const _bind$35 = _M0FPB12assert__true(_tmp$8, new _M0TPC16string10StringView(_bind$34, 0, _bind$34.length), "grant_test/cases.mbt:125:5-125:57@vectie/moonfort-browser");
          if (_bind$35.$tag === 1) {
            const _ok = _bind$35;
            _ok._0;
          } else {
            return _bind$35;
          }
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__10(_$2 + 1 | 0, b$12, _bind$33, _bind$32, _cont$12, _err_cont$12);
          continue _L;
        }
        case 12: {
          const _State_12 = _state$2;
          const _err_cont$13 = _State_12._3;
          const _cont$13 = _State_12._2;
          const b$13 = _State_12._1;
          const grant = _M0FP36vectie18moonfort_2dbrowser3dom3get(_M0FP36vectie18moonfort_2dbrowser11grant__test7fixture(), "grant");
          const limits = _M0FP36vectie18moonfort_2dbrowser3dom3get(grant, "limits");
          const _p$8 = undefined;
          const _bind$36 = [{ _0: "protocol_version", _1: new _M0DTPC14json4Json6Number(2, _p$8) }];
          const _p$9 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$36, 0, 1), undefined);
          const _tmp$9 = new _M0DTPC14json4Json6Object(_p$9);
          const _p$10 = "Unavailable";
          const _bind$37 = [{ _0: "backend", _1: new _M0DTPC14json4Json6String(_p$10) }];
          const _p$11 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$37, 0, 1), undefined);
          const _tmp$10 = new _M0DTPC14json4Json6Object(_p$11);
          const _p$12 = "";
          const _bind$38 = [{ _0: "enforcement_requirement", _1: new _M0DTPC14json4Json6String(_p$12) }];
          const _p$13 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$38, 0, 1), undefined);
          const _tmp$11 = new _M0DTPC14json4Json6Object(_p$13);
          const _p$14 = "Guess";
          const _bind$39 = [{ _0: "network", _1: new _M0DTPC14json4Json6String(_p$14) }];
          const _p$15 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$39, 0, 1), undefined);
          const _tmp$12 = new _M0DTPC14json4Json6Object(_p$15);
          const _p$16 = "/private";
          const _bind$40 = [{ _0: "host_path", _1: new _M0DTPC14json4Json6String(_p$16) }];
          const _p$17 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$40, 0, 1), undefined);
          const _tmp$13 = new _M0DTPC14json4Json6Object(_p$17);
          const _p$18 = "Shell";
          const _tmp$14 = new _M0DTPC14json4Json6String(_p$18);
          const _p$19 = "echo wrong";
          const _bind$41 = [{ _0: "script", _1: new _M0DTPC14json4Json6String(_p$19) }];
          const _p$20 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$41, 0, 1), undefined);
          const _p$21 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$14, new _M0DTPC14json4Json6Object(_p$20)], 2);
          const _bind$42 = [{ _0: "command", _1: new _M0DTPC14json4Json5Array(_p$21) }];
          const _p$22 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$42, 0, 1), undefined);
          const _tmp$15 = new _M0DTPC14json4Json6Object(_p$22);
          const _p$23 = "Exec";
          const _tmp$16 = new _M0DTPC14json4Json6String(_p$23);
          const _p$24 = "shell-compat";
          const _tmp$17 = { _0: "tool", _1: new _M0DTPC14json4Json6String(_p$24) };
          const _p$25 = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
          const _bind$43 = [_tmp$17, { _0: "args", _1: new _M0DTPC14json4Json5Array(_p$25) }];
          const _p$26 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$43, 0, 2), undefined);
          const _p$27 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$16, new _M0DTPC14json4Json6Object(_p$26)], 2);
          const _bind$44 = [{ _0: "command", _1: new _M0DTPC14json4Json5Array(_p$27) }];
          const _p$28 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$44, 0, 1), undefined);
          const _tmp$18 = new _M0DTPC14json4Json6Object(_p$28);
          const _p$29 = "Exec";
          const _tmp$19 = new _M0DTPC14json4Json6String(_p$29);
          const _p$30 = "probe";
          const _tmp$20 = { _0: "tool", _1: new _M0DTPC14json4Json6String(_p$30) };
          const _p$31 = "joined string";
          const _bind$45 = [_tmp$20, { _0: "args", _1: new _M0DTPC14json4Json6String(_p$31) }];
          const _p$32 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$45, 0, 2), undefined);
          const _p$33 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$19, new _M0DTPC14json4Json6Object(_p$32)], 2);
          const _bind$46 = [{ _0: "command", _1: new _M0DTPC14json4Json5Array(_p$33) }];
          const _p$34 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$46, 0, 1), undefined);
          const _tmp$21 = new _M0DTPC14json4Json6Object(_p$34);
          const _p$35 = "other";
          const _p$36 = new _M0TPB5ArrayGRPC14json4JsonE([new _M0DTPC14json4Json6String(_p$35)], 1);
          const _bind$47 = [{ _0: "allowed_commands", _1: new _M0DTPC14json4Json5Array(_p$36) }];
          const _p$37 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$47, 0, 1), undefined);
          const _tmp$22 = new _M0DTPC14json4Json6Object(_p$37);
          const _p$38 = "probe";
          const _tmp$23 = new _M0DTPC14json4Json6String(_p$38);
          const _p$39 = "probe";
          const _p$40 = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$23, new _M0DTPC14json4Json6String(_p$39)], 2);
          const _bind$48 = [{ _0: "allowed_commands", _1: new _M0DTPC14json4Json5Array(_p$40) }];
          const _p$41 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$48, 0, 1), undefined);
          const _tmp$24 = new _M0DTPC14json4Json6Object(_p$41);
          const _p$42 = "128";
          const _bind$49 = [{ _0: "memory_mib", _1: new _M0DTPC14json4Json6String(_p$42) }];
          const _p$43 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$49, 0, 1), undefined);
          const _bind$50 = [{ _0: "limits", _1: _M0FP36vectie18moonfort_2dbrowser3dom5merge(limits, new _M0DTPC14json4Json6Object(_p$43)) }];
          const _p$44 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$50, 0, 1), undefined);
          const _tmp$25 = new _M0DTPC14json4Json6Object(_p$44);
          const _p$45 = undefined;
          const _bind$51 = [{ _0: "extra", _1: new _M0DTPC14json4Json6Number(1, _p$45) }];
          const _p$46 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$51, 0, 1), undefined);
          const _bind$52 = [{ _0: "limits", _1: _M0FP36vectie18moonfort_2dbrowser3dom5merge(limits, new _M0DTPC14json4Json6Object(_p$46)) }];
          const _p$47 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$52, 0, 1), undefined);
          const changes = new _M0TPB5ArrayGRPC14json4JsonE([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$15, _tmp$18, _tmp$21, _tmp$22, _tmp$24, _tmp$25, new _M0DTPC14json4Json6Object(_p$47)], 12);
          const _tmp$26 = _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture();
          const _p$48 = undefined;
          const _bind$53 = [{ _0: "protocol_version", _1: new _M0DTPC14json4Json6Number(4, _p$48) }];
          const _p$49 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$53, 0, 1), undefined);
          const _tmp$27 = _M0FP36vectie18moonfort_2dbrowser3dom5merge(_tmp$26, new _M0DTPC14json4Json6Object(_p$49));
          const _tmp$28 = _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture();
          const _bind$54 = [{ _0: "approved", _1: _M0DTPC14json4Json4True__ }];
          const _p$50 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$54, 0, 1), undefined);
          const _tmp$29 = _M0FP36vectie18moonfort_2dbrowser3dom5merge(_tmp$28, new _M0DTPC14json4Json6Object(_p$50));
          const _tmp$30 = _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture();
          const _bind$55 = [{ _0: "grant", _1: _M0FPC17prelude4null }];
          const _p$51 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$55, 0, 1), undefined);
          const _tmp$31 = new _M0TPB5ArrayGRPC14json4JsonE([grant, _tmp$27, _tmp$29, _M0FP36vectie18moonfort_2dbrowser3dom5merge(_tmp$30, new _M0DTPC14json4Json6Object(_p$51))], 4);
          const _p$52 = _M0MPC15array5Array20unsafe__make__uninitGRPC15debug13ContentParensE(changes.len);
          const _p$53 = changes.len;
          const _p$54 = changes.buf;
          let _tmp$32 = 0;
          while (true) {
            const _p$55 = _tmp$32;
            if (_p$55 < _p$53) {
              const _p$56 = _p$54[_p$55];
              const _p$57 = _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(_p$56);
              _p$52.buf[_p$55] = _p$57;
              _tmp$32 = _p$55 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const invalid = _M0IPC15array5ArrayPB3Add3addGsE(_tmp$31, _p$52);
          let _bind_buf = ["backend", "enforcement_requirement"];
          let _bind_len = 2;
          const _bind$56 = _bind_len;
          const _bind$57 = _bind_buf;
          let _tmp$33 = 0;
          while (true) {
            const _$3 = _tmp$33;
            if (_$3 < _bind$56) {
              const k = _bind$57[_$3];
              const j$2 = _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture();
              const _bind$58 = _M0FP36vectie18moonfort_2dbrowser3dom3get(j$2, "grant");
              if (_bind$58.$tag === 6) {
                const _Object = _bind$58;
                const _o = _Object._0;
                _M0MPB3Map6removeGsRPC14json4JsonE(_o, k);
              }
              _M0MPC15array5Array4pushGURPC15debug4ReprRPC15debug4ReprEE(invalid, j$2);
              _tmp$33 = _$3 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$58 = invalid.len;
          const _bind$59 = invalid.buf;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__10(0, b$13, _bind$58, _bind$59, _cont$13, _err_cont$13);
          continue _L;
        }
        case 13: {
          const _$42$for_13 = _state$2;
          const _err_cont$14 = _$42$for_13._5;
          const _cont$14 = _$42$for_13._4;
          const _bind$60 = _$42$for_13._3;
          const _bind$61 = _$42$for_13._2;
          const b$14 = _$42$for_13._1;
          const _$3 = _$42$for_13._0;
          if (_$3 < _bind$61) {
            const raw = _bind$60[_$3];
            const _bind$62 = [{ _0: "expires_at_ms", _1: raw }];
            const _p$55 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$62, 0, 1), undefined);
            const _bind$63 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$14, _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(new _M0DTPC14json4Json6Object(_p$55)), (_cont_param$5) => {
              let _err;
              _L$2: {
                const _bind$64 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__14(_cont_param$5, b$14, _$3, _bind$61, _bind$60, _cont$14, _err_cont$14));
                let _bind$65;
                if (_bind$64.$tag === 1) {
                  const _ok = _bind$64;
                  _bind$65 = _ok._0;
                } else {
                  const _err$2 = _bind$64;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$65 === -1) {
                  return;
                } else {
                  const _Some = _bind$65;
                  const _payload = _Some;
                  _cont$14(_payload);
                  return;
                }
              }
              _err_cont$14(_err);
            }, _err_cont$14);
            let _bind$64;
            if (_bind$63.$tag === 1) {
              const _ok = _bind$63;
              _bind$64 = _ok._0;
            } else {
              return _bind$63;
            }
            if (_bind$64 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$64;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__14(_payload, b$14, _$3, _bind$61, _bind$60, _cont$14, _err_cont$14);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__12(undefined, b$14, _cont$14, _err_cont$14);
            continue _L;
          }
        }
        case 14: {
          const _State_14 = _state$2;
          const _err_cont$15 = _State_14._6;
          const _cont$15 = _State_14._5;
          const _bind$62 = _State_14._4;
          const _bind$63 = _State_14._3;
          const _$4 = _State_14._2;
          const b$15 = _State_14._1;
          const _bind$64 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$15, "status", "decimal string");
          if (_bind$64.$tag === 1) {
            const _ok = _bind$64;
            _ok._0;
          } else {
            return _bind$64;
          }
          const _bind$65 = _M0FPB12assert__true(_M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b$15, "editor"), undefined, "grant_test/cases.mbt:91:5-91:38@vectie/moonfort-browser");
          if (_bind$65.$tag === 1) {
            const _ok = _bind$65;
            _ok._0;
          } else {
            return _bind$65;
          }
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__13(_$4 + 1 | 0, b$15, _bind$63, _bind$62, _cont$15, _err_cont$15);
          continue _L;
        }
        case 15: {
          const _State_15 = _state$2;
          const _err_cont$16 = _State_15._3;
          const _cont$16 = _State_15._2;
          const b$16 = _State_15._1;
          const _cont_param$5 = _State_15._0;
          const _bind$66 = _M0FPC15debug10assert__eqGsE(_cont_param$5, "", undefined, "grant_test/cases.mbt:83:3-83:28@vectie/moonfort-browser");
          if (_bind$66.$tag === 1) {
            const _ok = _bind$66;
            _ok._0;
          } else {
            return _bind$66;
          }
          const _p$55 = undefined;
          const _tmp$34 = new _M0DTPC14json4Json6Number(9.22337203685477581e+18, _p$55);
          const _p$56 = "9223372036854775808";
          const _tmp$35 = new _M0DTPC14json4Json6String(_p$56);
          const _p$57 = "1e15";
          const _tmp$36 = new _M0DTPC14json4Json6String(_p$57);
          const _p$58 = "1.0";
          const _tmp$37 = new _M0DTPC14json4Json6String(_p$58);
          const _p$59 = "01";
          const _tmp$38 = new _M0DTPC14json4Json6String(_p$59);
          const _p$60 = "-1";
          const _tmp$39 = new _M0DTPC14json4Json6String(_p$60);
          const _p$61 = " 10";
          const _tmp$40 = new _M0DTPC14json4Json6String(_p$61);
          const _p$62 = "";
          let wrong_buf = [_tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$40, new _M0DTPC14json4Json6String(_p$62)];
          let wrong_len = 8;
          const _bind$67 = wrong_len;
          const _bind$68 = wrong_buf;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__13(0, b$16, _bind$67, _bind$68, _cont$16, _err_cont$16);
          continue _L;
        }
        case 16: {
          const _State_16 = _state$2;
          const _err_cont$17 = _State_16._3;
          const _cont$17 = _State_16._2;
          const b$17 = _State_16._1;
          const _bind$69 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$17, (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$70 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__15(_cont_param$6, b$17, _cont$17, _err_cont$17));
              let _bind$71;
              if (_bind$70.$tag === 1) {
                const _ok = _bind$70;
                _bind$71 = _ok._0;
              } else {
                const _err$2 = _bind$70;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$71 === -1) {
                return;
              } else {
                const _Some = _bind$71;
                const _payload = _Some;
                _cont$17(_payload);
                return;
              }
            }
            _err_cont$17(_err);
          }, _err_cont$17);
          let _bind$70;
          if (_bind$69.$tag === 1) {
            const _ok = _bind$69;
            _bind$70 = _ok._0;
          } else {
            return _bind$69;
          }
          if (_bind$70 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$70;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__15(_payload, b$17, _cont$17, _err_cont$17);
            continue _L;
          }
        }
        case 17: {
          const _State_17 = _state$2;
          const _err_cont$18 = _State_17._3;
          const _cont$18 = _State_17._2;
          const b$18 = _State_17._1;
          const _bind$71 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$18, "workspace_id", "../../host", (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$72 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__16(_cont_param$6, b$18, _cont$18, _err_cont$18));
              let _bind$73;
              if (_bind$72.$tag === 1) {
                const _ok = _bind$72;
                _bind$73 = _ok._0;
              } else {
                const _err$2 = _bind$72;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$73 === -1) {
                return;
              } else {
                const _Some = _bind$73;
                const _payload = _Some;
                _cont$18(_payload);
                return;
              }
            }
            _err_cont$18(_err);
          }, _err_cont$18);
          let _bind$72;
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _bind$72 = _ok._0;
          } else {
            return _bind$71;
          }
          if (_bind$72 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$72;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__16(_payload, b$18, _cont$18, _err_cont$18);
            continue _L;
          }
        }
        case 18: {
          const _State_18 = _state$2;
          const _err_cont$19 = _State_18._3;
          const _cont$19 = _State_18._2;
          const b$19 = _State_18._1;
          const _bind$73 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$19, "reset", "onclick", (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$74 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__17(_cont_param$6, b$19, _cont$19, _err_cont$19));
              let _bind$75;
              if (_bind$74.$tag === 1) {
                const _ok = _bind$74;
                _bind$75 = _ok._0;
              } else {
                const _err$2 = _bind$74;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$75 === -1) {
                return;
              } else {
                const _Some = _bind$75;
                const _payload = _Some;
                _cont$19(_payload);
                return;
              }
            }
            _err_cont$19(_err);
          }, _err_cont$19);
          let _bind$74;
          if (_bind$73.$tag === 1) {
            const _ok = _bind$73;
            _bind$74 = _ok._0;
          } else {
            return _bind$73;
          }
          if (_bind$74 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$74;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__17(_payload, b$19, _cont$19, _err_cont$19);
            continue _L;
          }
        }
        case 19: {
          const _$42$for_19 = _state$2;
          const _err_cont$20 = _$42$for_19._5;
          const _cont$20 = _$42$for_19._4;
          const _bind$75 = _$42$for_19._3;
          const _bind$76 = _$42$for_19._2;
          const b$20 = _$42$for_19._1;
          const _$5 = _$42$for_19._0;
          if (_$5 < _bind$76) {
            const raw = _bind$75[_$5];
            const _bind$77 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$20, "working_directory", _M0FP36vectie18moonfort_2dbrowser3dom6pretty(new _M0DTPC14json4Json6String(raw)), (_cont_param$6) => {
              let _err;
              _L$2: {
                const _bind$78 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__21(_cont_param$6, b$20, _$5, _bind$76, _bind$75, _cont$20, _err_cont$20));
                let _bind$79;
                if (_bind$78.$tag === 1) {
                  const _ok = _bind$78;
                  _bind$79 = _ok._0;
                } else {
                  const _err$2 = _bind$78;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$79 === -1) {
                  return;
                } else {
                  const _Some = _bind$79;
                  const _payload = _Some;
                  _cont$20(_payload);
                  return;
                }
              }
              _err_cont$20(_err);
            }, _err_cont$20);
            let _bind$78;
            if (_bind$77.$tag === 1) {
              const _ok = _bind$77;
              _bind$78 = _ok._0;
            } else {
              return _bind$77;
            }
            if (_bind$78 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$78;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__21(_payload, b$20, _$5, _bind$76, _bind$75, _cont$20, _err_cont$20);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__18(undefined, b$20, _cont$20, _err_cont$20);
            continue _L;
          }
        }
        case 20: {
          const _State_20 = _state$2;
          const _err_cont$21 = _State_20._6;
          const _cont$21 = _State_20._5;
          const _bind$77 = _State_20._4;
          const _bind$78 = _State_20._3;
          const _$6 = _State_20._2;
          const b$21 = _State_20._1;
          const _cont_param$6 = _State_20._0;
          const _bind$79 = _M0FPC15debug10assert__eqGsE(_cont_param$6, "", undefined, "grant_test/cases.mbt:79:5-79:30@vectie/moonfort-browser");
          if (_bind$79.$tag === 1) {
            const _ok = _bind$79;
            _ok._0;
          } else {
            return _bind$79;
          }
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__19(_$6 + 1 | 0, b$21, _bind$78, _bind$77, _cont$21, _err_cont$21);
          continue _L;
        }
        case 21: {
          const _State_21 = _state$2;
          const _err_cont$22 = _State_21._6;
          const _cont$22 = _State_21._5;
          const _bind$80 = _State_21._4;
          const _bind$81 = _State_21._3;
          const _$7 = _State_21._2;
          const b$22 = _State_21._1;
          const _bind$82 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$22, (_cont_param$7) => {
            let _err;
            _L$2: {
              const _bind$83 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__20(_cont_param$7, b$22, _$7, _bind$81, _bind$80, _cont$22, _err_cont$22));
              let _bind$84;
              if (_bind$83.$tag === 1) {
                const _ok = _bind$83;
                _bind$84 = _ok._0;
              } else {
                const _err$2 = _bind$83;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$84 === -1) {
                return;
              } else {
                const _Some = _bind$84;
                const _payload = _Some;
                _cont$22(_payload);
                return;
              }
            }
            _err_cont$22(_err);
          }, _err_cont$22);
          let _bind$83;
          if (_bind$82.$tag === 1) {
            const _ok = _bind$82;
            _bind$83 = _ok._0;
          } else {
            return _bind$82;
          }
          if (_bind$83 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$83;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__20(_payload, b$22, _$7, _bind$81, _bind$80, _cont$22, _err_cont$22);
            continue _L;
          }
        }
        case 22: {
          const _State_22 = _state$2;
          const _err_cont$23 = _State_22._3;
          const _cont$23 = _State_22._2;
          const b$23 = _State_22._1;
          let _bind_buf$2 = ["/tmp", "../outside", "a//b", "a/../b", "a/", "./x"];
          let _bind_len$2 = 6;
          const _bind$84 = _bind_len$2;
          const _bind$85 = _bind_buf$2;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__19(0, b$23, _bind$84, _bind$85, _cont$23, _err_cont$23);
          continue _L;
        }
        case 23: {
          const _State_23 = _state$2;
          const _err_cont$24 = _State_23._3;
          const _cont$24 = _State_23._2;
          const b$24 = _State_23._1;
          const _bind$86 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$24, "reset", "onclick", (_cont_param$7) => {
            let _err;
            _L$2: {
              const _bind$87 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__22(_cont_param$7, b$24, _cont$24, _err_cont$24));
              let _bind$88;
              if (_bind$87.$tag === 1) {
                const _ok = _bind$87;
                _bind$88 = _ok._0;
              } else {
                const _err$2 = _bind$87;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$88 === -1) {
                return;
              } else {
                const _Some = _bind$88;
                const _payload = _Some;
                _cont$24(_payload);
                return;
              }
            }
            _err_cont$24(_err);
          }, _err_cont$24);
          let _bind$87;
          if (_bind$86.$tag === 1) {
            const _ok = _bind$86;
            _bind$87 = _ok._0;
          } else {
            return _bind$86;
          }
          if (_bind$87 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$87;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__22(_payload, b$24, _cont$24, _err_cont$24);
            continue _L;
          }
        }
        case 24: {
          const _$42$for_24 = _state$2;
          const _err_cont$25 = _$42$for_24._5;
          const _cont$25 = _$42$for_24._4;
          const _bind$88 = _$42$for_24._3;
          const _bind$89 = _$42$for_24._2;
          const b$25 = _$42$for_24._1;
          const _$8 = _$42$for_24._0;
          if (_$8 < _bind$89) {
            const raw = _bind$88[_$8];
            const _bind$90 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$25, "limits.memory_mib", raw, (_cont_param$7) => {
              let _err;
              _L$2: {
                const _bind$91 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__26(_cont_param$7, b$25, _$8, _bind$89, _bind$88, _cont$25, _err_cont$25));
                let _bind$92;
                if (_bind$91.$tag === 1) {
                  const _ok = _bind$91;
                  _bind$92 = _ok._0;
                } else {
                  const _err$2 = _bind$91;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$92 === -1) {
                  return;
                } else {
                  const _Some = _bind$92;
                  const _payload = _Some;
                  _cont$25(_payload);
                  return;
                }
              }
              _err_cont$25(_err);
            }, _err_cont$25);
            let _bind$91;
            if (_bind$90.$tag === 1) {
              const _ok = _bind$90;
              _bind$91 = _ok._0;
            } else {
              return _bind$90;
            }
            if (_bind$91 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$91;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__26(_payload, b$25, _$8, _bind$89, _bind$88, _cont$25, _err_cont$25);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__23(undefined, b$25, _cont$25, _err_cont$25);
            continue _L;
          }
        }
        case 25: {
          const _State_25 = _state$2;
          const _err_cont$26 = _State_25._6;
          const _cont$26 = _State_25._5;
          const _bind$90 = _State_25._4;
          const _bind$91 = _State_25._3;
          const _$9 = _State_25._2;
          const b$26 = _State_25._1;
          const _cont_param$7 = _State_25._0;
          const _bind$92 = _M0FPC15debug10assert__eqGsE(_cont_param$7, "", undefined, "grant_test/cases.mbt:74:5-74:30@vectie/moonfort-browser");
          if (_bind$92.$tag === 1) {
            const _ok = _bind$92;
            _ok._0;
          } else {
            return _bind$92;
          }
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__24(_$9 + 1 | 0, b$26, _bind$91, _bind$90, _cont$26, _err_cont$26);
          continue _L;
        }
        case 26: {
          const _State_26 = _state$2;
          const _err_cont$27 = _State_26._6;
          const _cont$27 = _State_26._5;
          const _bind$93 = _State_26._4;
          const _bind$94 = _State_26._3;
          const _$10 = _State_26._2;
          const b$27 = _State_26._1;
          const _bind$95 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$27, (_cont_param$8) => {
            let _err;
            _L$2: {
              const _bind$96 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__25(_cont_param$8, b$27, _$10, _bind$94, _bind$93, _cont$27, _err_cont$27));
              let _bind$97;
              if (_bind$96.$tag === 1) {
                const _ok = _bind$96;
                _bind$97 = _ok._0;
              } else {
                const _err$2 = _bind$96;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$97 === -1) {
                return;
              } else {
                const _Some = _bind$97;
                const _payload = _Some;
                _cont$27(_payload);
                return;
              }
            }
            _err_cont$27(_err);
          }, _err_cont$27);
          let _bind$96;
          if (_bind$95.$tag === 1) {
            const _ok = _bind$95;
            _bind$96 = _ok._0;
          } else {
            return _bind$95;
          }
          if (_bind$96 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$96;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__25(_payload, b$27, _$10, _bind$94, _bind$93, _cont$27, _err_cont$27);
            continue _L;
          }
        }
        case 27: {
          const _State_27 = _state$2;
          const _err_cont$28 = _State_27._3;
          const _cont$28 = _State_27._2;
          const b$28 = _State_27._1;
          let _bind_buf$3 = ["0", "-1", "1.5", "1e3", " 12", "2147483648", "999999999999999999"];
          let _bind_len$3 = 7;
          const _bind$97 = _bind_len$3;
          const _bind$98 = _bind_buf$3;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__24(0, b$28, _bind$97, _bind$98, _cont$28, _err_cont$28);
          continue _L;
        }
        case 28: {
          const _State_28 = _state$2;
          const _err_cont$29 = _State_28._3;
          const _cont$29 = _State_28._2;
          const b$29 = _State_28._1;
          const _bind$99 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$29, "reset", "onclick", (_cont_param$8) => {
            let _err;
            _L$2: {
              const _bind$100 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__27(_cont_param$8, b$29, _cont$29, _err_cont$29));
              let _bind$101;
              if (_bind$100.$tag === 1) {
                const _ok = _bind$100;
                _bind$101 = _ok._0;
              } else {
                const _err$2 = _bind$100;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$101 === -1) {
                return;
              } else {
                const _Some = _bind$101;
                const _payload = _Some;
                _cont$29(_payload);
                return;
              }
            }
            _err_cont$29(_err);
          }, _err_cont$29);
          let _bind$100;
          if (_bind$99.$tag === 1) {
            const _ok = _bind$99;
            _bind$100 = _ok._0;
          } else {
            return _bind$99;
          }
          if (_bind$100 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$100;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__27(_payload, b$29, _cont$29, _err_cont$29);
            continue _L;
          }
        }
        case 29: {
          const _$42$for_29 = _state$2;
          const _err_cont$30 = _$42$for_29._5;
          const _cont$30 = _$42$for_29._4;
          const _bind$101 = _$42$for_29._3;
          const _bind$102 = _$42$for_29._2;
          const b$30 = _$42$for_29._1;
          const _$11 = _$42$for_29._0;
          if (_$11 < _bind$102) {
            const raw = _bind$101[_$11];
            _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(_M0FP36vectie18moonfort_2dbrowser11grant__test8argument(b$30, 0), "value", raw);
            const _bind$103 = _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einner(_M0FP36vectie18moonfort_2dbrowser11grant__test8argument(b$30, 0), "oninput", (_cont_param$8) => {
              let _err;
              _L$2: {
                const _bind$104 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__32(_cont_param$8, b$30, _$11, _bind$102, _bind$101, _cont$30, _err_cont$30));
                let _bind$105;
                if (_bind$104.$tag === 1) {
                  const _ok = _bind$104;
                  _bind$105 = _ok._0;
                } else {
                  const _err$2 = _bind$104;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$105 === -1) {
                  return;
                } else {
                  const _Some = _bind$105;
                  const _payload = _Some;
                  _cont$30(_payload);
                  return;
                }
              }
              _err_cont$30(_err);
            }, _err_cont$30);
            let _bind$104;
            if (_bind$103.$tag === 1) {
              const _ok = _bind$103;
              _bind$104 = _ok._0;
            } else {
              return _bind$103;
            }
            if (_bind$104 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$104;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__32(_payload, b$30, _$11, _bind$102, _bind$101, _cont$30, _err_cont$30);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__28(undefined, b$30, _cont$30, _err_cont$30);
            continue _L;
          }
        }
        case 30: {
          const _State_30 = _state$2;
          const _err_cont$31 = _State_30._6;
          const _cont$31 = _State_30._5;
          const _bind$103 = _State_30._4;
          const _bind$104 = _State_30._3;
          const _$12 = _State_30._2;
          const b$31 = _State_30._1;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__29(_$12 + 1 | 0, b$31, _bind$104, _bind$103, _cont$31, _err_cont$31);
          continue _L;
        }
        case 31: {
          const _State_31 = _state$2;
          const _err_cont$32 = _State_31._6;
          const _cont$32 = _State_31._5;
          const _bind$105 = _State_31._4;
          const _bind$106 = _State_31._3;
          const _$13 = _State_31._2;
          const b$32 = _State_31._1;
          const _cont_param$8 = _State_31._0;
          const _bind$107 = _M0FPC15debug10assert__eqGsE(_cont_param$8, "", undefined, "grant_test/cases.mbt:67:5-67:30@vectie/moonfort-browser");
          if (_bind$107.$tag === 1) {
            const _ok = _bind$107;
            _ok._0;
          } else {
            return _bind$107;
          }
          const _bind$108 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b$32, (_cont_param$9) => {
            let _err;
            _L$2: {
              const _bind$109 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__30(_cont_param$9, b$32, _$13, _bind$106, _bind$105, _cont$32, _err_cont$32));
              let _bind$110;
              if (_bind$109.$tag === 1) {
                const _ok = _bind$109;
                _bind$110 = _ok._0;
              } else {
                const _err$2 = _bind$109;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$110 === -1) {
                return;
              } else {
                const _Some = _bind$110;
                const _payload = _Some;
                _cont$32(_payload);
                return;
              }
            }
            _err_cont$32(_err);
          }, _err_cont$32);
          let _bind$109;
          if (_bind$108.$tag === 1) {
            const _ok = _bind$108;
            _bind$109 = _ok._0;
          } else {
            return _bind$108;
          }
          if (_bind$109 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$109;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__30(_payload, b$32, _$13, _bind$106, _bind$105, _cont$32, _err_cont$32);
            continue _L;
          }
        }
        case 32: {
          const _State_32 = _state$2;
          const _err_cont$33 = _State_32._6;
          const _cont$33 = _State_32._5;
          const _bind$110 = _State_32._4;
          const _bind$111 = _State_32._3;
          const _$14 = _State_32._2;
          const b$33 = _State_32._1;
          const _bind$112 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$33, (_cont_param$9) => {
            let _err;
            _L$2: {
              const _bind$113 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__31(_cont_param$9, b$33, _$14, _bind$111, _bind$110, _cont$33, _err_cont$33));
              let _bind$114;
              if (_bind$113.$tag === 1) {
                const _ok = _bind$113;
                _bind$114 = _ok._0;
              } else {
                const _err$2 = _bind$113;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$114 === -1) {
                return;
              } else {
                const _Some = _bind$114;
                const _payload = _Some;
                _cont$33(_payload);
                return;
              }
            }
            _err_cont$33(_err);
          }, _err_cont$33);
          let _bind$113;
          if (_bind$112.$tag === 1) {
            const _ok = _bind$112;
            _bind$113 = _ok._0;
          } else {
            return _bind$112;
          }
          if (_bind$113 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$113;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__31(_payload, b$33, _$14, _bind$111, _bind$110, _cont$33, _err_cont$33);
            continue _L;
          }
        }
        case 33: {
          const _State_33 = _state$2;
          const _err_cont$34 = _State_33._3;
          const _cont$34 = _State_33._2;
          const b$34 = _State_33._1;
          let _bind_buf$4 = ["no quotes", "[]", "123", "null", "\"\\u0000\"", "\"\\ud800\""];
          let _bind_len$4 = 6;
          const _bind$114 = _bind_len$4;
          const _bind$115 = _bind_buf$4;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__29(0, b$34, _bind$114, _bind$115, _cont$34, _err_cont$34);
          continue _L;
        }
        case 34: {
          const _State_34 = _state$2;
          const _err_cont$35 = _State_34._4;
          const _cont$35 = _State_34._3;
          const inert = _State_34._2;
          const b$35 = _State_34._1;
          const _cont_param$9 = _State_34._0;
          const _bind$116 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$9, 0, _cont_param$9.length), 128, false, false);
          let _tmp$41;
          if (_bind$116.$tag === 1) {
            const _ok = _bind$116;
            _tmp$41 = _ok._0;
          } else {
            return _bind$116;
          }
          const _bind$117 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$41, inert, undefined, "grant_test/cases.mbt:61:3-61:45@vectie/moonfort-browser");
          if (_bind$117.$tag === 1) {
            const _ok = _bind$117;
            _ok._0;
          } else {
            return _bind$117;
          }
          const _p$63 = _M0FP36vectie18moonfort_2dbrowser3dom8children(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$35, "preview-json"));
          const _bind$118 = _M0FPB12assert__true(_p$63.len === 0, undefined, "grant_test/cases.mbt:62:3-62:57@vectie/moonfort-browser");
          if (_bind$118.$tag === 1) {
            const _ok = _bind$118;
            _ok._0;
          } else {
            return _bind$118;
          }
          const _bind$119 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$35, _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture(), (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$120 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__33(_cont_param$10, b$35, _cont$35, _err_cont$35));
              let _bind$121;
              if (_bind$120.$tag === 1) {
                const _ok = _bind$120;
                _bind$121 = _ok._0;
              } else {
                const _err$2 = _bind$120;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$121 === -1) {
                return;
              } else {
                const _Some = _bind$121;
                const _payload = _Some;
                _cont$35(_payload);
                return;
              }
            }
            _err_cont$35(_err);
          }, _err_cont$35);
          let _bind$120;
          if (_bind$119.$tag === 1) {
            const _ok = _bind$119;
            _bind$120 = _ok._0;
          } else {
            return _bind$119;
          }
          if (_bind$120 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$120;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__33(_payload, b$35, _cont$35, _err_cont$35);
            continue _L;
          }
        }
        case 35: {
          const _State_35 = _state$2;
          const _err_cont$36 = _State_35._4;
          const _cont$36 = _State_35._3;
          const inert$2 = _State_35._2;
          const b$36 = _State_35._1;
          const _cont_param$10 = _State_35._0;
          const _bind$121 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$10, 0, _cont_param$10.length), 128, false, false);
          let _tmp$42;
          if (_bind$121.$tag === 1) {
            const _ok = _bind$121;
            _tmp$42 = _ok._0;
          } else {
            return _bind$121;
          }
          const _bind$122 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$42, inert$2, undefined, "grant_test/cases.mbt:60:3-60:44@vectie/moonfort-browser");
          if (_bind$122.$tag === 1) {
            const _ok = _bind$122;
            _ok._0;
          } else {
            return _bind$122;
          }
          const _bind$123 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$36, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$124 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__34(_cont_param$11, b$36, inert$2, _cont$36, _err_cont$36));
              let _bind$125;
              if (_bind$124.$tag === 1) {
                const _ok = _bind$124;
                _bind$125 = _ok._0;
              } else {
                const _err$2 = _bind$124;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$125 === -1) {
                return;
              } else {
                const _Some = _bind$125;
                const _payload = _Some;
                _cont$36(_payload);
                return;
              }
            }
            _err_cont$36(_err);
          }, _err_cont$36);
          let _bind$124;
          if (_bind$123.$tag === 1) {
            const _ok = _bind$123;
            _bind$124 = _ok._0;
          } else {
            return _bind$123;
          }
          if (_bind$124 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$124;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__34(_payload, b$36, inert$2, _cont$36, _err_cont$36);
            continue _L;
          }
        }
        case 36: {
          const _State_36 = _state$2;
          const _err_cont$37 = _State_36._4;
          const _cont$37 = _State_36._3;
          const inert$3 = _State_36._2;
          const b$37 = _State_36._1;
          const _bind$125 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$37, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$126 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__35(_cont_param$11, b$37, inert$3, _cont$37, _err_cont$37));
              let _bind$127;
              if (_bind$126.$tag === 1) {
                const _ok = _bind$126;
                _bind$127 = _ok._0;
              } else {
                const _err$2 = _bind$126;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$127 === -1) {
                return;
              } else {
                const _Some = _bind$127;
                const _payload = _Some;
                _cont$37(_payload);
                return;
              }
            }
            _err_cont$37(_err);
          }, _err_cont$37);
          let _bind$126;
          if (_bind$125.$tag === 1) {
            const _ok = _bind$125;
            _bind$126 = _ok._0;
          } else {
            return _bind$125;
          }
          if (_bind$126 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$126;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__35(_payload, b$37, inert$3, _cont$37, _err_cont$37);
            continue _L;
          }
        }
        case 37: {
          const _State_37 = _state$2;
          const _err_cont$38 = _State_37._3;
          const _cont$38 = _State_37._2;
          const b$38 = _State_37._1;
          const _bind$127 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$38, "status", "read failure");
          if (_bind$127.$tag === 1) {
            const _ok = _bind$127;
            _ok._0;
          } else {
            return _bind$127;
          }
          const inert$4 = _M0FP36vectie18moonfort_2dbrowser11grant__test13args__fixture(new _M0TPB5ArrayGsE(["</script><img src=x onerror=\"throw 1\"><script>fetch(\"https://example.test\")</script>", "\\", "\t", "\r", "a b"], 5));
          const _bind$128 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$38, inert$4, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$129 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__36(_cont_param$11, b$38, inert$4, _cont$38, _err_cont$38));
              let _bind$130;
              if (_bind$129.$tag === 1) {
                const _ok = _bind$129;
                _bind$130 = _ok._0;
              } else {
                const _err$2 = _bind$129;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$130 === -1) {
                return;
              } else {
                const _Some = _bind$130;
                const _payload = _Some;
                _cont$38(_payload);
                return;
              }
            }
            _err_cont$38(_err);
          }, _err_cont$38);
          let _bind$129;
          if (_bind$128.$tag === 1) {
            const _ok = _bind$128;
            _bind$129 = _ok._0;
          } else {
            return _bind$128;
          }
          if (_bind$129 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$129;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__36(_payload, b$38, inert$4, _cont$38, _err_cont$38);
            continue _L;
          }
        }
        case 38: {
          const _State_38 = _state$2;
          const _err_cont$39 = _State_38._3;
          const _cont$39 = _State_38._2;
          const b$39 = _State_38._1;
          const _bind$130 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$39, "open", "onclick", (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$131 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__37(_cont_param$11, b$39, _cont$39, _err_cont$39));
              let _bind$132;
              if (_bind$131.$tag === 1) {
                const _ok = _bind$131;
                _bind$132 = _ok._0;
              } else {
                const _err$2 = _bind$131;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$132 === -1) {
                return;
              } else {
                const _Some = _bind$132;
                const _payload = _Some;
                _cont$39(_payload);
                return;
              }
            }
            _err_cont$39(_err);
          }, _err_cont$39);
          let _bind$131;
          if (_bind$130.$tag === 1) {
            const _ok = _bind$130;
            _bind$131 = _ok._0;
          } else {
            return _bind$130;
          }
          if (_bind$131 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$131;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__37(_payload, b$39, _cont$39, _err_cont$39);
            continue _L;
          }
        }
        case 39: {
          const _State_39 = _state$2;
          const _err_cont$40 = _State_39._3;
          const _cont$40 = _State_39._2;
          const b$40 = _State_39._1;
          const _bind$132 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$40, "status", "64 KiB");
          if (_bind$132.$tag === 1) {
            const _ok = _bind$132;
            _ok._0;
          } else {
            return _bind$132;
          }
          const _bind$133 = _M0FP36vectie18moonfort_2dbrowser11grant__test12pick_2einner(b$40, () => _M0FP36vectie18moonfort_2dbrowser7harness8rejected("synthetic read failure"), 2, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$134 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__38(_cont_param$11, b$40, _cont$40, _err_cont$40));
              let _bind$135;
              if (_bind$134.$tag === 1) {
                const _ok = _bind$134;
                _bind$135 = _ok._0;
              } else {
                const _err$2 = _bind$134;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$135 === -1) {
                return;
              } else {
                const _Some = _bind$135;
                const _payload = _Some;
                _cont$40(_payload);
                return;
              }
            }
            _err_cont$40(_err);
          }, _err_cont$40);
          let _bind$134;
          if (_bind$133.$tag === 1) {
            const _ok = _bind$133;
            _bind$134 = _ok._0;
          } else {
            return _bind$133;
          }
          if (_bind$134 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$134;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__38(_payload, b$40, _cont$40, _err_cont$40);
            continue _L;
          }
        }
        case 40: {
          const _State_40 = _state$2;
          const _err_cont$41 = _State_40._3;
          const _cont$41 = _State_40._2;
          const b$41 = _State_40._1;
          const _bind$135 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$41, "open", "onclick", (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$136 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__39(_cont_param$11, b$41, _cont$41, _err_cont$41));
              let _bind$137;
              if (_bind$136.$tag === 1) {
                const _ok = _bind$136;
                _bind$137 = _ok._0;
              } else {
                const _err$2 = _bind$136;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$137 === -1) {
                return;
              } else {
                const _Some = _bind$137;
                const _payload = _Some;
                _cont$41(_payload);
                return;
              }
            }
            _err_cont$41(_err);
          }, _err_cont$41);
          let _bind$136;
          if (_bind$135.$tag === 1) {
            const _ok = _bind$135;
            _bind$136 = _ok._0;
          } else {
            return _bind$135;
          }
          if (_bind$136 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$136;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__39(_payload, b$41, _cont$41, _err_cont$41);
            continue _L;
          }
        }
        case 41: {
          const _State_41 = _state$2;
          const _err_cont$42 = _State_41._3;
          const _cont$42 = _State_41._2;
          const b$42 = _State_41._1;
          const _bind$137 = _M0FP36vectie18moonfort_2dbrowser11grant__test12pick_2einner(b$42, () => $panic("Oversize read"), 65537, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$138 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__40(_cont_param$11, b$42, _cont$42, _err_cont$42));
              let _bind$139;
              if (_bind$138.$tag === 1) {
                const _ok = _bind$138;
                _bind$139 = _ok._0;
              } else {
                const _err$2 = _bind$138;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$139 === -1) {
                return;
              } else {
                const _Some = _bind$139;
                const _payload = _Some;
                _cont$42(_payload);
                return;
              }
            }
            _err_cont$42(_err);
          }, _err_cont$42);
          let _bind$138;
          if (_bind$137.$tag === 1) {
            const _ok = _bind$137;
            _bind$138 = _ok._0;
          } else {
            return _bind$137;
          }
          if (_bind$138 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$138;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__40(_payload, b$42, _cont$42, _err_cont$42);
            continue _L;
          }
        }
        case 42: {
          const _State_42 = _state$2;
          const _err_cont$43 = _State_42._3;
          const _cont$43 = _State_42._2;
          const b$43 = _State_42._1;
          const _p$64 = _M0FP36vectie18moonfort_2dbrowser3dom8children(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$43, "fields"));
          const _bind$139 = _M0FPB12assert__true(_p$64.len === 0, undefined, "grant_test/cases.mbt:47:3-47:51@vectie/moonfort-browser");
          if (_bind$139.$tag === 1) {
            const _ok = _bind$139;
            _ok._0;
          } else {
            return _bind$139;
          }
          const _bind$140 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b$43, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$141 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__41(_cont_param$11, b$43, _cont$43, _err_cont$43));
              let _bind$142;
              if (_bind$141.$tag === 1) {
                const _ok = _bind$141;
                _bind$142 = _ok._0;
              } else {
                const _err$2 = _bind$141;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$142 === -1) {
                return;
              } else {
                const _Some = _bind$142;
                const _payload = _Some;
                _cont$43(_payload);
                return;
              }
            }
            _err_cont$43(_err);
          }, _err_cont$43);
          let _bind$141;
          if (_bind$140.$tag === 1) {
            const _ok = _bind$140;
            _bind$141 = _ok._0;
          } else {
            return _bind$140;
          }
          if (_bind$141 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$141;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__41(_payload, b$43, _cont$43, _err_cont$43);
            continue _L;
          }
        }
        case 43: {
          const _State_43 = _state$2;
          const _err_cont$44 = _State_43._3;
          const _cont$44 = _State_43._2;
          const b$44 = _State_43._1;
          const _bind$142 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$44, "open", "onclick", (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$143 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__42(_cont_param$11, b$44, _cont$44, _err_cont$44));
              let _bind$144;
              if (_bind$143.$tag === 1) {
                const _ok = _bind$143;
                _bind$144 = _ok._0;
              } else {
                const _err$2 = _bind$143;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$144 === -1) {
                return;
              } else {
                const _Some = _bind$144;
                const _payload = _Some;
                _cont$44(_payload);
                return;
              }
            }
            _err_cont$44(_err);
          }, _err_cont$44);
          let _bind$143;
          if (_bind$142.$tag === 1) {
            const _ok = _bind$142;
            _bind$143 = _ok._0;
          } else {
            return _bind$142;
          }
          if (_bind$143 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$143;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__42(_payload, b$44, _cont$44, _err_cont$44);
            continue _L;
          }
        }
        case 44: {
          const _State_44 = _state$2;
          const _err_cont$45 = _State_44._3;
          const _cont$45 = _State_44._2;
          const b$45 = _State_44._1;
          const _bind$144 = _M0FP36vectie18moonfort_2dbrowser11grant__test12pick_2einner(b$45, () => {
            const _p$65 = "{";
            return _M0FP36vectie18moonfort_2dbrowser7harness8resolved(_p$65);
          }, 2, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$145 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__43(_cont_param$11, b$45, _cont$45, _err_cont$45));
              let _bind$146;
              if (_bind$145.$tag === 1) {
                const _ok = _bind$145;
                _bind$146 = _ok._0;
              } else {
                const _err$2 = _bind$145;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$146 === -1) {
                return;
              } else {
                const _Some = _bind$146;
                const _payload = _Some;
                _cont$45(_payload);
                return;
              }
            }
            _err_cont$45(_err);
          }, _err_cont$45);
          let _bind$145;
          if (_bind$144.$tag === 1) {
            const _ok = _bind$144;
            _bind$145 = _ok._0;
          } else {
            return _bind$144;
          }
          if (_bind$145 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$145;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__43(_payload, b$45, _cont$45, _err_cont$45);
            continue _L;
          }
        }
        case 45: {
          const _State_45 = _state$2;
          const _err_cont$46 = _State_45._3;
          const _cont$46 = _State_45._2;
          const b$46 = _State_45._1;
          const _bind$146 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$46, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$147 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__44(_cont_param$11, b$46, _cont$46, _err_cont$46));
              let _bind$148;
              if (_bind$147.$tag === 1) {
                const _ok = _bind$147;
                _bind$148 = _ok._0;
              } else {
                const _err$2 = _bind$147;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$148 === -1) {
                return;
              } else {
                const _Some = _bind$148;
                const _payload = _Some;
                _cont$46(_payload);
                return;
              }
            }
            _err_cont$46(_err);
          }, _err_cont$46);
          let _bind$147;
          if (_bind$146.$tag === 1) {
            const _ok = _bind$146;
            _bind$147 = _ok._0;
          } else {
            return _bind$146;
          }
          if (_bind$147 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$147;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__44(_payload, b$46, _cont$46, _err_cont$46);
            continue _L;
          }
        }
        case 46: {
          const _$42$for_46 = _state$2;
          const _err_cont$47 = _$42$for_46._5;
          const _cont$47 = _$42$for_46._4;
          const _bind$148 = _$42$for_46._3;
          const _bind$149 = _$42$for_46._2;
          const b$47 = _$42$for_46._1;
          const _$15 = _$42$for_46._0;
          if (_$15 < _bind$149) {
            const cancel = _bind$148[_$15];
            const _bind$150 = _M0FP36vectie18moonfort_2dbrowser7harness8deferred();
            const _promise = _bind$150._0;
            const _resolve = _bind$150._1;
            const _bind$151 = _M0FP36vectie18moonfort_2dbrowser11grant__test12pick_2einner(b$47, () => _promise, 2, (_cont_param$11) => {
              let _err;
              _L$2: {
                const _bind$152 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__50(_cont_param$11, b$47, cancel, _resolve, _$15, _bind$149, _bind$148, _cont$47, _err_cont$47));
                let _bind$153;
                if (_bind$152.$tag === 1) {
                  const _ok = _bind$152;
                  _bind$153 = _ok._0;
                } else {
                  const _err$2 = _bind$152;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$153 === -1) {
                  return;
                } else {
                  const _Some = _bind$153;
                  const _payload = _Some;
                  _cont$47(_payload);
                  return;
                }
              }
              _err_cont$47(_err);
            }, _err_cont$47);
            let _bind$152;
            if (_bind$151.$tag === 1) {
              const _ok = _bind$151;
              _bind$152 = _ok._0;
            } else {
              return _bind$151;
            }
            if (_bind$152 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$152;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__50(_payload, b$47, cancel, _resolve, _$15, _bind$149, _bind$148, _cont$47, _err_cont$47);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__45(undefined, b$47, _cont$47, _err_cont$47);
            continue _L;
          }
        }
        case 47: {
          const _State_47 = _state$2;
          const _err_cont$48 = _State_47._6;
          const _cont$48 = _State_47._5;
          const _bind$150 = _State_47._4;
          const _bind$151 = _State_47._3;
          const _$16 = _State_47._2;
          const b$48 = _State_47._1;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__46(_$16 + 1 | 0, b$48, _bind$151, _bind$150, _cont$48, _err_cont$48);
          continue _L;
        }
        case 48: {
          const _State_48 = _state$2;
          const _err_cont$49 = _State_48._7;
          const _cont$49 = _State_48._6;
          const _bind$152 = _State_48._5;
          const _bind$153 = _State_48._4;
          const _$17 = _State_48._3;
          const cancel = _State_48._2;
          const b$49 = _State_48._1;
          if (cancel) {
            const _p$65 = _M0FP36vectie18moonfort_2dbrowser3dom8children(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$49, "fields"));
            const _bind$154 = _M0FPB12assert__true(_p$65.len === 0, undefined, "grant_test/cases.mbt:38:7-38:55@vectie/moonfort-browser");
            if (_bind$154.$tag === 1) {
              const _ok = _bind$154;
              _ok._0;
            } else {
              return _bind$154;
            }
            const _bind$155 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b$49, (_cont_param$11) => {
              let _err;
              _L$2: {
                const _bind$156 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__47(_cont_param$11, b$49, _$17, _bind$153, _bind$152, _cont$49, _err_cont$49));
                let _bind$157;
                if (_bind$156.$tag === 1) {
                  const _ok = _bind$156;
                  _bind$157 = _ok._0;
                } else {
                  const _err$2 = _bind$156;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$157 === -1) {
                  return;
                } else {
                  const _Some = _bind$157;
                  const _payload = _Some;
                  _cont$49(_payload);
                  return;
                }
              }
              _err_cont$49(_err);
            }, _err_cont$49);
            let _bind$156;
            if (_bind$155.$tag === 1) {
              const _ok = _bind$155;
              _bind$156 = _ok._0;
            } else {
              return _bind$155;
            }
            if (_bind$156 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$156;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__47(_payload, b$49, _$17, _bind$153, _bind$152, _cont$49, _err_cont$49);
              continue _L;
            }
          } else {
            const _bind$154 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5value(_M0FP36vectie18moonfort_2dbrowser11grant__test5input(b$49, "workspace_id")), "newest", undefined, "grant_test/cases.mbt:41:7-41:59@vectie/moonfort-browser");
            if (_bind$154.$tag === 1) {
              const _ok = _bind$154;
              _ok._0;
            } else {
              return _bind$154;
            }
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__47(undefined, b$49, _$17, _bind$153, _bind$152, _cont$49, _err_cont$49);
            continue _L;
          }
        }
        case 49: {
          const _State_49 = _state$2;
          const _err_cont$50 = _State_49._9;
          const _cont$50 = _State_49._8;
          const _bind$154 = _State_49._7;
          const _bind$155 = _State_49._6;
          const _$18 = _State_49._5;
          const pending = _State_49._4;
          const resolve = _State_49._3;
          const cancel$2 = _State_49._2;
          const b$50 = _State_49._1;
          const _p$65 = _M0MPC14json4Json17stringify_2einner(_M0FP36vectie18moonfort_2dbrowser11grant__test7fixture(), false, 0, undefined);
          resolve(_p$65);
          const _bind$156 = _M0FP36vectie18moonfort_2dbrowser3dom4wait(pending, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$157 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__48(_cont_param$11, b$50, cancel$2, _$18, _bind$155, _bind$154, _cont$50, _err_cont$50));
              let _bind$158;
              if (_bind$157.$tag === 1) {
                const _ok = _bind$157;
                _bind$158 = _ok._0;
              } else {
                const _err$2 = _bind$157;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$158 === -1) {
                return;
              } else {
                const _Some = _bind$158;
                const _payload = _Some;
                _cont$50(_payload);
                return;
              }
            }
            _err_cont$50(_err);
          }, _err_cont$50);
          let _tmp$43;
          if (_bind$156.$tag === 1) {
            const _ok = _bind$156;
            _tmp$43 = _ok._0;
          } else {
            return _bind$156;
          }
          const _tmp$44 = _tmp$43;
          if (_tmp$44.$tag === 1) {
            const _Some = _tmp$44;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__48(_payload, b$50, cancel$2, _$18, _bind$155, _bind$154, _cont$50, _err_cont$50);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          }
        }
        case 50: {
          const _State_50 = _state$2;
          const _err_cont$51 = _State_50._8;
          const _cont$51 = _State_50._7;
          const _bind$157 = _State_50._6;
          const _bind$158 = _State_50._5;
          const _$19 = _State_50._4;
          const resolve$2 = _State_50._3;
          const cancel$3 = _State_50._2;
          const b$51 = _State_50._1;
          const pending$2 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13start_2einner(b$51, "open", "onclick");
          if (cancel$3) {
            const _bind$159 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$51, "cancel", "onclick", (_cont_param$11) => {
              let _err;
              _L$2: {
                const _bind$160 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__49(_cont_param$11, b$51, cancel$3, resolve$2, pending$2, _$19, _bind$158, _bind$157, _cont$51, _err_cont$51));
                let _bind$161;
                if (_bind$160.$tag === 1) {
                  const _ok = _bind$160;
                  _bind$161 = _ok._0;
                } else {
                  const _err$2 = _bind$160;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$161 === -1) {
                  return;
                } else {
                  const _Some = _bind$161;
                  const _payload = _Some;
                  _cont$51(_payload);
                  return;
                }
              }
              _err_cont$51(_err);
            }, _err_cont$51);
            let _bind$160;
            if (_bind$159.$tag === 1) {
              const _ok = _bind$159;
              _bind$160 = _ok._0;
            } else {
              return _bind$159;
            }
            if (_bind$160 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$160;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__49(_payload, b$51, cancel$3, resolve$2, pending$2, _$19, _bind$158, _bind$157, _cont$51, _err_cont$51);
              continue _L;
            }
          } else {
            const _p$66 = "newest";
            const _bind$159 = [{ _0: "workspace_id", _1: new _M0DTPC14json4Json6String(_p$66) }];
            const _p$67 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$159, 0, 1), undefined);
            const _bind$160 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$51, _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(new _M0DTPC14json4Json6Object(_p$67)), (_cont_param$11) => {
              let _err;
              _L$2: {
                const _bind$161 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__49(_cont_param$11, b$51, cancel$3, resolve$2, pending$2, _$19, _bind$158, _bind$157, _cont$51, _err_cont$51));
                let _bind$162;
                if (_bind$161.$tag === 1) {
                  const _ok = _bind$161;
                  _bind$162 = _ok._0;
                } else {
                  const _err$2 = _bind$161;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$162 === -1) {
                  return;
                } else {
                  const _Some = _bind$162;
                  const _payload = _Some;
                  _cont$51(_payload);
                  return;
                }
              }
              _err_cont$51(_err);
            }, _err_cont$51);
            let _bind$161;
            if (_bind$160.$tag === 1) {
              const _ok = _bind$160;
              _bind$161 = _ok._0;
            } else {
              return _bind$160;
            }
            if (_bind$161 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$161;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__49(_payload, b$51, cancel$3, resolve$2, pending$2, _$19, _bind$158, _bind$157, _cont$51, _err_cont$51);
              continue _L;
            }
          }
        }
        case 51: {
          const _State_51 = _state$2;
          const _err_cont$52 = _State_51._3;
          const _cont$52 = _State_51._2;
          const b$52 = _State_51._1;
          let _bind_buf$5 = [true, false];
          let _bind_len$5 = 2;
          const _bind$159 = _bind_len$5;
          const _bind$160 = _bind_buf$5;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__46(0, b$52, _bind$159, _bind$160, _cont$52, _err_cont$52);
          continue _L;
        }
        case 52: {
          const _$42$for_52 = _state$2;
          const _err_cont$53 = _$42$for_52._4;
          const _cont$53 = _$42$for_52._3;
          const _bind$161 = _$42$for_52._2;
          const b$53 = _$42$for_52._1;
          const _$20 = _$42$for_52._0;
          if (_$20 < _bind$161) {
            const _bind$162 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$53, "cancel", "onclick", (_cont_param$11) => {
              let _err;
              _L$2: {
                const _bind$163 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__54(_cont_param$11, b$53, _$20, _bind$161, _cont$53, _err_cont$53));
                let _bind$164;
                if (_bind$163.$tag === 1) {
                  const _ok = _bind$163;
                  _bind$164 = _ok._0;
                } else {
                  const _err$2 = _bind$163;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$164 === -1) {
                  return;
                } else {
                  const _Some = _bind$164;
                  const _payload = _Some;
                  _cont$53(_payload);
                  return;
                }
              }
              _err_cont$53(_err);
            }, _err_cont$53);
            let _bind$163;
            if (_bind$162.$tag === 1) {
              const _ok = _bind$162;
              _bind$163 = _ok._0;
            } else {
              return _bind$162;
            }
            if (_bind$163 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$163;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__54(_payload, b$53, _$20, _bind$161, _cont$53, _err_cont$53);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__51(undefined, b$53, _cont$53, _err_cont$53);
            continue _L;
          }
        }
        case 53: {
          const _State_53 = _state$2;
          const _err_cont$54 = _State_53._5;
          const _cont$54 = _State_53._4;
          const _bind$162 = _State_53._3;
          const _$21 = _State_53._2;
          const b$54 = _State_53._1;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__52(_$21 + 1 | 0, b$54, _bind$162, _cont$54, _err_cont$54);
          continue _L;
        }
        case 54: {
          const _State_54 = _state$2;
          const _err_cont$55 = _State_54._5;
          const _cont$55 = _State_54._4;
          const _bind$163 = _State_54._3;
          const _$22 = _State_54._2;
          const b$55 = _State_54._1;
          let _tmp$45;
          const _p$66 = _M0FP36vectie18moonfort_2dbrowser3dom8children(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$55, "fields"));
          if (_p$66.len === 0) {
            let _tmp$46;
            const _p$67 = _M0FP36vectie18moonfort_2dbrowser3dom8children(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$55, "arguments"));
            if (_p$67.len === 0) {
              _tmp$46 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser7content(b$55, "authority") === "" && (_M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b$55, "editor") && _M0FP36vectie18moonfort_2dbrowser3dom5value(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$55, "template-file")) === "");
            } else {
              _tmp$46 = false;
            }
            _tmp$45 = _tmp$46;
          } else {
            _tmp$45 = false;
          }
          const _bind$164 = _M0FPB12assert__true(_tmp$45, undefined, "grant_test/cases.mbt:17:5-23:6@vectie/moonfort-browser");
          if (_bind$164.$tag === 1) {
            const _ok = _bind$164;
            _ok._0;
          } else {
            return _bind$164;
          }
          const _bind$165 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b$55, (_cont_param$11) => {
            let _err;
            _L$2: {
              const _bind$166 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__53(_cont_param$11, b$55, _$22, _bind$163, _cont$55, _err_cont$55));
              let _bind$167;
              if (_bind$166.$tag === 1) {
                const _ok = _bind$166;
                _bind$167 = _ok._0;
              } else {
                const _err$2 = _bind$166;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$167 === -1) {
                return;
              } else {
                const _Some = _bind$167;
                const _payload = _Some;
                _cont$55(_payload);
                return;
              }
            }
            _err_cont$55(_err);
          }, _err_cont$55);
          let _bind$166;
          if (_bind$165.$tag === 1) {
            const _ok = _bind$165;
            _bind$166 = _ok._0;
          } else {
            return _bind$165;
          }
          if (_bind$166 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$166;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__53(_payload, b$55, _$22, _bind$163, _cont$55, _err_cont$55);
            continue _L;
          }
        }
        case 55: {
          const _State_55 = _state$2;
          const _err_cont$56 = _State_55._4;
          const _cont$56 = _State_55._3;
          const empty = _State_55._2;
          const b$56 = _State_55._1;
          const _cont_param$11 = _State_55._0;
          const _bind$167 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$11, 0, _cont_param$11.length), 128, false, false);
          let _tmp$46;
          if (_bind$167.$tag === 1) {
            const _ok = _bind$167;
            _tmp$46 = _ok._0;
          } else {
            return _bind$167;
          }
          const _bind$168 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$46, empty, undefined, "grant_test/cases.mbt:14:3-14:44@vectie/moonfort-browser");
          if (_bind$168.$tag === 1) {
            const _ok = _bind$168;
            _ok._0;
          } else {
            return _bind$168;
          }
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS64510_2afor__52(0, b$56, 2, _cont$56, _err_cont$56);
          continue _L;
        }
        case 56: {
          const _State_56 = _state$2;
          const _err_cont$57 = _State_56._4;
          const _cont$57 = _State_56._3;
          const empty$2 = _State_56._2;
          const b$57 = _State_56._1;
          let _tmp$47;
          const _p$67 = _M0FP36vectie18moonfort_2dbrowser3dom8children(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$57, "arguments"));
          if (_p$67.len === 0) {
            _tmp$47 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b$57, "download") && _M0MP36vectie18moonfort_2dbrowser7harness7Browser7content(b$57, "preview-json") === "";
          } else {
            _tmp$47 = false;
          }
          const _bind$169 = _M0FPB12assert__true(_tmp$47, undefined, "grant_test/cases.mbt:9:3-13:4@vectie/moonfort-browser");
          if (_bind$169.$tag === 1) {
            const _ok = _bind$169;
            _ok._0;
          } else {
            return _bind$169;
          }
          const _bind$170 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$57, (_cont_param$12) => {
            let _err;
            _L$2: {
              const _bind$171 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__55(_cont_param$12, b$57, empty$2, _cont$57, _err_cont$57));
              let _bind$172;
              if (_bind$171.$tag === 1) {
                const _ok = _bind$171;
                _bind$172 = _ok._0;
              } else {
                const _err$2 = _bind$171;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$172 === -1) {
                return;
              } else {
                const _Some = _bind$172;
                const _payload = _Some;
                _cont$57(_payload);
                return;
              }
            }
            _err_cont$57(_err);
          }, _err_cont$57);
          let _bind$171;
          if (_bind$170.$tag === 1) {
            const _ok = _bind$170;
            _bind$171 = _ok._0;
          } else {
            return _bind$170;
          }
          if (_bind$171 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$171;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__55(_payload, b$57, empty$2, _cont$57, _err_cont$57);
            continue _L;
          }
        }
        case 57: {
          const _State_57 = _state$2;
          const _err_cont$58 = _State_57._4;
          const _cont$58 = _State_57._3;
          const empty$3 = _State_57._2;
          const b$58 = _State_57._1;
          const _bind$172 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$58, "reset", "onclick", (_cont_param$12) => {
            let _err;
            _L$2: {
              const _bind$173 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__56(_cont_param$12, b$58, empty$3, _cont$58, _err_cont$58));
              let _bind$174;
              if (_bind$173.$tag === 1) {
                const _ok = _bind$173;
                _bind$174 = _ok._0;
              } else {
                const _err$2 = _bind$173;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$174 === -1) {
                return;
              } else {
                const _Some = _bind$174;
                const _payload = _Some;
                _cont$58(_payload);
                return;
              }
            }
            _err_cont$58(_err);
          }, _err_cont$58);
          let _bind$173;
          if (_bind$172.$tag === 1) {
            const _ok = _bind$172;
            _bind$173 = _ok._0;
          } else {
            return _bind$172;
          }
          if (_bind$173 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$173;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__56(_payload, b$58, empty$3, _cont$58, _err_cont$58);
            continue _L;
          }
        }
        case 58: {
          const _State_58 = _state$2;
          const _err_cont$59 = _State_58._4;
          const _cont$59 = _State_58._3;
          const empty$4 = _State_58._2;
          const b$59 = _State_58._1;
          const _bind$174 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$59, (_cont_param$12) => {
            let _err;
            _L$2: {
              const _bind$175 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__57(_cont_param$12, b$59, empty$4, _cont$59, _err_cont$59));
              let _bind$176;
              if (_bind$175.$tag === 1) {
                const _ok = _bind$175;
                _bind$176 = _ok._0;
              } else {
                const _err$2 = _bind$175;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$176 === -1) {
                return;
              } else {
                const _Some = _bind$176;
                const _payload = _Some;
                _cont$59(_payload);
                return;
              }
            }
            _err_cont$59(_err);
          }, _err_cont$59);
          let _bind$175;
          if (_bind$174.$tag === 1) {
            const _ok = _bind$174;
            _bind$175 = _ok._0;
          } else {
            return _bind$174;
          }
          if (_bind$175 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$175;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__57(_payload, b$59, empty$4, _cont$59, _err_cont$59);
            continue _L;
          }
        }
        case 59: {
          const _State_59 = _state$2;
          const _err_cont$60 = _State_59._4;
          const _cont$60 = _State_59._3;
          const empty$5 = _State_59._2;
          const b$60 = _State_59._1;
          const _bind$176 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$60, "workspace_id", "changed", (_cont_param$12) => {
            let _err;
            _L$2: {
              const _bind$177 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__58(_cont_param$12, b$60, empty$5, _cont$60, _err_cont$60));
              let _bind$178;
              if (_bind$177.$tag === 1) {
                const _ok = _bind$177;
                _bind$178 = _ok._0;
              } else {
                const _err$2 = _bind$177;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$178 === -1) {
                return;
              } else {
                const _Some = _bind$178;
                const _payload = _Some;
                _cont$60(_payload);
                return;
              }
            }
            _err_cont$60(_err);
          }, _err_cont$60);
          let _bind$177;
          if (_bind$176.$tag === 1) {
            const _ok = _bind$176;
            _bind$177 = _ok._0;
          } else {
            return _bind$176;
          }
          if (_bind$177 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$177;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__58(_payload, b$60, empty$5, _cont$60, _err_cont$60);
            continue _L;
          }
        }
        default: {
          const _State_60 = _state$2;
          const _err_cont$61 = _State_60._4;
          const _cont$61 = _State_60._3;
          const empty$6 = _State_60._2;
          const b$61 = _State_60._1;
          const _bind$178 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$61, "add-argument", "onclick", (_cont_param$12) => {
            let _err;
            _L$2: {
              const _bind$179 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__59(_cont_param$12, b$61, empty$6, _cont$61, _err_cont$61));
              let _bind$180;
              if (_bind$179.$tag === 1) {
                const _ok = _bind$179;
                _bind$180 = _ok._0;
              } else {
                const _err$2 = _bind$179;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$180 === -1) {
                return;
              } else {
                const _Some = _bind$180;
                const _payload = _Some;
                _cont$61(_payload);
                return;
              }
            }
            _err_cont$61(_err);
          }, _err_cont$61);
          let _bind$179;
          if (_bind$178.$tag === 1) {
            const _ok = _bind$178;
            _bind$179 = _ok._0;
          } else {
            return _bind$178;
          }
          if (_bind$179 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$179;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__59(_payload, b$61, empty$6, _cont$61, _err_cont$61);
            continue _L;
          }
        }
      }
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__cases(b, _cont, _err_cont) {
    const empty = _M0FP36vectie18moonfort_2dbrowser11grant__test13args__fixture(new _M0TPB5ArrayGsE([], 0));
    const _bind$3 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b, empty, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__60(_cont_param, b, empty, _cont, _err_cont));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    if (_bind$4 === -1) {
      return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
    } else {
      const _Some = _bind$4;
      const _payload = _Some;
      return _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__casesN16_2aasync__driverS4397(new _M0DTP36vectie18moonfort_2dbrowser11grant__test58_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2eedge__casesL5StateS6459State__60(_payload, b, empty, _cont, _err_cont));
    }
  }
  function _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const b = _State_0._1;
          const _bind$3 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser6finish(b);
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_M0FPB7printlnGsE("PASS: offline grant page validation, editor actions, CSP, downloads and stale-read controls"));
        }
        case 1: {
          const _State_1 = _state$2;
          const _err_cont = _State_1._3;
          const _cont = _State_1._2;
          const b$2 = _State_1._1;
          const _p = _M0FP36vectie18moonfort_2dbrowser7harness4argv(2);
          const _p$2 = "";
          if (!(_p === _p$2)) {
            const _bind$4 = _M0FP36vectie18moonfort_2dbrowser11grant__test14native__checks(b$2, _M0FP36vectie18moonfort_2dbrowser7harness4argv(2), (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$5 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__0(_cont_param, b$2));
                let _bind$6;
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _bind$6 = _ok._0;
                } else {
                  const _err$2 = _bind$5;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$6 === -1) {
                  return;
                } else {
                  const _Some = _bind$6;
                  const _payload = _Some;
                  _cont(_payload);
                  return;
                }
              }
              _err_cont(_err);
            }, _err_cont);
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              return _bind$4;
            }
            if (_bind$5 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__0(_payload, b$2);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__0(undefined, b$2);
            continue _L;
          }
        }
        case 2: {
          const _State_2 = _state$2;
          const _err_cont$2 = _State_2._3;
          const _cont$2 = _State_2._2;
          const b$3 = _State_2._1;
          const _bind$4 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$3, "status", "expired");
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP36vectie18moonfort_2dbrowser11grant__test11edge__cases(b$3, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__1(_cont_param, b$3, _cont$2, _err_cont$2));
              let _bind$7;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _bind$7 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$7 === -1) {
                return;
              } else {
                const _Some = _bind$7;
                const _payload = _Some;
                _cont$2(_payload);
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _bind$6;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _bind$6 = _ok._0;
          } else {
            return _bind$5;
          }
          if (_bind$6 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$6;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__1(_payload, b$3, _cont$2, _err_cont$2);
            continue _L;
          }
        }
        case 3: {
          const _State_3 = _state$2;
          const _err_cont$3 = _State_3._3;
          const _cont$3 = _State_3._2;
          const b$4 = _State_3._1;
          _M0FP36vectie18moonfort_2dbrowser11grant__test3now.val = _M0FP36vectie18moonfort_2dbrowser11grant__test3now.val + 2;
          const _bind$7 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b$4, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__2(_cont_param, b$4, _cont$3, _err_cont$3));
              let _bind$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _bind$9 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$9 === -1) {
                return;
              } else {
                const _Some = _bind$9;
                const _payload = _Some;
                _cont$3(_payload);
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _bind$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _bind$8 = _ok._0;
          } else {
            return _bind$7;
          }
          if (_bind$8 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$8;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__2(_payload, b$4, _cont$3, _err_cont$3);
            continue _L;
          }
        }
        case 4: {
          const _State_4 = _state$2;
          const _err_cont$4 = _State_4._3;
          const _cont$4 = _State_4._2;
          const b$5 = _State_4._1;
          const _bind$9 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$5, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$10 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__3(_cont_param, b$5, _cont$4, _err_cont$4));
              let _bind$11;
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                _bind$11 = _ok._0;
              } else {
                const _err$2 = _bind$10;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$11 === -1) {
                return;
              } else {
                const _Some = _bind$11;
                const _payload = _Some;
                _cont$4(_payload);
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _bind$10;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _bind$10 = _ok._0;
          } else {
            return _bind$9;
          }
          if (_bind$10 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$10;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__3(_payload, b$5, _cont$4, _err_cont$4);
            continue _L;
          }
        }
        case 5: {
          const _State_5 = _state$2;
          const _err_cont$5 = _State_5._3;
          const _cont$5 = _State_5._2;
          const b$6 = _State_5._1;
          const _bind$11 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$6, "status", "stale");
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _ok._0;
          } else {
            return _bind$11;
          }
          const _p$3 = _M0MPC15int645Int6418to__string_2einner(BigInt.asUintN(64, $i64_trunc_f64(_M0FP36vectie18moonfort_2dbrowser11grant__test3now.val) + 1n), 10);
          const _bind$12 = [{ _0: "expires_at_ms", _1: new _M0DTPC14json4Json6String(_p$3) }];
          const _p$4 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$12, 0, 1), undefined);
          const _bind$13 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$6, _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(new _M0DTPC14json4Json6Object(_p$4)), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$14 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__4(_cont_param, b$6, _cont$5, _err_cont$5));
              let _bind$15;
              if (_bind$14.$tag === 1) {
                const _ok = _bind$14;
                _bind$15 = _ok._0;
              } else {
                const _err$2 = _bind$14;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$15 === -1) {
                return;
              } else {
                const _Some = _bind$15;
                const _payload = _Some;
                _cont$5(_payload);
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _bind$14;
          if (_bind$13.$tag === 1) {
            const _ok = _bind$13;
            _bind$14 = _ok._0;
          } else {
            return _bind$13;
          }
          if (_bind$14 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$14;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__4(_payload, b$6, _cont$5, _err_cont$5);
            continue _L;
          }
        }
        case 6: {
          const _State_6 = _state$2;
          const _err_cont$6 = _State_6._3;
          const _cont$6 = _State_6._2;
          const b$7 = _State_6._1;
          _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(_M0FP36vectie18moonfort_2dbrowser11grant__test5input(b$7, "request_id"), "value", "unannounced-change");
          const _bind$15 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b$7, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$16 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__5(_cont_param, b$7, _cont$6, _err_cont$6));
              let _bind$17;
              if (_bind$16.$tag === 1) {
                const _ok = _bind$16;
                _bind$17 = _ok._0;
              } else {
                const _err$2 = _bind$16;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$17 === -1) {
                return;
              } else {
                const _Some = _bind$17;
                const _payload = _Some;
                _cont$6(_payload);
                return;
              }
            }
            _err_cont$6(_err);
          }, _err_cont$6);
          let _bind$16;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            _bind$16 = _ok._0;
          } else {
            return _bind$15;
          }
          if (_bind$16 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$16;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__5(_payload, b$7, _cont$6, _err_cont$6);
            continue _L;
          }
        }
        case 7: {
          const _State_7 = _state$2;
          const _err_cont$7 = _State_7._3;
          const _cont$7 = _State_7._2;
          const b$8 = _State_7._1;
          const _bind$17 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$8, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$18 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__6(_cont_param, b$8, _cont$7, _err_cont$7));
              let _bind$19;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                _bind$19 = _ok._0;
              } else {
                const _err$2 = _bind$18;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$19 === -1) {
                return;
              } else {
                const _Some = _bind$19;
                const _payload = _Some;
                _cont$7(_payload);
                return;
              }
            }
            _err_cont$7(_err);
          }, _err_cont$7);
          let _bind$18;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            _bind$18 = _ok._0;
          } else {
            return _bind$17;
          }
          if (_bind$18 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$18;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__6(_payload, b$8, _cont$7, _err_cont$7);
            continue _L;
          }
        }
        case 8: {
          const _State_8 = _state$2;
          const _err_cont$8 = _State_8._3;
          const _cont$8 = _State_8._2;
          const b$9 = _State_8._1;
          const _bind$19 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moonfort_2dbrowser7harness7Browser7content(b$9, "preview-json"), "", undefined, "grant_test/main.mbt:289:3-289:43@vectie/moonfort-browser");
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            _ok._0;
          } else {
            return _bind$19;
          }
          const _bind$20 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b$9, (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$21 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__7(_cont_param, b$9, _cont$8, _err_cont$8));
              let _bind$22;
              if (_bind$21.$tag === 1) {
                const _ok = _bind$21;
                _bind$22 = _ok._0;
              } else {
                const _err$2 = _bind$21;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$22 === -1) {
                return;
              } else {
                const _Some = _bind$22;
                const _payload = _Some;
                _cont$8(_payload);
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _bind$21;
          if (_bind$20.$tag === 1) {
            const _ok = _bind$20;
            _bind$21 = _ok._0;
          } else {
            return _bind$20;
          }
          if (_bind$21 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$21;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__7(_payload, b$9, _cont$8, _err_cont$8);
            continue _L;
          }
        }
        case 9: {
          const _State_9 = _state$2;
          const _err_cont$9 = _State_9._5;
          const _cont$9 = _State_9._4;
          const limits = _State_9._3;
          const baseline = _State_9._2;
          const b$10 = _State_9._1;
          const _cont_param = _State_9._0;
          const _bind$22 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param, 0, _cont_param.length), 128, false, false);
          let _tmp$3;
          if (_bind$22.$tag === 1) {
            const _ok = _bind$22;
            _tmp$3 = _ok._0;
          } else {
            return _bind$22;
          }
          const edited = _M0FP36vectie18moonfort_2dbrowser3dom3get(_tmp$3, "grant");
          const _bind$23 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5field(edited, "expires_at_ms"), "9223372036854775807", undefined, "grant_test/main.mbt:274:3-274:67@vectie/moonfort-browser");
          if (_bind$23.$tag === 1) {
            const _ok = _bind$23;
            _ok._0;
          } else {
            return _bind$23;
          }
          const _bind$24 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5field(edited, "workspace_id"), "other-workspace", undefined, "grant_test/main.mbt:275:3-275:62@vectie/moonfort-browser");
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _ok._0;
          } else {
            return _bind$24;
          }
          const _bind$25 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5field(edited, "working_directory"), "src/check", undefined, "grant_test/main.mbt:276:3-276:61@vectie/moonfort-browser");
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _ok._0;
          } else {
            return _bind$25;
          }
          const _bind$26 = limits.len;
          const _bind$27 = limits.buf;
          let _tmp$4 = 0;
          while (true) {
            const _ = _tmp$4;
            if (_ < _bind$26) {
              const key = _bind$27[_];
              const _tmp$5 = _M0FP36vectie18moonfort_2dbrowser3dom3get(_M0FP36vectie18moonfort_2dbrowser3dom3get(edited, "limits"), key);
              const _p$5 = undefined;
              const _bind$28 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$5, new _M0DTPC14json4Json6Number(42, _p$5), undefined, "grant_test/main.mbt:278:5-278:51@vectie/moonfort-browser");
              if (_bind$28.$tag === 1) {
                const _ok = _bind$28;
                _ok._0;
              } else {
                return _bind$28;
              }
              _tmp$4 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let _bind_buf = ["backend", "backend_config_id", "enforcement_requirement", "network", "allowed_egress", "allowed_commands"];
          let _bind_len = 6;
          const _bind$28 = _bind_len;
          const _bind$29 = _bind_buf;
          let _tmp$5 = 0;
          while (true) {
            const _ = _tmp$5;
            if (_ < _bind$28) {
              const key = _bind$29[_];
              const _bind$30 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_M0FP36vectie18moonfort_2dbrowser3dom3get(edited, key), _M0FP36vectie18moonfort_2dbrowser3dom3get(_M0FP36vectie18moonfort_2dbrowser3dom3get(baseline, "grant"), key), undefined, "grant_test/main.mbt:285:5-285:66@vectie/moonfort-browser");
              if (_bind$30.$tag === 1) {
                const _ok = _bind$30;
                _ok._0;
              } else {
                return _bind$30;
              }
              _tmp$5 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$30 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$10, "authority", "AllowDegraded");
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _ok._0;
          } else {
            return _bind$30;
          }
          const _bind$31 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$10, "workspace_id", "demo", (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$32 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__8(_cont_param$2, b$10, _cont$9, _err_cont$9));
              let _bind$33;
              if (_bind$32.$tag === 1) {
                const _ok = _bind$32;
                _bind$33 = _ok._0;
              } else {
                const _err$2 = _bind$32;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$33 === -1) {
                return;
              } else {
                const _Some = _bind$33;
                const _payload = _Some;
                _cont$9(_payload);
                return;
              }
            }
            _err_cont$9(_err);
          }, _err_cont$9);
          let _bind$32;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _bind$32 = _ok._0;
          } else {
            return _bind$31;
          }
          if (_bind$32 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$32;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__8(_payload, b$10, _cont$9, _err_cont$9);
            continue _L;
          }
        }
        case 10: {
          const _State_10 = _state$2;
          const _err_cont$10 = _State_10._5;
          const _cont$10 = _State_10._4;
          const limits$2 = _State_10._3;
          const baseline$2 = _State_10._2;
          const b$11 = _State_10._1;
          const _bind$33 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$11, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$34 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__9(_cont_param$2, b$11, baseline$2, limits$2, _cont$10, _err_cont$10));
              let _bind$35;
              if (_bind$34.$tag === 1) {
                const _ok = _bind$34;
                _bind$35 = _ok._0;
              } else {
                const _err$2 = _bind$34;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$35 === -1) {
                return;
              } else {
                const _Some = _bind$35;
                const _payload = _Some;
                _cont$10(_payload);
                return;
              }
            }
            _err_cont$10(_err);
          }, _err_cont$10);
          let _bind$34;
          if (_bind$33.$tag === 1) {
            const _ok = _bind$33;
            _bind$34 = _ok._0;
          } else {
            return _bind$33;
          }
          if (_bind$34 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$34;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13598State__9(_payload, b$11, baseline$2, limits$2, _cont$10, _err_cont$10);
            continue _L;
          }
        }
        case 11: {
          const _$42$for_11 = _state$2;
          const _err_cont$11 = _$42$for_11._7;
          const _cont$11 = _$42$for_11._6;
          const _bind$35 = _$42$for_11._5;
          const _bind$36 = _$42$for_11._4;
          const limits$3 = _$42$for_11._3;
          const baseline$3 = _$42$for_11._2;
          const b$12 = _$42$for_11._1;
          const _ = _$42$for_11._0;
          if (_ < _bind$36) {
            const key = _bind$35[_];
            const _bind$37 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$12, `limits.${key}`, "42", (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$38 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__12(_cont_param$2, b$12, baseline$3, limits$3, _, _bind$36, _bind$35, _cont$11, _err_cont$11));
                let _bind$39;
                if (_bind$38.$tag === 1) {
                  const _ok = _bind$38;
                  _bind$39 = _ok._0;
                } else {
                  const _err$2 = _bind$38;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$39 === -1) {
                  return;
                } else {
                  const _Some = _bind$39;
                  const _payload = _Some;
                  _cont$11(_payload);
                  return;
                }
              }
              _err_cont$11(_err);
            }, _err_cont$11);
            let _bind$38;
            if (_bind$37.$tag === 1) {
              const _ok = _bind$37;
              _bind$38 = _ok._0;
            } else {
              return _bind$37;
            }
            if (_bind$38 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$38;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__12(_payload, b$12, baseline$3, limits$3, _, _bind$36, _bind$35, _cont$11, _err_cont$11);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__10(undefined, b$12, baseline$3, limits$3, _cont$11, _err_cont$11);
            continue _L;
          }
        }
        case 12: {
          const _State_12 = _state$2;
          const _err_cont$12 = _State_12._8;
          const _cont$12 = _State_12._7;
          const _bind$37 = _State_12._6;
          const _bind$38 = _State_12._5;
          const _$2 = _State_12._4;
          const limits$4 = _State_12._3;
          const baseline$4 = _State_12._2;
          const b$13 = _State_12._1;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__11(_$2 + 1 | 0, b$13, baseline$4, limits$4, _bind$38, _bind$37, _cont$12, _err_cont$12);
          continue _L;
        }
        case 13: {
          const _State_13 = _state$2;
          const _err_cont$13 = _State_13._4;
          const _cont$13 = _State_13._3;
          const baseline$5 = _State_13._2;
          const b$14 = _State_13._1;
          const limits$5 = new _M0TPB5ArrayGsE(["wall_clock_ms", "cpu_seconds", "memory_mib", "disk_mib", "processes", "output_bytes"], 6);
          const _bind$39 = limits$5.len;
          const _bind$40 = limits$5.buf;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__11(0, b$14, baseline$5, limits$5, _bind$39, _bind$40, _cont$13, _err_cont$13);
          continue _L;
        }
        case 14: {
          const _$42$for_14 = _state$2;
          const _err_cont$14 = _$42$for_14._6;
          const _cont$14 = _$42$for_14._5;
          const _bind$41 = _$42$for_14._4;
          const _bind$42 = _$42$for_14._3;
          const baseline$6 = _$42$for_14._2;
          const b$15 = _$42$for_14._1;
          const _$3 = _$42$for_14._0;
          if (_$3 < _bind$42) {
            const _foreach_element = _bind$41[_$3];
            const _key = _foreach_element._0;
            const _v = _foreach_element._1;
            const _bind$43 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$15, _key, _v, (_cont_param$2) => {
              let _err;
              _L$2: {
                const _bind$44 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__15(_cont_param$2, b$15, baseline$6, _$3, _bind$42, _bind$41, _cont$14, _err_cont$14));
                let _bind$45;
                if (_bind$44.$tag === 1) {
                  const _ok = _bind$44;
                  _bind$45 = _ok._0;
                } else {
                  const _err$2 = _bind$44;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$45 === -1) {
                  return;
                } else {
                  const _Some = _bind$45;
                  const _payload = _Some;
                  _cont$14(_payload);
                  return;
                }
              }
              _err_cont$14(_err);
            }, _err_cont$14);
            let _bind$44;
            if (_bind$43.$tag === 1) {
              const _ok = _bind$43;
              _bind$44 = _ok._0;
            } else {
              return _bind$43;
            }
            if (_bind$44 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$44;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__15(_payload, b$15, baseline$6, _$3, _bind$42, _bind$41, _cont$14, _err_cont$14);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__13(undefined, b$15, baseline$6, _cont$14, _err_cont$14);
            continue _L;
          }
        }
        case 15: {
          const _State_15 = _state$2;
          const _err_cont$15 = _State_15._7;
          const _cont$15 = _State_15._6;
          const _bind$43 = _State_15._5;
          const _bind$44 = _State_15._4;
          const _$4 = _State_15._3;
          const baseline$7 = _State_15._2;
          const b$16 = _State_15._1;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__14(_$4 + 1 | 0, b$16, baseline$7, _bind$44, _bind$43, _cont$15, _err_cont$15);
          continue _L;
        }
        case 16: {
          const _State_16 = _state$2;
          const _err_cont$16 = _State_16._4;
          const _cont$16 = _State_16._3;
          const baseline$8 = _State_16._2;
          const b$17 = _State_16._1;
          let _bind_buf$2 = [_M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5151, _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5152, _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5153, _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5154, _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN5tupleS5155];
          let _bind_len$2 = 5;
          const _bind$45 = _bind_len$2;
          const _bind$46 = _bind_buf$2;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__14(0, b$17, baseline$8, _bind$45, _bind$46, _cont$16, _err_cont$16);
          continue _L;
        }
        case 17: {
          const _State_17 = _state$2;
          const _err_cont$17 = _State_17._3;
          const _cont$17 = _State_17._2;
          const b$18 = _State_17._1;
          const _cont_param$2 = _State_17._0;
          const _bind$47 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$2, 0, _cont_param$2.length), 128, false, false);
          let _tmp$6;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$6 = _ok._0;
          } else {
            return _bind$47;
          }
          const _bind$48 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$6, _M0FP36vectie18moonfort_2dbrowser11grant__test13args__fixture(new _M0TPB5ArrayGsE(["  one argument  ", "line\nnext", "\r\n", "\"quoted\"", "雪 🚀", ""], 6)), undefined, "grant_test/main.mbt:249:3-254:4@vectie/moonfort-browser");
          if (_bind$48.$tag === 1) {
            const _ok = _bind$48;
            _ok._0;
          } else {
            return _bind$48;
          }
          const baseline$9 = _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture();
          const _bind$49 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$18, baseline$9, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$50 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__16(_cont_param$3, b$18, baseline$9, _cont$17, _err_cont$17));
              let _bind$51;
              if (_bind$50.$tag === 1) {
                const _ok = _bind$50;
                _bind$51 = _ok._0;
              } else {
                const _err$2 = _bind$50;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$51 === -1) {
                return;
              } else {
                const _Some = _bind$51;
                const _payload = _Some;
                _cont$17(_payload);
                return;
              }
            }
            _err_cont$17(_err);
          }, _err_cont$17);
          let _bind$50;
          if (_bind$49.$tag === 1) {
            const _ok = _bind$49;
            _bind$50 = _ok._0;
          } else {
            return _bind$49;
          }
          if (_bind$50 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$50;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__16(_payload, b$18, baseline$9, _cont$17, _err_cont$17);
            continue _L;
          }
        }
        case 18: {
          const _State_18 = _state$2;
          const _err_cont$18 = _State_18._3;
          const _cont$18 = _State_18._2;
          const b$19 = _State_18._1;
          const _bind$51 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser7harness5label(_M0FP36vectie18moonfort_2dbrowser3dom5child(_M0FP36vectie18moonfort_2dbrowser3dom5child(_M0FP36vectie18moonfort_2dbrowser3dom5child(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$19, "arguments"), 1), 0), 0)), "Argument 1 (JSON string)", undefined, "grant_test/main.mbt:245:3-248:4@vectie/moonfort-browser");
          if (_bind$51.$tag === 1) {
            const _ok = _bind$51;
            _ok._0;
          } else {
            return _bind$51;
          }
          const _bind$52 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$19, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$53 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__17(_cont_param$3, b$19, _cont$18, _err_cont$18));
              let _bind$54;
              if (_bind$53.$tag === 1) {
                const _ok = _bind$53;
                _bind$54 = _ok._0;
              } else {
                const _err$2 = _bind$53;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$54 === -1) {
                return;
              } else {
                const _Some = _bind$54;
                const _payload = _Some;
                _cont$18(_payload);
                return;
              }
            }
            _err_cont$18(_err);
          }, _err_cont$18);
          let _bind$53;
          if (_bind$52.$tag === 1) {
            const _ok = _bind$52;
            _bind$53 = _ok._0;
          } else {
            return _bind$52;
          }
          if (_bind$53 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$53;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__17(_payload, b$19, _cont$18, _err_cont$18);
            continue _L;
          }
        }
        case 19: {
          const _State_19 = _state$2;
          const _err_cont$19 = _State_19._3;
          const _cont$19 = _State_19._2;
          const b$20 = _State_19._1;
          const _bind$54 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5value(_M0FP36vectie18moonfort_2dbrowser11grant__test8argument(b$20, 6)), "\"\"", undefined, "grant_test/main.mbt:243:3-243:43@vectie/moonfort-browser");
          if (_bind$54.$tag === 1) {
            const _ok = _bind$54;
            _ok._0;
          } else {
            return _bind$54;
          }
          const _bind$55 = _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einner(_M0FP36vectie18moonfort_2dbrowser3dom5child(_M0FP36vectie18moonfort_2dbrowser3dom5child(_M0MP36vectie18moonfort_2dbrowser7harness7Browser2el(b$20, "arguments"), 1), 1), "onclick", (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$56 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__18(_cont_param$3, b$20, _cont$19, _err_cont$19));
              let _bind$57;
              if (_bind$56.$tag === 1) {
                const _ok = _bind$56;
                _bind$57 = _ok._0;
              } else {
                const _err$2 = _bind$56;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$57 === -1) {
                return;
              } else {
                const _Some = _bind$57;
                const _payload = _Some;
                _cont$19(_payload);
                return;
              }
            }
            _err_cont$19(_err);
          }, _err_cont$19);
          let _bind$56;
          if (_bind$55.$tag === 1) {
            const _ok = _bind$55;
            _bind$56 = _ok._0;
          } else {
            return _bind$55;
          }
          if (_bind$56 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$56;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__18(_payload, b$20, _cont$19, _err_cont$19);
            continue _L;
          }
        }
        case 20: {
          const _State_20 = _state$2;
          const _err_cont$20 = _State_20._3;
          const _cont$20 = _State_20._2;
          const b$21 = _State_20._1;
          const _bind$57 = _M0FPB12assert__true(_M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b$21, "download"), undefined, "grant_test/main.mbt:241:3-241:38@vectie/moonfort-browser");
          if (_bind$57.$tag === 1) {
            const _ok = _bind$57;
            _ok._0;
          } else {
            return _bind$57;
          }
          const _bind$58 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$21, "add-argument", "onclick", (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$59 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__19(_cont_param$3, b$21, _cont$20, _err_cont$20));
              let _bind$60;
              if (_bind$59.$tag === 1) {
                const _ok = _bind$59;
                _bind$60 = _ok._0;
              } else {
                const _err$2 = _bind$59;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$60 === -1) {
                return;
              } else {
                const _Some = _bind$60;
                const _payload = _Some;
                _cont$20(_payload);
                return;
              }
            }
            _err_cont$20(_err);
          }, _err_cont$20);
          let _bind$59;
          if (_bind$58.$tag === 1) {
            const _ok = _bind$58;
            _bind$59 = _ok._0;
          } else {
            return _bind$58;
          }
          if (_bind$59 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$59;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__19(_payload, b$21, _cont$20, _err_cont$20);
            continue _L;
          }
        }
        case 21: {
          const _State_21 = _state$2;
          const _err_cont$21 = _State_21._3;
          const _cont$21 = _State_21._2;
          const b$22 = _State_21._1;
          _M0FP36vectie18moonfort_2dbrowser3dom3setGWEsE(_M0FP36vectie18moonfort_2dbrowser11grant__test8argument(b$22, 0), "value", "\"  one argument  \"");
          const _bind$60 = _M0FP36vectie18moonfort_2dbrowser7harness12fire_2einner(_M0FP36vectie18moonfort_2dbrowser11grant__test8argument(b$22, 0), "oninput", (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$61 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__20(_cont_param$3, b$22, _cont$21, _err_cont$21));
              let _bind$62;
              if (_bind$61.$tag === 1) {
                const _ok = _bind$61;
                _bind$62 = _ok._0;
              } else {
                const _err$2 = _bind$61;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$62 === -1) {
                return;
              } else {
                const _Some = _bind$62;
                const _payload = _Some;
                _cont$21(_payload);
                return;
              }
            }
            _err_cont$21(_err);
          }, _err_cont$21);
          let _bind$61;
          if (_bind$60.$tag === 1) {
            const _ok = _bind$60;
            _bind$61 = _ok._0;
          } else {
            return _bind$60;
          }
          if (_bind$61 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$61;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__20(_payload, b$22, _cont$21, _err_cont$21);
            continue _L;
          }
        }
        case 22: {
          const _State_22 = _state$2;
          const _err_cont$22 = _State_22._3;
          const _cont$22 = _State_22._2;
          const b$23 = _State_22._1;
          const _bind$62 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$23, _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture(), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$63 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__21(_cont_param$3, b$23, _cont$22, _err_cont$22));
              let _bind$64;
              if (_bind$63.$tag === 1) {
                const _ok = _bind$63;
                _bind$64 = _ok._0;
              } else {
                const _err$2 = _bind$63;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$64 === -1) {
                return;
              } else {
                const _Some = _bind$64;
                const _payload = _Some;
                _cont$22(_payload);
                return;
              }
            }
            _err_cont$22(_err);
          }, _err_cont$22);
          let _bind$63;
          if (_bind$62.$tag === 1) {
            const _ok = _bind$62;
            _bind$63 = _ok._0;
          } else {
            return _bind$62;
          }
          if (_bind$63 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$63;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__21(_payload, b$23, _cont$22, _err_cont$22);
            continue _L;
          }
        }
        case 23: {
          const _$42$for_23 = _state$2;
          const _err_cont$23 = _$42$for_23._5;
          const _cont$23 = _$42$for_23._4;
          const _bind$64 = _$42$for_23._3;
          const _bind$65 = _$42$for_23._2;
          const b$24 = _$42$for_23._1;
          const _$5 = _$42$for_23._0;
          if (_$5 < _bind$65) {
            const raw = _bind$64[_$5];
            const _bind$66 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$24, "working_directory", raw, (_cont_param$3) => {
              let _err;
              _L$2: {
                const _bind$67 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__26(_cont_param$3, b$24, _$5, _bind$65, _bind$64, _cont$23, _err_cont$23));
                let _bind$68;
                if (_bind$67.$tag === 1) {
                  const _ok = _bind$67;
                  _bind$68 = _ok._0;
                } else {
                  const _err$2 = _bind$67;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$68 === -1) {
                  return;
                } else {
                  const _Some = _bind$68;
                  const _payload = _Some;
                  _cont$23(_payload);
                  return;
                }
              }
              _err_cont$23(_err);
            }, _err_cont$23);
            let _bind$67;
            if (_bind$66.$tag === 1) {
              const _ok = _bind$66;
              _bind$67 = _ok._0;
            } else {
              return _bind$66;
            }
            if (_bind$67 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$67;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__26(_payload, b$24, _$5, _bind$65, _bind$64, _cont$23, _err_cont$23);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__22(undefined, b$24, _cont$23, _err_cont$23);
            continue _L;
          }
        }
        case 24: {
          const _State_24 = _state$2;
          const _err_cont$24 = _State_24._6;
          const _cont$24 = _State_24._5;
          const _bind$66 = _State_24._4;
          const _bind$67 = _State_24._3;
          const _$6 = _State_24._2;
          const b$25 = _State_24._1;
          const _bind$68 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13require__text(b$25, "status", "JSON string");
          if (_bind$68.$tag === 1) {
            const _ok = _bind$68;
            _ok._0;
          } else {
            return _bind$68;
          }
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__23(_$6 + 1 | 0, b$25, _bind$67, _bind$66, _cont$24, _err_cont$24);
          continue _L;
        }
        case 25: {
          const _State_25 = _state$2;
          const _err_cont$25 = _State_25._6;
          const _cont$25 = _State_25._5;
          const _bind$69 = _State_25._4;
          const _bind$70 = _State_25._3;
          const _$7 = _State_25._2;
          const b$26 = _State_25._1;
          const _cont_param$3 = _State_25._0;
          const _bind$71 = _M0FPC15debug10assert__eqGsE(_cont_param$3, "", undefined, "grant_test/main.mbt:234:5-234:30@vectie/moonfort-browser");
          if (_bind$71.$tag === 1) {
            const _ok = _bind$71;
            _ok._0;
          } else {
            return _bind$71;
          }
          const _bind$72 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b$26, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$73 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__24(_cont_param$4, b$26, _$7, _bind$70, _bind$69, _cont$25, _err_cont$25));
              let _bind$74;
              if (_bind$73.$tag === 1) {
                const _ok = _bind$73;
                _bind$74 = _ok._0;
              } else {
                const _err$2 = _bind$73;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$74 === -1) {
                return;
              } else {
                const _Some = _bind$74;
                const _payload = _Some;
                _cont$25(_payload);
                return;
              }
            }
            _err_cont$25(_err);
          }, _err_cont$25);
          let _bind$73;
          if (_bind$72.$tag === 1) {
            const _ok = _bind$72;
            _bind$73 = _ok._0;
          } else {
            return _bind$72;
          }
          if (_bind$73 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$73;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__24(_payload, b$26, _$7, _bind$70, _bind$69, _cont$25, _err_cont$25);
            continue _L;
          }
        }
        case 26: {
          const _State_26 = _state$2;
          const _err_cont$26 = _State_26._6;
          const _cont$26 = _State_26._5;
          const _bind$74 = _State_26._4;
          const _bind$75 = _State_26._3;
          const _$8 = _State_26._2;
          const b$27 = _State_26._1;
          const _bind$76 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$27, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$77 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__25(_cont_param$4, b$27, _$8, _bind$75, _bind$74, _cont$26, _err_cont$26));
              let _bind$78;
              if (_bind$77.$tag === 1) {
                const _ok = _bind$77;
                _bind$78 = _ok._0;
              } else {
                const _err$2 = _bind$77;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$78 === -1) {
                return;
              } else {
                const _Some = _bind$78;
                const _payload = _Some;
                _cont$26(_payload);
                return;
              }
            }
            _err_cont$26(_err);
          }, _err_cont$26);
          let _bind$77;
          if (_bind$76.$tag === 1) {
            const _ok = _bind$76;
            _bind$77 = _ok._0;
          } else {
            return _bind$76;
          }
          if (_bind$77 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$77;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__25(_payload, b$27, _$8, _bind$75, _bind$74, _cont$26, _err_cont$26);
            continue _L;
          }
        }
        case 27: {
          const _State_27 = _state$2;
          const _err_cont$27 = _State_27._3;
          const _cont$27 = _State_27._2;
          const b$28 = _State_27._1;
          let _bind_buf$3 = ["src", "null", "123", "[]", "{\"directory\":\"src\"}"];
          let _bind_len$3 = 5;
          const _bind$78 = _bind_len$3;
          const _bind$79 = _bind_buf$3;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__23(0, b$28, _bind$78, _bind$79, _cont$27, _err_cont$27);
          continue _L;
        }
        case 28: {
          const _$42$for_28 = _state$2;
          const _err_cont$28 = _$42$for_28._5;
          const _cont$28 = _$42$for_28._4;
          const _bind$80 = _$42$for_28._3;
          const _bind$81 = _$42$for_28._2;
          const b$29 = _$42$for_28._1;
          const _$9 = _$42$for_28._0;
          if (_$9 < _bind$81) {
            const dir = _bind$80[_$9];
            const _bind$82 = [{ _0: "working_directory", _1: new _M0DTPC14json4Json6String(dir) }];
            const _p$5 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$82, 0, 1), undefined);
            const j = _M0FP36vectie18moonfort_2dbrowser11grant__test5patch(new _M0DTPC14json4Json6Object(_p$5));
            const _bind$83 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$29, j, (_cont_param$4) => {
              let _err;
              _L$2: {
                const _bind$84 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__35(_cont_param$4, b$29, dir, j, _$9, _bind$81, _bind$80, _cont$28, _err_cont$28));
                let _bind$85;
                if (_bind$84.$tag === 1) {
                  const _ok = _bind$84;
                  _bind$85 = _ok._0;
                } else {
                  const _err$2 = _bind$84;
                  _err = _err$2._0;
                  break _L$2;
                }
                if (_bind$85 === -1) {
                  return;
                } else {
                  const _Some = _bind$85;
                  const _payload = _Some;
                  _cont$28(_payload);
                  return;
                }
              }
              _err_cont$28(_err);
            }, _err_cont$28);
            let _bind$84;
            if (_bind$83.$tag === 1) {
              const _ok = _bind$83;
              _bind$84 = _ok._0;
            } else {
              return _bind$83;
            }
            if (_bind$84 === -1) {
              return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
            } else {
              const _Some = _bind$84;
              const _payload = _Some;
              _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__35(_payload, b$29, dir, j, _$9, _bind$81, _bind$80, _cont$28, _err_cont$28);
              continue _L;
            }
          } else {
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__27(undefined, b$29, _cont$28, _err_cont$28);
            continue _L;
          }
        }
        case 29: {
          const _State_29 = _state$2;
          const _err_cont$29 = _State_29._7;
          const _cont$29 = _State_29._6;
          const _bind$82 = _State_29._5;
          const _bind$83 = _State_29._4;
          const _$10 = _State_29._3;
          const raw = _State_29._2;
          const b$30 = _State_29._1;
          const _bind$84 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5value(_M0FP36vectie18moonfort_2dbrowser11grant__test5input(b$30, "working_directory")), raw, undefined, "grant_test/main.mbt:229:5-229:57@vectie/moonfort-browser");
          if (_bind$84.$tag === 1) {
            const _ok = _bind$84;
            _ok._0;
          } else {
            return _bind$84;
          }
          const _bind$85 = _M0FPC15debug10assert__eqGsE(_M0MP36vectie18moonfort_2dbrowser7harness7Browser7content(b$30, "preview-json"), "", undefined, "grant_test/main.mbt:230:5-230:45@vectie/moonfort-browser");
          if (_bind$85.$tag === 1) {
            const _ok = _bind$85;
            _ok._0;
          } else {
            return _bind$85;
          }
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__28(_$10 + 1 | 0, b$30, _bind$83, _bind$82, _cont$29, _err_cont$29);
          continue _L;
        }
        case 30: {
          const _State_30 = _state$2;
          const _err_cont$30 = _State_30._8;
          const _cont$30 = _State_30._7;
          const _bind$86 = _State_30._6;
          const _bind$87 = _State_30._5;
          const _$11 = _State_30._4;
          const next = _State_30._3;
          const raw$2 = _State_30._2;
          const b$31 = _State_30._1;
          const _cont_param$4 = _State_30._0;
          const _bind$88 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$4, 0, _cont_param$4.length), 128, false, false);
          let _tmp$7;
          if (_bind$88.$tag === 1) {
            const _ok = _bind$88;
            _tmp$7 = _ok._0;
          } else {
            return _bind$88;
          }
          const _bind$89 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5field(_M0FP36vectie18moonfort_2dbrowser3dom3get(_tmp$7, "grant"), "working_directory"), next, undefined, "grant_test/main.mbt:224:5-227:6@vectie/moonfort-browser");
          if (_bind$89.$tag === 1) {
            const _ok = _bind$89;
            _ok._0;
          } else {
            return _bind$89;
          }
          const _bind$90 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$31, "reset", "onclick", (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$91 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__29(_cont_param$5, b$31, raw$2, _$11, _bind$87, _bind$86, _cont$30, _err_cont$30));
              let _bind$92;
              if (_bind$91.$tag === 1) {
                const _ok = _bind$91;
                _bind$92 = _ok._0;
              } else {
                const _err$2 = _bind$91;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$92 === -1) {
                return;
              } else {
                const _Some = _bind$92;
                const _payload = _Some;
                _cont$30(_payload);
                return;
              }
            }
            _err_cont$30(_err);
          }, _err_cont$30);
          let _bind$91;
          if (_bind$90.$tag === 1) {
            const _ok = _bind$90;
            _bind$91 = _ok._0;
          } else {
            return _bind$90;
          }
          if (_bind$91 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$91;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__29(_payload, b$31, raw$2, _$11, _bind$87, _bind$86, _cont$30, _err_cont$30);
            continue _L;
          }
        }
        case 31: {
          const _State_31 = _state$2;
          const _err_cont$31 = _State_31._8;
          const _cont$31 = _State_31._7;
          const _bind$92 = _State_31._6;
          const _bind$93 = _State_31._5;
          const _$12 = _State_31._4;
          const next$2 = _State_31._3;
          const raw$3 = _State_31._2;
          const b$32 = _State_31._1;
          const _cont_param$5 = _State_31._0;
          const _bind$94 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$5, 0, _cont_param$5.length), 128, false, false);
          let _tmp$8;
          if (_bind$94.$tag === 1) {
            const _ok = _bind$94;
            _tmp$8 = _ok._0;
          } else {
            return _bind$94;
          }
          const _bind$95 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5field(_M0FP36vectie18moonfort_2dbrowser3dom3get(_tmp$8, "grant"), "working_directory"), next$2, undefined, "grant_test/main.mbt:220:5-223:6@vectie/moonfort-browser");
          if (_bind$95.$tag === 1) {
            const _ok = _bind$95;
            _ok._0;
          } else {
            return _bind$95;
          }
          const _bind$96 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$32, (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$97 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__30(_cont_param$6, b$32, raw$3, next$2, _$12, _bind$93, _bind$92, _cont$31, _err_cont$31));
              let _bind$98;
              if (_bind$97.$tag === 1) {
                const _ok = _bind$97;
                _bind$98 = _ok._0;
              } else {
                const _err$2 = _bind$97;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$98 === -1) {
                return;
              } else {
                const _Some = _bind$98;
                const _payload = _Some;
                _cont$31(_payload);
                return;
              }
            }
            _err_cont$31(_err);
          }, _err_cont$31);
          let _bind$97;
          if (_bind$96.$tag === 1) {
            const _ok = _bind$96;
            _bind$97 = _ok._0;
          } else {
            return _bind$96;
          }
          if (_bind$97 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$97;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__30(_payload, b$32, raw$3, next$2, _$12, _bind$93, _bind$92, _cont$31, _err_cont$31);
            continue _L;
          }
        }
        case 32: {
          const _State_32 = _state$2;
          const _err_cont$32 = _State_32._8;
          const _cont$32 = _State_32._7;
          const _bind$98 = _State_32._6;
          const _bind$99 = _State_32._5;
          const _$13 = _State_32._4;
          const next$3 = _State_32._3;
          const raw$4 = _State_32._2;
          const b$33 = _State_32._1;
          const _bind$100 = _M0FPB12assert__true(_M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b$33, "download"), undefined, "grant_test/main.mbt:219:5-219:40@vectie/moonfort-browser");
          if (_bind$100.$tag === 1) {
            const _ok = _bind$100;
            _ok._0;
          } else {
            return _bind$100;
          }
          const _bind$101 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$33, (_cont_param$6) => {
            let _err;
            _L$2: {
              const _bind$102 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__31(_cont_param$6, b$33, raw$4, next$3, _$13, _bind$99, _bind$98, _cont$32, _err_cont$32));
              let _bind$103;
              if (_bind$102.$tag === 1) {
                const _ok = _bind$102;
                _bind$103 = _ok._0;
              } else {
                const _err$2 = _bind$102;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$103 === -1) {
                return;
              } else {
                const _Some = _bind$103;
                const _payload = _Some;
                _cont$32(_payload);
                return;
              }
            }
            _err_cont$32(_err);
          }, _err_cont$32);
          let _bind$102;
          if (_bind$101.$tag === 1) {
            const _ok = _bind$101;
            _bind$102 = _ok._0;
          } else {
            return _bind$101;
          }
          if (_bind$102 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$102;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__31(_payload, b$33, raw$4, next$3, _$13, _bind$99, _bind$98, _cont$32, _err_cont$32);
            continue _L;
          }
        }
        case 33: {
          const _State_33 = _state$2;
          const _err_cont$33 = _State_33._9;
          const _cont$33 = _State_33._8;
          const _bind$103 = _State_33._7;
          const _bind$104 = _State_33._6;
          const _$14 = _State_33._5;
          const raw$5 = _State_33._4;
          const j = _State_33._3;
          const dir = _State_33._2;
          const b$34 = _State_33._1;
          const _cont_param$6 = _State_33._0;
          const _bind$105 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$6, 0, _cont_param$6.length), 128, false, false);
          let _tmp$9;
          if (_bind$105.$tag === 1) {
            const _ok = _bind$105;
            _tmp$9 = _ok._0;
          } else {
            return _bind$105;
          }
          const _bind$106 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$9, j, undefined, "grant_test/main.mbt:216:5-216:43@vectie/moonfort-browser");
          if (_bind$106.$tag === 1) {
            const _ok = _bind$106;
            _ok._0;
          } else {
            return _bind$106;
          }
          const next$4 = `${dir}suffix`;
          const _bind$107 = _M0FP36vectie18moonfort_2dbrowser11grant__test4edit(b$34, "working_directory", _M0FP36vectie18moonfort_2dbrowser3dom6pretty(new _M0DTPC14json4Json6String(next$4)), (_cont_param$7) => {
            let _err;
            _L$2: {
              const _bind$108 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__32(_cont_param$7, b$34, raw$5, next$4, _$14, _bind$104, _bind$103, _cont$33, _err_cont$33));
              let _bind$109;
              if (_bind$108.$tag === 1) {
                const _ok = _bind$108;
                _bind$109 = _ok._0;
              } else {
                const _err$2 = _bind$108;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$109 === -1) {
                return;
              } else {
                const _Some = _bind$109;
                const _payload = _Some;
                _cont$33(_payload);
                return;
              }
            }
            _err_cont$33(_err);
          }, _err_cont$33);
          let _bind$108;
          if (_bind$107.$tag === 1) {
            const _ok = _bind$107;
            _bind$108 = _ok._0;
          } else {
            return _bind$107;
          }
          if (_bind$108 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$108;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__32(_payload, b$34, raw$5, next$4, _$14, _bind$104, _bind$103, _cont$33, _err_cont$33);
            continue _L;
          }
        }
        case 34: {
          const _State_34 = _state$2;
          const _err_cont$34 = _State_34._9;
          const _cont$34 = _State_34._8;
          const _bind$109 = _State_34._7;
          const _bind$110 = _State_34._6;
          const _$15 = _State_34._5;
          const raw$6 = _State_34._4;
          const j$2 = _State_34._3;
          const dir$2 = _State_34._2;
          const b$35 = _State_34._1;
          const _cont_param$7 = _State_34._0;
          const _bind$111 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$7, 0, _cont_param$7.length), 128, false, false);
          let _tmp$10;
          if (_bind$111.$tag === 1) {
            const _ok = _bind$111;
            _tmp$10 = _ok._0;
          } else {
            return _bind$111;
          }
          const _bind$112 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$10, j$2, undefined, "grant_test/main.mbt:215:5-215:42@vectie/moonfort-browser");
          if (_bind$112.$tag === 1) {
            const _ok = _bind$112;
            _ok._0;
          } else {
            return _bind$112;
          }
          const _bind$113 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$35, (_cont_param$8) => {
            let _err;
            _L$2: {
              const _bind$114 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__33(_cont_param$8, b$35, dir$2, j$2, raw$6, _$15, _bind$110, _bind$109, _cont$34, _err_cont$34));
              let _bind$115;
              if (_bind$114.$tag === 1) {
                const _ok = _bind$114;
                _bind$115 = _ok._0;
              } else {
                const _err$2 = _bind$114;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$115 === -1) {
                return;
              } else {
                const _Some = _bind$115;
                const _payload = _Some;
                _cont$34(_payload);
                return;
              }
            }
            _err_cont$34(_err);
          }, _err_cont$34);
          let _bind$114;
          if (_bind$113.$tag === 1) {
            const _ok = _bind$113;
            _bind$114 = _ok._0;
          } else {
            return _bind$113;
          }
          if (_bind$114 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$114;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__33(_payload, b$35, dir$2, j$2, raw$6, _$15, _bind$110, _bind$109, _cont$34, _err_cont$34);
            continue _L;
          }
        }
        case 35: {
          const _State_35 = _state$2;
          const _err_cont$35 = _State_35._8;
          const _cont$35 = _State_35._7;
          const _bind$115 = _State_35._6;
          const _bind$116 = _State_35._5;
          const _$16 = _State_35._4;
          const j$3 = _State_35._3;
          const dir$3 = _State_35._2;
          const b$36 = _State_35._1;
          const raw$7 = _M0FP36vectie18moonfort_2dbrowser3dom6pretty(new _M0DTPC14json4Json6String(dir$3));
          const _bind$117 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom5value(_M0FP36vectie18moonfort_2dbrowser11grant__test5input(b$36, "working_directory")), raw$7, undefined, "grant_test/main.mbt:214:5-214:57@vectie/moonfort-browser");
          if (_bind$117.$tag === 1) {
            const _ok = _bind$117;
            _ok._0;
          } else {
            return _bind$117;
          }
          const _bind$118 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$36, (_cont_param$8) => {
            let _err;
            _L$2: {
              const _bind$119 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__34(_cont_param$8, b$36, dir$3, j$3, raw$7, _$16, _bind$116, _bind$115, _cont$35, _err_cont$35));
              let _bind$120;
              if (_bind$119.$tag === 1) {
                const _ok = _bind$119;
                _bind$120 = _ok._0;
              } else {
                const _err$2 = _bind$119;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$120 === -1) {
                return;
              } else {
                const _Some = _bind$120;
                const _payload = _Some;
                _cont$35(_payload);
                return;
              }
            }
            _err_cont$35(_err);
          }, _err_cont$35);
          let _bind$119;
          if (_bind$118.$tag === 1) {
            const _ok = _bind$118;
            _bind$119 = _ok._0;
          } else {
            return _bind$118;
          }
          if (_bind$119 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$119;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__34(_payload, b$36, dir$3, j$3, raw$7, _$16, _bind$116, _bind$115, _cont$35, _err_cont$35);
            continue _L;
          }
        }
        case 36: {
          const _State_36 = _state$2;
          const _err_cont$36 = _State_36._4;
          const _cont$36 = _State_36._3;
          const s = _State_36._2;
          const b$37 = _State_36._1;
          const _cont_param$8 = _State_36._0;
          const _bind$120 = _M0FPC15debug10assert__eqGsE(_cont_param$8, s, undefined, "grant_test/main.mbt:203:3-203:28@vectie/moonfort-browser");
          if (_bind$120.$tag === 1) {
            const _ok = _bind$120;
            _ok._0;
          } else {
            return _bind$120;
          }
          const _bind$121 = b$37.downloads;
          if (0 >= _bind$121.len) {
            $panic();
          }
          const _bind$122 = _bind$121.buf[0];
          const _blob = _bind$122._1;
          const _bind$123 = _M0FPC15debug10assert__eqGsE(_M0FP36vectie18moonfort_2dbrowser3dom4text(_M0FP36vectie18moonfort_2dbrowser3dom4prop(_blob, "type")), "application/json", undefined, "grant_test/main.mbt:205:3-205:58@vectie/moonfort-browser");
          if (_bind$123.$tag === 1) {
            const _ok = _bind$123;
            _ok._0;
          } else {
            return _bind$123;
          }
          let _bind_buf$4 = ["src\r\nreview", "src\rreview", "src\nreview", "src\treview", "雪/\"quoted\"\\path", ""];
          let _bind_len$4 = 6;
          const _bind$124 = _bind_len$4;
          const _bind$125 = _bind_buf$4;
          _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS135910_2afor__28(0, b$37, _bind$124, _bind$125, _cont$36, _err_cont$36);
          continue _L;
        }
        case 37: {
          const _State_37 = _state$2;
          const _err_cont$37 = _State_37._4;
          const _cont$37 = _State_37._3;
          const request = _State_37._2;
          const b$38 = _State_37._1;
          const _cont_param$9 = _State_37._0;
          const _bind$126 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_cont_param$9, 0, _cont_param$9.length), 128, false, false);
          let _tmp$11;
          if (_bind$126.$tag === 1) {
            const _ok = _bind$126;
            _tmp$11 = _ok._0;
          } else {
            return _bind$126;
          }
          const _bind$127 = _M0FPC15debug10assert__eqGRPC14json4JsonE(_tmp$11, request, undefined, "grant_test/main.mbt:202:3-202:37@vectie/moonfort-browser");
          if (_bind$127.$tag === 1) {
            const _ok = _bind$127;
            _ok._0;
          } else {
            return _bind$127;
          }
          const _bind$128 = _M0FP36vectie18moonfort_2dbrowser11grant__test8download(b$38, (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$129 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__36(_cont_param$10, b$38, _cont_param$9, _cont$37, _err_cont$37));
              let _bind$130;
              if (_bind$129.$tag === 1) {
                const _ok = _bind$129;
                _bind$130 = _ok._0;
              } else {
                const _err$2 = _bind$129;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$130 === -1) {
                return;
              } else {
                const _Some = _bind$130;
                const _payload = _Some;
                _cont$37(_payload);
                return;
              }
            }
            _err_cont$37(_err);
          }, _err_cont$37);
          let _bind$129;
          if (_bind$128.$tag === 1) {
            const _ok = _bind$128;
            _bind$129 = _ok._0;
          } else {
            return _bind$128;
          }
          if (_bind$129 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$129;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__36(_payload, b$38, _cont_param$9, _cont$37, _err_cont$37);
            continue _L;
          }
        }
        case 38: {
          const _State_38 = _state$2;
          const _err_cont$38 = _State_38._4;
          const _cont$38 = _State_38._3;
          const request$2 = _State_38._2;
          const b$39 = _State_38._1;
          const _bind$130 = _M0FP36vectie18moonfort_2dbrowser11grant__test7preview(b$39, (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$131 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__37(_cont_param$10, b$39, request$2, _cont$38, _err_cont$38));
              let _bind$132;
              if (_bind$131.$tag === 1) {
                const _ok = _bind$131;
                _bind$132 = _ok._0;
              } else {
                const _err$2 = _bind$131;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$132 === -1) {
                return;
              } else {
                const _Some = _bind$132;
                const _payload = _Some;
                _cont$38(_payload);
                return;
              }
            }
            _err_cont$38(_err);
          }, _err_cont$38);
          let _bind$131;
          if (_bind$130.$tag === 1) {
            const _ok = _bind$130;
            _bind$131 = _ok._0;
          } else {
            return _bind$130;
          }
          if (_bind$131 === undefined) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$131;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__37(_payload, b$39, request$2, _cont$38, _err_cont$38);
            continue _L;
          }
        }
        case 39: {
          const _State_39 = _state$2;
          const _err_cont$39 = _State_39._4;
          const _cont$39 = _State_39._3;
          const reads = _State_39._2;
          const b$40 = _State_39._1;
          const _bind$132 = _M0FPC15debug10assert__eqGiE(reads.val, 1, undefined, "grant_test/main.mbt:197:3-197:26@vectie/moonfort-browser");
          if (_bind$132.$tag === 1) {
            const _ok = _bind$132;
            _ok._0;
          } else {
            return _bind$132;
          }
          const _p$5 = b$40.downloads;
          const _bind$133 = _M0FPB12assert__true(_p$5.len === 0, undefined, "grant_test/main.mbt:198:3-198:38@vectie/moonfort-browser");
          if (_bind$133.$tag === 1) {
            const _ok = _bind$133;
            _ok._0;
          } else {
            return _bind$133;
          }
          const request$3 = _M0FP36vectie18moonfort_2dbrowser11grant__test7fixture();
          const _bind$134 = _M0FP36vectie18moonfort_2dbrowser11grant__test4open(b$40, request$3, (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$135 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__38(_cont_param$10, b$40, request$3, _cont$39, _err_cont$39));
              let _bind$136;
              if (_bind$135.$tag === 1) {
                const _ok = _bind$135;
                _bind$136 = _ok._0;
              } else {
                const _err$2 = _bind$135;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$136 === -1) {
                return;
              } else {
                const _Some = _bind$136;
                const _payload = _Some;
                _cont$39(_payload);
                return;
              }
            }
            _err_cont$39(_err);
          }, _err_cont$39);
          let _bind$135;
          if (_bind$134.$tag === 1) {
            const _ok = _bind$134;
            _bind$135 = _ok._0;
          } else {
            return _bind$134;
          }
          if (_bind$135 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$135;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__38(_payload, b$40, request$3, _cont$39, _err_cont$39);
            continue _L;
          }
        }
        case 40: {
          const _State_40 = _state$2;
          const _err_cont$40 = _State_40._4;
          const _cont$40 = _State_40._3;
          const reads$2 = _State_40._2;
          const b$41 = _State_40._1;
          const _bind$136 = _M0FPC15debug10assert__eqGiE(reads$2.val, 0, undefined, "grant_test/main.mbt:195:3-195:26@vectie/moonfort-browser");
          if (_bind$136.$tag === 1) {
            const _ok = _bind$136;
            _ok._0;
          } else {
            return _bind$136;
          }
          const _bind$137 = _M0MP36vectie18moonfort_2dbrowser7harness7Browser13click_2einner(b$41, "open", "onclick", (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$138 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__39(_cont_param$10, b$41, reads$2, _cont$40, _err_cont$40));
              let _bind$139;
              if (_bind$138.$tag === 1) {
                const _ok = _bind$138;
                _bind$139 = _ok._0;
              } else {
                const _err$2 = _bind$138;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$139 === -1) {
                return;
              } else {
                const _Some = _bind$139;
                const _payload = _Some;
                _cont$40(_payload);
                return;
              }
            }
            _err_cont$40(_err);
          }, _err_cont$40);
          let _bind$138;
          if (_bind$137.$tag === 1) {
            const _ok = _bind$137;
            _bind$138 = _ok._0;
          } else {
            return _bind$137;
          }
          if (_bind$138 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$138;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__39(_payload, b$41, reads$2, _cont$40, _err_cont$40);
            continue _L;
          }
        }
        default: {
          const _State_41 = _state$2;
          const _err_cont$41 = _State_41._3;
          const _cont$41 = _State_41._2;
          const b$42 = _State_41._1;
          const reads$3 = _M0MPC13ref3Ref3RefGiE(0);
          const _bind$139 = _M0FP36vectie18moonfort_2dbrowser11grant__test12pick_2einner(b$42, () => {
            reads$3.val = reads$3.val + 1 | 0;
            const _p$6 = _M0MPC14json4Json17stringify_2einner(_M0FP36vectie18moonfort_2dbrowser11grant__test7fixture(), false, 0, undefined);
            return _M0FP36vectie18moonfort_2dbrowser7harness8resolved(_p$6);
          }, 2, (_cont_param$10) => {
            let _err;
            _L$2: {
              const _bind$140 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__40(_cont_param$10, b$42, reads$3, _cont$41, _err_cont$41));
              let _bind$141;
              if (_bind$140.$tag === 1) {
                const _ok = _bind$140;
                _bind$141 = _ok._0;
              } else {
                const _err$2 = _bind$140;
                _err = _err$2._0;
                break _L$2;
              }
              if (_bind$141 === -1) {
                return;
              } else {
                const _Some = _bind$141;
                const _payload = _Some;
                _cont$41(_payload);
                return;
              }
            }
            _err_cont$41(_err);
          }, _err_cont$41);
          let _bind$140;
          if (_bind$139.$tag === 1) {
            const _ok = _bind$139;
            _bind$140 = _ok._0;
          } else {
            return _bind$139;
          }
          if (_bind$140 === -1) {
            return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
          } else {
            const _Some = _bind$140;
            const _payload = _Some;
            _tmp$2 = new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__40(_payload, b$42, reads$3, _cont$41, _err_cont$41);
            continue _L;
          }
        }
      }
    }
  }
  (() => {
    _M0FPC15async16run__async__main((_cont, _err_cont) => {
      const _bind$3 = _M0FP36vectie18moonfort_2dbrowser11grant__test4page();
      let b;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        b = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FPB12assert__true(_M0MP36vectie18moonfort_2dbrowser7harness7Browser8disabled(b, "download"), undefined, "grant_test/main.mbt:188:3-188:38@vectie/moonfort-browser");
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie18moonfort_2dbrowser11grant__test7blocked(b, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__41(_cont_param, b, _cont, _err_cont));
          let _bind$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _bind$7 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          if (_bind$7 === -1) {
            return;
          } else {
            const _Some = _bind$7;
            const _payload = _Some;
            _cont(_payload);
            return;
          }
        }
        _err_cont(_err);
      }, _err_cont);
      let _bind$6;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _bind$6 = _ok._0;
      } else {
        return _bind$5;
      }
      if (_bind$6 === -1) {
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
      } else {
        const _Some = _bind$6;
        const _payload = _Some;
        return _M0FP36vectie18moonfort_2dbrowser11grant__test7_2amainN16_2aasync__driverS5150(new _M0DTP36vectie18moonfort_2dbrowser11grant__test54_24vectie_2fmoonfort_2dbrowser_2fgrant__test_2e_2amainL5StateS13599State__41(_payload, b, _cont, _err_cont));
      }
    });
  })();
})();
