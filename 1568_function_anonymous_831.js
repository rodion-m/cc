(kV8, uEA) => {
  var {
    defineProperty: qC1,
    getOwnPropertyDescriptor: NC9,
    getOwnPropertyNames: LC9
  } = Object;
  var MC9 = Object.prototype.hasOwnProperty;
  var jJ = (A, B) => qC1(A, "name", {
    value: B,
    configurable: true
  });
  var OC9 = (A, B) => {
    for (var Q in B) {
      qC1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var RC9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of LC9(B)) {
        if (!MC9.call(A, G) && G !== Q) {
          qC1(A, G, {
            get: () => B[G],
            enumerable: !(Z = NC9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var TC9 = A => RC9(qC1({}, "__esModule", {
    value: true
  }), A);
  var EEA = {};
  OC9(EEA, {
    ALGORITHM_IDENTIFIER: () => DC1,
    ALGORITHM_IDENTIFIER_V4A: () => yC9,
    ALGORITHM_QUERY_PARAM: () => $EA,
    ALWAYS_UNSIGNABLE_HEADERS: () => TEA,
    AMZ_DATE_HEADER: () => pt1,
    AMZ_DATE_QUERY_PARAM: () => mt1,
    AUTH_HEADER: () => lt1,
    CREDENTIAL_QUERY_PARAM: () => wEA,
    DATE_HEADER: () => LEA,
    EVENT_ALGORITHM_IDENTIFIER: () => jEA,
    EXPIRES_QUERY_PARAM: () => NEA,
    GENERATED_HEADERS: () => MEA,
    HOST_HEADER: () => SC9,
    KEY_TYPE_IDENTIFIER: () => it1,
    MAX_CACHE_SIZE: () => kEA,
    MAX_PRESIGNED_TTL: () => _EA,
    PROXY_HEADER_PATTERN: () => PEA,
    REGION_SET_PARAM: () => PC9,
    SEC_HEADER_PATTERN: () => SEA,
    SHA256_HEADER: () => wC1,
    SIGNATURE_HEADER: () => OEA,
    SIGNATURE_QUERY_PARAM: () => dt1,
    SIGNED_HEADERS_QUERY_PARAM: () => qEA,
    SignatureV4: () => dC9,
    SignatureV4Base: () => gEA,
    TOKEN_HEADER: () => REA,
    TOKEN_QUERY_PARAM: () => ct1,
    UNSIGNABLE_PATTERNS: () => jC9,
    UNSIGNED_PAYLOAD: () => yEA,
    clearCredentialCache: () => _C9,
    createScope: () => UC1,
    getCanonicalHeaders: () => ht1,
    getCanonicalQuery: () => hEA,
    getPayloadHash: () => EC1,
    getSigningKey: () => xEA,
    hasHeader: () => vEA,
    moveHeadersToQuery: () => fEA,
    prepareRequest: () => ut1,
    signatureV4aContainer: () => cC9
  });
  uEA.exports = TC9(EEA);
  var zEA = mB();
  var $EA = "X-Amz-Algorithm";
  var wEA = "X-Amz-Credential";
  var mt1 = "X-Amz-Date";
  var qEA = "X-Amz-SignedHeaders";
  var NEA = "X-Amz-Expires";
  var dt1 = "X-Amz-Signature";
  var ct1 = "X-Amz-Security-Token";
  var PC9 = "X-Amz-Region-Set";
  var lt1 = "authorization";
  var pt1 = mt1.toLowerCase();
  var LEA = "date";
  var MEA = [lt1, pt1, LEA];
  var OEA = dt1.toLowerCase();
  var wC1 = "x-amz-content-sha256";
  var REA = ct1.toLowerCase();
  var SC9 = "host";
  var TEA = {
    authorization: true,
    "cache-control": true,
    connection: true,
    expect: true,
    from: true,
    "keep-alive": true,
    "max-forwards": true,
    pragma: true,
    referer: true,
    te: true,
    trailer: true,
    "transfer-encoding": true,
    upgrade: true,
    "user-agent": true,
    "x-amzn-trace-id": true
  };
  var PEA = /^proxy-/;
  var SEA = /^sec-/;
  var jC9 = [/^proxy-/i, /^sec-/i];
  var DC1 = "AWS4-HMAC-SHA256";
  var yC9 = "AWS4-ECDSA-P256-SHA256";
  var jEA = "AWS4-HMAC-SHA256-PAYLOAD";
  var yEA = "UNSIGNED-PAYLOAD";
  var kEA = 50;
  var it1 = "aws4_request";
  var _EA = 604800;
  var iy = cy();
  var kC9 = mB();
  var Vn = {};
  var CC1 = [];
  var UC1 = jJ((A, B, Q) => `${A}/${B}/${Q}/${it1}`, "createScope");
  var xEA = jJ(async (A, B, Q, Z, G) => {
    let Y = await DEA(A, B.secretAccessKey, B.accessKeyId);
    let I = `${Q}:${Z}:${G}:${iy.toHex(Y)}:${B.sessionToken}`;
    if (I in Vn) {
      return Vn[I];
    }
    CC1.push(I);
    while (CC1.length > kEA) {
      delete Vn[CC1.shift()];
    }
    let W = `AWS4${B.secretAccessKey}`;
    for (let J of [Q, Z, G, it1]) {
      W = await DEA(A, W, J);
    }
    return Vn[I] = W;
  }, "getSigningKey");
  var _C9 = jJ(() => {
    CC1.length = 0;
    Object.keys(Vn).forEach(A => {
      delete Vn[A];
    });
  }, "clearCredentialCache");
  var DEA = jJ((A, B, Q) => {
    let Z = new A(B);
    Z.update(kC9.toUint8Array(Q));
    return Z.digest();
  }, "hmac");
  var ht1 = jJ(({
    headers: A
  }, B, Q) => {
    let Z = {};
    for (let G of Object.keys(A).sort()) {
      if (A[G] == null) {
        continue;
      }
      let Y = G.toLowerCase();
      if (Y in TEA || B?.has(Y) || PEA.test(Y) || SEA.test(Y)) {
        if (!Q || Q && !Q.has(Y)) {
          continue;
        }
      }
      Z[Y] = A[G].trim().replace(/\s+/g, " ");
    }
    return Z;
  }, "getCanonicalHeaders");
  var xC9 = XEA();
  var vC9 = mB();
  var EC1 = jJ(async ({
    headers: A,
    body: B
  }, Q) => {
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === wC1) {
        return A[Z];
      }
    }
    if (B == null) {
      return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    } else if (typeof B === "string" || ArrayBuffer.isView(B) || xC9.isArrayBuffer(B)) {
      let Z = new Q();
      Z.update(vC9.toUint8Array(B));
      return iy.toHex(await Z.digest());
    }
    return yEA;
  }, "getPayloadHash");
  var CEA = mB();
  var bC9 = class {
    static {
      jJ(this, "HeaderFormatter");
    }
    format(A) {
      let B = [];
      for (let G of Object.keys(A)) {
        let Y = CEA.fromUtf8(G);
        B.push(Uint8Array.from([Y.byteLength]), Y, this.formatHeaderValue(A[G]));
      }
      let Q = new Uint8Array(B.reduce((G, Y) => G + Y.byteLength, 0));
      let Z = 0;
      for (let G of B) {
        Q.set(G, Z);
        Z += G.byteLength;
      }
      return Q;
    }
    formatHeaderValue(A) {
      switch (A.type) {
        case "boolean":
          return Uint8Array.from([A.value ? 0 : 1]);
        case "byte":
          return Uint8Array.from([2, A.value]);
        case "short":
          let B = new DataView(new ArrayBuffer(3));
          B.setUint8(0, 3);
          B.setInt16(1, A.value, false);
          return new Uint8Array(B.buffer);
        case "integer":
          let Q = new DataView(new ArrayBuffer(5));
          Q.setUint8(0, 4);
          Q.setInt32(1, A.value, false);
          return new Uint8Array(Q.buffer);
        case "long":
          let Z = new Uint8Array(9);
          Z[0] = 5;
          Z.set(A.value.bytes, 1);
          return Z;
        case "binary":
          let G = new DataView(new ArrayBuffer(3 + A.value.byteLength));
          G.setUint8(0, 6);
          G.setUint16(1, A.value.byteLength, false);
          let Y = new Uint8Array(G.buffer);
          Y.set(A.value, 3);
          return Y;
        case "string":
          let I = CEA.fromUtf8(A.value);
          let W = new DataView(new ArrayBuffer(3 + I.byteLength));
          W.setUint8(0, 7);
          W.setUint16(1, I.byteLength, false);
          let J = new Uint8Array(W.buffer);
          J.set(I, 3);
          return J;
        case "timestamp":
          let X = new Uint8Array(9);
          X[0] = 8;
          X.set(hC9.fromNumber(A.value.valueOf()).bytes, 1);
          return X;
        case "uuid":
          if (!fC9.test(A.value)) {
            throw new Error(`Invalid UUID received: ${A.value}`);
          }
          let F = new Uint8Array(17);
          F[0] = 9;
          F.set(iy.fromHex(A.value.replace(/\-/g, "")), 1);
          return F;
      }
    }
  };
  var fC9 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  var hC9 = class A {
    constructor(B) {
      this.bytes = B;
      if (B.byteLength !== 8) {
        throw new Error("Int64 buffers must be exactly 8 bytes");
      }
    }
    static {
      jJ(this, "Int64");
    }
    static fromNumber(B) {
      if (B > 9223372036854776000 || B < -9223372036854776000) {
        throw new Error(`${B} is too large (or, if negative, too small) to represent as an Int64`);
      }
      let Q = new Uint8Array(8);
      for (let Z = 7, G = Math.abs(Math.round(B)); Z > -1 && G > 0; Z--, G /= 256) {
        Q[Z] = G;
      }
      if (B < 0) {
        gt1(Q);
      }
      return new A(Q);
    }
    valueOf() {
      let B = this.bytes.slice(0);
      let Q = B[0] & 128;
      if (Q) {
        gt1(B);
      }
      return parseInt(iy.toHex(B), 16) * (Q ? -1 : 1);
    }
    toString() {
      return String(this.valueOf());
    }
  };
  function gt1(A) {
    for (let B = 0; B < 8; B++) {
      A[B] ^= 255;
    }
    for (let B = 7; B > -1; B--) {
      A[B]++;
      if (A[B] !== 0) {
        break;
      }
    }
  }
  jJ(gt1, "negate");
  var vEA = jJ((A, B) => {
    A = A.toLowerCase();
    for (let Q of Object.keys(B)) {
      if (A === Q.toLowerCase()) {
        return true;
      }
    }
    return false;
  }, "hasHeader");
  var bEA = jK();
  var fEA = jJ((A, B = {}) => {
    let {
      headers: Q,
      query: Z = {}
    } = bEA.HttpRequest.clone(A);
    for (let G of Object.keys(Q)) {
      let Y = G.toLowerCase();
      if (Y.slice(0, 6) === "x-amz-" && !B.unhoistableHeaders?.has(Y) || B.hoistableHeaders?.has(Y)) {
        Z[G] = Q[G];
        delete Q[G];
      }
    }
    return {
      ...A,
      headers: Q,
      query: Z
    };
  }, "moveHeadersToQuery");
  var ut1 = jJ(A => {
    A = bEA.HttpRequest.clone(A);
    for (let B of Object.keys(A.headers)) {
      if (MEA.indexOf(B.toLowerCase()) > -1) {
        delete A.headers[B];
      }
    }
    return A;
  }, "prepareRequest");
  var UEA = D8();
  var gC9 = mB();
  var $C1 = HEA();
  var hEA = jJ(({
    query: A = {}
  }) => {
    let B = [];
    let Q = {};
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === OEA) {
        continue;
      }
      let G = $C1.escapeUri(Z);
      B.push(G);
      let Y = A[Z];
      if (typeof Y === "string") {
        Q[G] = `${G}=${$C1.escapeUri(Y)}`;
      } else if (Array.isArray(Y)) {
        Q[G] = Y.slice(0).reduce((I, W) => I.concat([`${G}=${$C1.escapeUri(W)}`]), []).sort().join("&");
      }
    }
    return B.sort().map(Z => Q[Z]).filter(Z => Z).join("&");
  }, "getCanonicalQuery");
  var uC9 = jJ(A => mC9(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601");
  var mC9 = jJ(A => {
    if (typeof A === "number") {
      return new Date(A * 1000);
    }
    if (typeof A === "string") {
      if (Number(A)) {
        return new Date(Number(A) * 1000);
      }
      return new Date(A);
    }
    return A;
  }, "toDate");
  var gEA = class {
    static {
      jJ(this, "SignatureV4Base");
    }
    constructor({
      applyChecksum: A,
      credentials: B,
      region: Q,
      service: Z,
      sha256: G,
      uriEscapePath: Y = true
    }) {
      this.service = Z;
      this.sha256 = G;
      this.uriEscapePath = Y;
      this.applyChecksum = typeof A === "boolean" ? A : true;
      this.regionProvider = UEA.normalizeProvider(Q);
      this.credentialProvider = UEA.normalizeProvider(B);
    }
    createCanonicalRequest(A, B, Q) {
      let Z = Object.keys(B).sort();
      return `${A.method}
${this.getCanonicalPath(A)}
${hEA(A)}
${Z.map(G => `${G}:${B[G]}`).join(`
`)}

${Z.join(";")}
${Q}`;
    }
    async createStringToSign(A, B, Q, Z) {
      let G = new this.sha256();
      G.update(gC9.toUint8Array(Q));
      let Y = await G.digest();
      return `${Z}
${A}
${B}
${iy.toHex(Y)}`;
    }
    getCanonicalPath({
      path: A
    }) {
      if (this.uriEscapePath) {
        let B = [];
        for (let G of A.split("/")) {
          if (G?.length === 0) {
            continue;
          }
          if (G === ".") {
            continue;
          }
          if (G === "..") {
            B.pop();
          } else {
            B.push(G);
          }
        }
        let Q = `${A?.startsWith("/") ? "/" : ""}${B.join("/")}${B.length > 0 && A?.endsWith("/") ? "/" : ""}`;
        return $C1.escapeUri(Q).replace(/%2F/g, "/");
      }
      return A;
    }
    validateResolvedCredentials(A) {
      if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") {
        throw new Error("Resolved credential object is not valid");
      }
    }
    formatDate(A) {
      let B = uC9(A).replace(/[\-:]/g, "");
      return {
        longDate: B,
        shortDate: B.slice(0, 8)
      };
    }
    getCanonicalHeaderList(A) {
      return Object.keys(A).sort().join(";");
    }
  };
  var dC9 = class extends gEA {
    constructor({
      applyChecksum: A,
      credentials: B,
      region: Q,
      service: Z,
      sha256: G,
      uriEscapePath: Y = true
    }) {
      super({
        applyChecksum: A,
        credentials: B,
        region: Q,
        service: Z,
        sha256: G,
        uriEscapePath: Y
      });
      this.headerFormatter = new bC9();
    }
    static {
      jJ(this, "SignatureV4");
    }
    async presign(A, B = {}) {
      let {
        signingDate: Q = new Date(),
        expiresIn: Z = 3600,
        unsignableHeaders: G,
        unhoistableHeaders: Y,
        signableHeaders: I,
        hoistableHeaders: W,
        signingRegion: J,
        signingService: X
      } = B;
      let F = await this.credentialProvider();
      this.validateResolvedCredentials(F);
      let V = J ?? (await this.regionProvider());
      let {
        longDate: K,
        shortDate: H
      } = this.formatDate(Q);
      if (Z > _EA) {
        return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
      }
      let z = UC1(H, V, X ?? this.service);
      let D = fEA(ut1(A), {
        unhoistableHeaders: Y,
        hoistableHeaders: W
      });
      if (F.sessionToken) {
        D.query[ct1] = F.sessionToken;
      }
      D.query[$EA] = DC1;
      D.query[wEA] = `${F.accessKeyId}/${z}`;
      D.query[mt1] = K;
      D.query[NEA] = Z.toString(10);
      let C = ht1(D, G, I);
      D.query[qEA] = this.getCanonicalHeaderList(C);
      D.query[dt1] = await this.getSignature(K, z, this.getSigningKey(F, V, H, X), this.createCanonicalRequest(D, C, await EC1(A, this.sha256)));
      return D;
    }
    async sign(A, B) {
      if (typeof A === "string") {
        return this.signString(A, B);
      } else if (A.headers && A.payload) {
        return this.signEvent(A, B);
      } else if (A.message) {
        return this.signMessage(A, B);
      } else {
        return this.signRequest(A, B);
      }
    }
    async signEvent({
      headers: A,
      payload: B
    }, {
      signingDate: Q = new Date(),
      priorSignature: Z,
      signingRegion: G,
      signingService: Y
    }) {
      let I = G ?? (await this.regionProvider());
      let {
        shortDate: W,
        longDate: J
      } = this.formatDate(Q);
      let X = UC1(W, I, Y ?? this.service);
      let F = await EC1({
        headers: {},
        body: B
      }, this.sha256);
      let V = new this.sha256();
      V.update(A);
      let K = iy.toHex(await V.digest());
      let H = [jEA, J, X, Z, K, F].join(`
`);
      return this.signString(H, {
        signingDate: Q,
        signingRegion: I,
        signingService: Y
      });
    }
    async signMessage(A, {
      signingDate: B = new Date(),
      signingRegion: Q,
      signingService: Z
    }) {
      return this.signEvent({
        headers: this.headerFormatter.format(A.message.headers),
        payload: A.message.body
      }, {
        signingDate: B,
        signingRegion: Q,
        signingService: Z,
        priorSignature: A.priorSignature
      }).then(Y => {
        return {
          message: A.message,
          signature: Y
        };
      });
    }
    async signString(A, {
      signingDate: B = new Date(),
      signingRegion: Q,
      signingService: Z
    } = {}) {
      let G = await this.credentialProvider();
      this.validateResolvedCredentials(G);
      let Y = Q ?? (await this.regionProvider());
      let {
        shortDate: I
      } = this.formatDate(B);
      let W = new this.sha256(await this.getSigningKey(G, Y, I, Z));
      W.update(zEA.toUint8Array(A));
      return iy.toHex(await W.digest());
    }
    async signRequest(A, {
      signingDate: B = new Date(),
      signableHeaders: Q,
      unsignableHeaders: Z,
      signingRegion: G,
      signingService: Y
    } = {}) {
      let I = await this.credentialProvider();
      this.validateResolvedCredentials(I);
      let W = G ?? (await this.regionProvider());
      let J = ut1(A);
      let {
        longDate: X,
        shortDate: F
      } = this.formatDate(B);
      let V = UC1(F, W, Y ?? this.service);
      J.headers[pt1] = X;
      if (I.sessionToken) {
        J.headers[REA] = I.sessionToken;
      }
      let K = await EC1(J, this.sha256);
      if (!vEA(wC1, J.headers) && this.applyChecksum) {
        J.headers[wC1] = K;
      }
      let H = ht1(J, Z, Q);
      let z = await this.getSignature(X, V, this.getSigningKey(I, W, F, Y), this.createCanonicalRequest(J, H, K));
      J.headers[lt1] = `${DC1} Credential=${I.accessKeyId}/${V}, SignedHeaders=${this.getCanonicalHeaderList(H)}, Signature=${z}`;
      return J;
    }
    async getSignature(A, B, Q, Z) {
      let G = await this.createStringToSign(A, B, Z, DC1);
      let Y = new this.sha256(await Q);
      Y.update(zEA.toUint8Array(G));
      return iy.toHex(await Y.digest());
    }
    getSigningKey(A, B, Q, Z) {
      return xEA(this.sha256, A, Q, B, Z || this.service);
    }
  };
  var cC9 = {
    SignatureV4a: null
  };
}