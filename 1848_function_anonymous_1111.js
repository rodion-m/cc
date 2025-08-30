(Jw8, m12) => {
  var {
    parseSetCookie: xI4
  } = g12();
  var {
    stringify: vI4
  } = j40();
  var {
    webidl: v6
  } = gJ();
  var {
    Headers: Bq1
  } = Xg();
  function bI4(A) {
    v6.argumentLengthCheck(arguments, 1, "getCookies");
    v6.brandCheck(A, Bq1, {
      strict: false
    });
    let B = A.get("cookie");
    let Q = {};
    if (!B) {
      return Q;
    }
    for (let Z of B.split(";")) {
      let [G, ...Y] = Z.split("=");
      Q[G.trim()] = Y.join("=");
    }
    return Q;
  }
  function fI4(A, B, Q) {
    v6.brandCheck(A, Bq1, {
      strict: false
    });
    let Z = "deleteCookie";
    v6.argumentLengthCheck(arguments, 2, Z);
    B = v6.converters.DOMString(B, Z, "name");
    Q = v6.converters.DeleteCookieAttributes(Q);
    u12(A, {
      name: B,
      value: "",
      expires: new Date(0),
      ...Q
    });
  }
  function hI4(A) {
    v6.argumentLengthCheck(arguments, 1, "getSetCookies");
    v6.brandCheck(A, Bq1, {
      strict: false
    });
    let B = A.getSetCookie();
    if (!B) {
      return [];
    }
    return B.map(Q => xI4(Q));
  }
  function u12(A, B) {
    v6.argumentLengthCheck(arguments, 2, "setCookie");
    v6.brandCheck(A, Bq1, {
      strict: false
    });
    B = v6.converters.Cookie(B);
    let Q = vI4(B);
    if (Q) {
      A.append("Set-Cookie", Q);
    }
  }
  v6.converters.DeleteCookieAttributes = v6.dictionaryConverter([{
    converter: v6.nullableConverter(v6.converters.DOMString),
    key: "path",
    defaultValue: () => null
  }, {
    converter: v6.nullableConverter(v6.converters.DOMString),
    key: "domain",
    defaultValue: () => null
  }]);
  v6.converters.Cookie = v6.dictionaryConverter([{
    converter: v6.converters.DOMString,
    key: "name"
  }, {
    converter: v6.converters.DOMString,
    key: "value"
  }, {
    converter: v6.nullableConverter(A => {
      if (typeof A === "number") {
        return v6.converters["unsigned long long"](A);
      }
      return new Date(A);
    }),
    key: "expires",
    defaultValue: () => null
  }, {
    converter: v6.nullableConverter(v6.converters["long long"]),
    key: "maxAge",
    defaultValue: () => null
  }, {
    converter: v6.nullableConverter(v6.converters.DOMString),
    key: "domain",
    defaultValue: () => null
  }, {
    converter: v6.nullableConverter(v6.converters.DOMString),
    key: "path",
    defaultValue: () => null
  }, {
    converter: v6.nullableConverter(v6.converters.boolean),
    key: "secure",
    defaultValue: () => null
  }, {
    converter: v6.nullableConverter(v6.converters.boolean),
    key: "httpOnly",
    defaultValue: () => null
  }, {
    converter: v6.converters.USVString,
    key: "sameSite",
    allowedValues: ["Strict", "Lax", "None"]
  }, {
    converter: v6.sequenceConverter(v6.converters.DOMString),
    key: "unparsed",
    defaultValue: () => new Array(0)
  }]);
  m12.exports = {
    getCookies: bI4,
    deleteCookie: fI4,
    getSetCookies: hI4,
    setCookie: u12
  };
}