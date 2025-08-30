(Iw8, f12) => {
  function LI4(A) {
    for (let B = 0; B < A.length; ++B) {
      let Q = A.charCodeAt(B);
      if (Q >= 0 && Q <= 8 || Q >= 10 && Q <= 31 || Q === 127) {
        return true;
      }
    }
    return false;
  }
  function _12(A) {
    for (let B = 0; B < A.length; ++B) {
      let Q = A.charCodeAt(B);
      if (Q < 33 || Q > 126 || Q === 34 || Q === 40 || Q === 41 || Q === 60 || Q === 62 || Q === 64 || Q === 44 || Q === 59 || Q === 58 || Q === 92 || Q === 47 || Q === 91 || Q === 93 || Q === 63 || Q === 61 || Q === 123 || Q === 125) {
        throw new Error("Invalid cookie name");
      }
    }
  }
  function x12(A) {
    let B = A.length;
    let Q = 0;
    if (A[0] === "\"") {
      if (B === 1 || A[B - 1] !== "\"") {
        throw new Error("Invalid cookie value");
      }
      --B;
      ++Q;
    }
    while (Q < B) {
      let Z = A.charCodeAt(Q++);
      if (Z < 33 || Z > 126 || Z === 34 || Z === 44 || Z === 59 || Z === 92) {
        throw new Error("Invalid cookie value");
      }
    }
  }
  function v12(A) {
    for (let B = 0; B < A.length; ++B) {
      let Q = A.charCodeAt(B);
      if (Q < 32 || Q === 127 || Q === 59) {
        throw new Error("Invalid cookie path");
      }
    }
  }
  function MI4(A) {
    if (A.startsWith("-") || A.endsWith(".") || A.endsWith("-")) {
      throw new Error("Invalid cookie domain");
    }
  }
  var OI4 = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var RI4 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var ew1 = Array(61).fill(0).map((A, B) => B.toString().padStart(2, "0"));
  function b12(A) {
    if (typeof A === "number") {
      A = new Date(A);
    }
    return `${OI4[A.getUTCDay()]}, ${ew1[A.getUTCDate()]} ${RI4[A.getUTCMonth()]} ${A.getUTCFullYear()} ${ew1[A.getUTCHours()]}:${ew1[A.getUTCMinutes()]}:${ew1[A.getUTCSeconds()]} GMT`;
  }
  function TI4(A) {
    if (A < 0) {
      throw new Error("Invalid cookie max-age");
    }
  }
  function PI4(A) {
    if (A.name.length === 0) {
      return null;
    }
    _12(A.name);
    x12(A.value);
    let B = [`${A.name}=${A.value}`];
    if (A.name.startsWith("__Secure-")) {
      A.secure = true;
    }
    if (A.name.startsWith("__Host-")) {
      A.secure = true;
      A.domain = null;
      A.path = "/";
    }
    if (A.secure) {
      B.push("Secure");
    }
    if (A.httpOnly) {
      B.push("HttpOnly");
    }
    if (typeof A.maxAge === "number") {
      TI4(A.maxAge);
      B.push(`Max-Age=${A.maxAge}`);
    }
    if (A.domain) {
      MI4(A.domain);
      B.push(`Domain=${A.domain}`);
    }
    if (A.path) {
      v12(A.path);
      B.push(`Path=${A.path}`);
    }
    if (A.expires && A.expires.toString() !== "Invalid Date") {
      B.push(`Expires=${b12(A.expires)}`);
    }
    if (A.sameSite) {
      B.push(`SameSite=${A.sameSite}`);
    }
    for (let Q of A.unparsed) {
      if (!Q.includes("=")) {
        throw new Error("Invalid unparsed");
      }
      let [Z, ...G] = Q.split("=");
      B.push(`${Z.trim()}=${G.join("=")}`);
    }
    return B.join("; ");
  }
  f12.exports = {
    isCTLExcludingHtab: LI4,
    validateCookieName: _12,
    validateCookiePath: v12,
    validateCookieValue: x12,
    toIMFDate: b12,
    stringify: PI4
  };
}