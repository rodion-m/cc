(i$8, NeA) => {
  var {
    Headers: EeA,
    HeadersList: HeA,
    fill: zG4,
    getHeadersGuard: DG4,
    setHeadersGuard: $eA,
    setHeadersList: weA
  } = Xg();
  var {
    extractBody: zeA,
    cloneBody: CG4,
    mixinBody: UG4,
    hasFinalizationRegistry: EG4,
    streamRegistry: $G4,
    bodyUnusable: wG4
  } = la();
  var V40 = s4();
  var DeA = X1("node:util");
  var {
    kEnumerableProperty: Lz
  } = V40;
  var {
    isValidReasonPhrase: qG4,
    isCancelled: NG4,
    isAborted: LG4,
    isBlobLike: MG4,
    serializeJavascriptValueToJSONString: OG4,
    isErrorLike: RG4,
    isomorphicEncode: TG4,
    environmentSettingsObject: PG4
  } = $z();
  var {
    redirectStatusSet: SG4,
    nullBodyStatus: jG4
  } = n41();
  var {
    kState: MG,
    kHeaders: JT
  } = wk();
  var {
    webidl: N4
  } = gJ();
  var {
    FormData: yG4
  } = t41();
  var {
    URLSerializer: CeA
  } = gK();
  var {
    kConstruct: xw1
  } = VZ();
  var K40 = X1("node:assert");
  var {
    types: kG4
  } = X1("node:util");
  var _G4 = new TextEncoder("utf-8");
  class rX {
    static error() {
      return R61(vw1(), "immutable");
    }
    static json(A, B = {}) {
      N4.argumentLengthCheck(arguments, 1, "Response.json");
      if (B !== null) {
        B = N4.converters.ResponseInit(B);
      }
      let Q = _G4.encode(OG4(A));
      let Z = zeA(Q);
      let G = R61(Js({}), "response");
      UeA(G, B, {
        body: Z[0],
        type: "application/json"
      });
      return G;
    }
    static redirect(A, B = 302) {
      N4.argumentLengthCheck(arguments, 1, "Response.redirect");
      A = N4.converters.USVString(A);
      B = N4.converters["unsigned short"](B);
      let Q;
      try {
        Q = new URL(A, PG4.settingsObject.baseUrl);
      } catch (Y) {
        throw new TypeError(`Failed to parse URL from ${A}`, {
          cause: Y
        });
      }
      if (!SG4.has(B)) {
        throw new RangeError(`Invalid status code ${B}`);
      }
      let Z = R61(Js({}), "immutable");
      Z[MG].status = B;
      let G = TG4(CeA(Q));
      Z[MG].headersList.append("location", G, true);
      return Z;
    }
    constructor(A = null, B = {}) {
      N4.util.markAsUncloneable(this);
      if (A === xw1) {
        return;
      }
      if (A !== null) {
        A = N4.converters.BodyInit(A);
      }
      B = N4.converters.ResponseInit(B);
      this[MG] = Js({});
      this[JT] = new EeA(xw1);
      $eA(this[JT], "response");
      weA(this[JT], this[MG].headersList);
      let Q = null;
      if (A != null) {
        let [Z, G] = zeA(A);
        Q = {
          body: Z,
          type: G
        };
      }
      UeA(this, B, Q);
    }
    get type() {
      N4.brandCheck(this, rX);
      return this[MG].type;
    }
    get url() {
      N4.brandCheck(this, rX);
      let A = this[MG].urlList;
      let B = A[A.length - 1] ?? null;
      if (B === null) {
        return "";
      }
      return CeA(B, true);
    }
    get redirected() {
      N4.brandCheck(this, rX);
      return this[MG].urlList.length > 1;
    }
    get status() {
      N4.brandCheck(this, rX);
      return this[MG].status;
    }
    get ok() {
      N4.brandCheck(this, rX);
      return this[MG].status >= 200 && this[MG].status <= 299;
    }
    get statusText() {
      N4.brandCheck(this, rX);
      return this[MG].statusText;
    }
    get headers() {
      N4.brandCheck(this, rX);
      return this[JT];
    }
    get body() {
      N4.brandCheck(this, rX);
      if (this[MG].body) {
        return this[MG].body.stream;
      } else {
        return null;
      }
    }
    get bodyUsed() {
      N4.brandCheck(this, rX);
      return !!this[MG].body && V40.isDisturbed(this[MG].body.stream);
    }
    clone() {
      N4.brandCheck(this, rX);
      if (wG4(this)) {
        throw N4.errors.exception({
          header: "Response.clone",
          message: "Body has already been consumed."
        });
      }
      let A = H40(this[MG]);
      return R61(A, DG4(this[JT]));
    }
    [DeA.inspect.custom](A, B) {
      if (B.depth === null) {
        B.depth = 2;
      }
      B.colors ??= true;
      let Q = {
        status: this.status,
        statusText: this.statusText,
        headers: this.headers,
        body: this.body,
        bodyUsed: this.bodyUsed,
        ok: this.ok,
        redirected: this.redirected,
        type: this.type,
        url: this.url
      };
      return `Response ${DeA.formatWithOptions(B, Q)}`;
    }
  }
  UG4(rX);
  Object.defineProperties(rX.prototype, {
    type: Lz,
    url: Lz,
    status: Lz,
    ok: Lz,
    redirected: Lz,
    statusText: Lz,
    headers: Lz,
    clone: Lz,
    body: Lz,
    bodyUsed: Lz,
    [Symbol.toStringTag]: {
      value: "Response",
      configurable: true
    }
  });
  Object.defineProperties(rX, {
    json: Lz,
    redirect: Lz,
    error: Lz
  });
  function H40(A) {
    if (A.internalResponse) {
      return qeA(H40(A.internalResponse), A.type);
    }
    let B = Js({
      ...A,
      body: null
    });
    if (A.body != null) {
      B.body = CG4(B, A.body);
    }
    return B;
  }
  function Js(A) {
    return {
      aborted: false,
      rangeRequested: false,
      timingAllowPassed: false,
      requestIncludesCredentials: false,
      type: "default",
      status: 200,
      timingInfo: null,
      cacheState: "",
      statusText: "",
      ...A,
      headersList: A?.headersList ? new HeA(A?.headersList) : new HeA(),
      urlList: A?.urlList ? [...A.urlList] : []
    };
  }
  function vw1(A) {
    let B = RG4(A);
    return Js({
      type: "error",
      status: 0,
      error: B ? A : new Error(A ? String(A) : A),
      aborted: A && A.name === "AbortError"
    });
  }
  function xG4(A) {
    return A.type === "error" && A.status === 0;
  }
  function _w1(A, B) {
    B = {
      internalResponse: A,
      ...B
    };
    return new Proxy(A, {
      get(Q, Z) {
        if (Z in B) {
          return B[Z];
        } else {
          return Q[Z];
        }
      },
      set(Q, Z, G) {
        K40(!(Z in B));
        Q[Z] = G;
        return true;
      }
    });
  }
  function qeA(A, B) {
    if (B === "basic") {
      return _w1(A, {
        type: "basic",
        headersList: A.headersList
      });
    } else if (B === "cors") {
      return _w1(A, {
        type: "cors",
        headersList: A.headersList
      });
    } else if (B === "opaque") {
      return _w1(A, {
        type: "opaque",
        urlList: Object.freeze([]),
        status: 0,
        statusText: "",
        body: null
      });
    } else if (B === "opaqueredirect") {
      return _w1(A, {
        type: "opaqueredirect",
        status: 0,
        statusText: "",
        headersList: [],
        body: null
      });
    } else {
      K40(false);
    }
  }
  function vG4(A, B = null) {
    K40(NG4(A));
    if (LG4(A)) {
      return vw1(Object.assign(new DOMException("The operation was aborted.", "AbortError"), {
        cause: B
      }));
    } else {
      return vw1(Object.assign(new DOMException("Request was cancelled."), {
        cause: B
      }));
    }
  }
  function UeA(A, B, Q) {
    if (B.status !== null && (B.status < 200 || B.status > 599)) {
      throw new RangeError("init[\"status\"] must be in the range of 200 to 599, inclusive.");
    }
    if ("statusText" in B && B.statusText != null) {
      if (!qG4(String(B.statusText))) {
        throw new TypeError("Invalid statusText");
      }
    }
    if ("status" in B && B.status != null) {
      A[MG].status = B.status;
    }
    if ("statusText" in B && B.statusText != null) {
      A[MG].statusText = B.statusText;
    }
    if ("headers" in B && B.headers != null) {
      zG4(A[JT], B.headers);
    }
    if (Q) {
      if (jG4.includes(A.status)) {
        throw N4.errors.exception({
          header: "Response constructor",
          message: `Invalid response status code ${A.status}`
        });
      }
      A[MG].body = Q.body;
      if (Q.type != null && !A[MG].headersList.contains("content-type", true)) {
        A[MG].headersList.append("content-type", Q.type, true);
      }
    }
  }
  function R61(A, B) {
    let Q = new rX(xw1);
    Q[MG] = A;
    Q[JT] = new EeA(xw1);
    weA(Q[JT], A.headersList);
    $eA(Q[JT], B);
    if (EG4 && A.body?.stream) {
      $G4.register(Q, new WeakRef(A.body.stream));
    }
    return Q;
  }
  N4.converters.ReadableStream = N4.interfaceConverter(ReadableStream);
  N4.converters.FormData = N4.interfaceConverter(yG4);
  N4.converters.URLSearchParams = N4.interfaceConverter(URLSearchParams);
  N4.converters.XMLHttpRequestBodyInit = function (A, B, Q) {
    if (typeof A === "string") {
      return N4.converters.USVString(A, B, Q);
    }
    if (MG4(A)) {
      return N4.converters.Blob(A, B, Q, {
        strict: false
      });
    }
    if (ArrayBuffer.isView(A) || kG4.isArrayBuffer(A)) {
      return N4.converters.BufferSource(A, B, Q);
    }
    if (V40.isFormDataLike(A)) {
      return N4.converters.FormData(A, B, Q, {
        strict: false
      });
    }
    if (A instanceof URLSearchParams) {
      return N4.converters.URLSearchParams(A, B, Q);
    }
    return N4.converters.DOMString(A, B, Q);
  };
  N4.converters.BodyInit = function (A, B, Q) {
    if (A instanceof ReadableStream) {
      return N4.converters.ReadableStream(A, B, Q);
    }
    if (A?.[Symbol.asyncIterator]) {
      return A;
    }
    return N4.converters.XMLHttpRequestBodyInit(A, B, Q);
  };
  N4.converters.ResponseInit = N4.dictionaryConverter([{
    key: "status",
    converter: N4.converters["unsigned short"],
    defaultValue: () => 200
  }, {
    key: "statusText",
    converter: N4.converters.ByteString,
    defaultValue: () => ""
  }, {
    key: "headers",
    converter: N4.converters.HeadersInit
  }]);
  NeA.exports = {
    isNetworkError: xG4,
    makeNetworkError: vw1,
    makeResponse: Js,
    makeAppropriateNetworkError: vG4,
    filterResponse: qeA,
    Response: rX,
    cloneResponse: H40,
    fromInnerResponse: R61
  };
}