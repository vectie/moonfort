///|
using @bigint {type BigInt}

///|
/// Every finite binary64 or signed integer is an exact multiple of
/// 2^-1074. Use this common unit for ordering, extrema and accumulation.
fn scaled(value : Value) -> BigInt raise {
  match value {
    Integer(n) => BigInt::from_int64(n) << 1074
    Real(n) => {
      let bits = n.abs().reinterpret_as_uint64()
      let exponent = (bits >> 52).to_int()
      let fraction = bits & 0x000fffffffffffffUL
      let units = if exponent == 0 {
        BigInt::from_uint64(fraction)
      } else {
        BigInt::from_uint64(fraction | 0x0010000000000000UL) << (exponent - 1)
      }
      if n < 0.0 {
        -units
      } else {
        units
      }
    }
    _ => refuse("expected typed number")
  }
}

///|
fn gcd(x : BigInt, y : BigInt) -> BigInt {
  let mut a = x.abs()
  let mut b = y
  while !b.is_zero() {
    let r = a % b
    a = b
    b = r
  }
  a
}

///|
fn power(n : Int32) -> BigInt {
  10N.pow(BigInt::from_int(n))
}

///|
/// Decimal division at 17 significant digits, with ties to even.
fn decimal(n : BigInt, d : BigInt) -> String {
  if n.is_zero() {
    return "0"
  }
  let sign = if n < 0N { "-" } else { "" }
  let num = n.abs()
  let mut e = num.to_string().length() - d.to_string().length()
  if (if e >= 0 { num < d * power(e) } else { num * power(-e) < d }) {
    e -= 1
  }
  let x = if e < 16 { num * power(16 - e) } else { num }
  let y = if e > 16 { d * power(e - 16) } else { d }
  let mut q = x / y
  let r = x % y
  if 2N * r > y || (2N * r == y && q % 2N == 1N) {
    q += 1N
  }
  if q >= power(17) {
    q = q / 10N
    e += 1
  }
  let mut digits = q.to_string()
  if r.is_zero() {
    while digits.has_suffix("0") && digits.length() > (e + 1).max(1) {
      digits = digits[:digits.length() - 1].to_owned()
    }
  }
  if e < -6 || e >= 17 {
    let mantissa = if digits.length() == 1 {
      digits
    } else {
      digits[:1].to_owned() + "." + digits[1:].to_owned()
    }
    return sign +
      mantissa +
      "E" +
      (if e < 0 { "" } else { "+" }) +
      e.to_string()
  }
  if e < 0 {
    return sign + "0." + "0".repeat(-e - 1) + digits
  }
  if digits.length() == e + 1 {
    return sign + digits
  }
  sign + digits[:e + 1].to_owned() + "." + digits[e + 1:].to_owned()
}

///|
fn rational(units : BigInt, divisor : Int32) -> Json {
  let denom = BigInt::from_int(divisor) << 1074
  let factor = gcd(units, denom)
  let n = units / factor
  let d = denom / factor
  {
    "numerator": n.to_string(),
    "denominator": d.to_string(),
    "decimal_approximation": decimal(n, d),
  }
}

///|
struct Extreme {
  exact : BigInt
  value : Json
  locator : Json
}

///|
struct Measure {
  counts : Map[String, Int32]
  mut total : BigInt
  mut minimum : Extreme?
  mut maximum : Extreme?
}

///|
fn measure() -> Measure {
  {
    counts: { "null": 0, "integer": 0, "real": 0, "text": 0, "blob": 0 },
    total: 0N,
    minimum: None,
    maximum: None,
  }
}

///|
fn Measure::add(
  self : Measure,
  data : Value,
  value : Json,
  locator : Json,
) -> Unit raise {
  let kind = text(value, "type")
  self.counts[kind] += 1
  if kind != "integer" && kind != "real" {
    return
  }
  let exact = scaled(data)
  self.total += exact
  let sample : Extreme = { exact, value, locator, }
  if self.minimum is None || (self.minimum is Some(old) && exact < old.exact) {
    self.minimum = Some(sample)
  }
  if self.maximum is None || (self.maximum is Some(old) && exact > old.exact) {
    self.maximum = Some(sample)
  }
}

///|
fn extreme(x : Extreme?) -> Json {
  match x {
    None => null
    Some(e) => { "value": e.value, "locator": e.locator }
  }
}

///|
fn Measure::json(self : Measure) -> Json {
  let count = self.counts["integer"] + self.counts["real"]
  {
    "storage_counts": self.counts,
    "numeric_count": count,
    "sum": if count == 0 {
      null
    } else {
      rational(self.total, 1)
    },
    "mean": if count == 0 {
      null
    } else {
      rational(self.total, count)
    },
    "minimum": extreme(self.minimum),
    "maximum": extreme(self.maximum),
  }
}
