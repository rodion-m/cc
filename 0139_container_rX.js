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