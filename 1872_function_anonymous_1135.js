(ON8, jB2) => {
  var {
    defineProperty: pq1,
    getOwnPropertyDescriptor: cF4,
    getOwnPropertyNames: lF4
  } = Object;
  var pF4 = Object.prototype.hasOwnProperty;
  var uJ = (A, B) => pq1(A, "name", {
    value: B,
    configurable: true
  });
  var iF4 = (A, B) => {
    for (var Q in B) {
      pq1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var nF4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of lF4(B)) {
        if (!pF4.call(A, G) && G !== Q) {
          pq1(A, G, {
            get: () => B[G],
            enumerable: !(Z = cF4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var aF4 = A => nF4(pq1({}, "__esModule", {
    value: true
  }), A);
  var JB2 = {};
  iF4(JB2, {
    ALGORITHM_IDENTIFIER: () => gq1,
    ALGORITHM_IDENTIFIER_V4A: () => tF4,
    ALGORITHM_QUERY_PARAM: () => XB2,
    ALWAYS_UNSIGNABLE_HEADERS: () => UB2,
    AMZ_DATE_HEADER: () => F60,
    AMZ_DATE_QUERY_PARAM: () => I60,
    AUTH_HEADER: () => X60,
    CREDENTIAL_QUERY_PARAM: () => FB2,
    DATE_HEADER: () => HB2,
    EVENT_ALGORITHM_IDENTIFIER: () => wB2,
    EXPIRES_QUERY_PARAM: () => KB2,
    GENERATED_HEADERS: () => zB2,
    HOST_HEADER: () => rF4,
    KEY_TYPE_IDENTIFIER: () => V60,
    MAX_CACHE_SIZE: () => NB2,
    MAX_PRESIGNED_TTL: () => LB2,
    PROXY_HEADER_PATTERN: () => EB2,
    REGION_SET_PARAM: () => sF4,
    SEC_HEADER_PATTERN: () => $B2,
    SHA256_HEADER: () => lq1,
    SIGNATURE_HEADER: () => DB2,
    SIGNATURE_QUERY_PARAM: () => W60,
    SIGNED_HEADERS_QUERY_PARAM: () => VB2,
    SignatureV4: () => XV4,
    SignatureV4Base: () => SB2,
    TOKEN_HEADER: () => CB2,
    TOKEN_QUERY_PARAM: () => J60,
    UNSIGNABLE_PATTERNS: () => oF4,
    UNSIGNED_PAYLOAD: () => qB2,
    clearCredentialCache: () => AV4,
    createScope: () => mq1,
    getCanonicalHeaders: () => Z60,
    getCanonicalQuery: () => PB2,
    getPayloadHash: () => dq1,
    getSigningKey: () => MB2,
    hasHeader: () => OB2,
    moveHeadersToQuery: () => TB2,
    prepareRequest: () => Y60,
    signatureV4aContainer: () => FV4
  });
  jB2.exports = aF4(JB2);
  var GB2 = mB();
  var XB2 = "X-Amz-Algorithm";
  var FB2 = "X-Amz-Credential";
  var I60 = "X-Amz-Date";
  var VB2 = "X-Amz-SignedHeaders";
  var KB2 = "X-Amz-Expires";
  var W60 = "X-Amz-Signature";
  var J60 = "X-Amz-Security-Token";
  var sF4 = "X-Amz-Region-Set";
  var X60 = "authorization";
  var F60 = I60.toLowerCase();
  var HB2 = "date";
  var zB2 = [X60, F60, HB2];
  var DB2 = W60.toLowerCase();
  var lq1 = "x-amz-content-sha256";
  var CB2 = J60.toLowerCase();
  var rF4 = "host";
  var UB2 = {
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
  var EB2 = /^proxy-/;
  var $B2 = /^sec-/;
  var oF4 = [/^proxy-/i, /^sec-/i];
  var gq1 = "AWS4-HMAC-SHA256";
  var tF4 = "AWS4-ECDSA-P256-SHA256";
  var wB2 = "AWS4-HMAC-SHA256-PAYLOAD";
  var qB2 = "UNSIGNED-PAYLOAD";
  var NB2 = 50;
  var V60 = "aws4_request";
  var LB2 = 604800;
  var dk = cy();
  var eF4 = mB();
  var ys = {};
  var uq1 = [];
  var mq1 = uJ((A, B, Q) => `${A}/${B}/${Q}/${V60}`, "createScope");
  var MB2 = uJ(async (A, B, Q, Z, G) => {
    let Y = await YB2(A, B.secretAccessKey, B.accessKeyId);
    let I = `${Q}:${Z}:${G}:${dk.toHex(Y)}:${B.sessionToken}`;
    if (I in ys) {
      return ys[I];
    }
    uq1.push(I);
    while (uq1.length > NB2) {
      delete ys[uq1.shift()];
    }
    let W = `AWS4${B.secretAccessKey}`;
    for (let J of [Q, Z, G, V60]) {
      W = await YB2(A, W, J);
    }
    return ys[I] = W;
  }, "getSigningKey");
  var AV4 = uJ(() => {
    uq1.length = 0;
    Object.keys(ys).forEach(A => {
      delete ys[A];
    });
  }, "clearCredentialCache");
  var YB2 = uJ((A, B, Q) => {
    let Z = new A(B);
    Z.update(eF4.toUint8Array(Q));
    return Z.digest();
  }, "hmac");
  var Z60 = uJ(({
    headers: A
  }, B, Q) => {
    let Z = {};
    for (let G of Object.keys(A).sort()) {
      if (A[G] == null) {
        continue;
      }
      let Y = G.toLowerCase();
      if (Y in UB2 || B?.has(Y) || EB2.test(Y) || $B2.test(Y)) {
        if (!Q || Q && !Q.has(Y)) {
          continue;
        }
      }
      Z[Y] = A[G].trim().replace(/\s+/g, " ");
    }
    return Z;
  }, "getCanonicalHeaders");
  var BV4 = e22();
  var QV4 = mB();
  var dq1 = uJ(async ({
    headers: A,
    body: B
  }, Q) => {
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === lq1) {
        return A[Z];
      }
    }
    if (B == null) {
      return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    } else if (typeof B === "string" || ArrayBuffer.isView(B) || BV4.isArrayBuffer(B)) {
      let Z = new Q();
      Z.update(QV4.toUint8Array(B));
      return dk.toHex(await Z.digest());
    }
    return qB2;
  }, "getPayloadHash");
  var IB2 = mB();
  var ZV4 = class {
    static {
      uJ(this, "HeaderFormatter");
    }
    format(A) {
      let B = [];
      for (let G of Object.keys(A)) {
        let Y = IB2.fromUtf8(G);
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
          let I = IB2.fromUtf8(A.value);
          let W = new DataView(new ArrayBuffer(3 + I.byteLength));
          W.setUint8(0, 7);
          W.setUint16(1, I.byteLength, false);
          let J = new Uint8Array(W.buffer);
          J.set(I, 3);
          return J;
        case "timestamp":
          let X = new Uint8Array(9);
          X[0] = 8;
          X.set(YV4.fromNumber(A.value.valueOf()).bytes, 1);
          return X;
        case "uuid":
          if (!GV4.test(A.value)) {
            throw new Error(`Invalid UUID received: ${A.value}`);
          }
          let F = new Uint8Array(17);
          F[0] = 9;
          F.set(dk.fromHex(A.value.replace(/\-/g, "")), 1);
          return F;
      }
    }
  };
  var GV4 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  var YV4 = class A {
    constructor(B) {
      this.bytes = B;
      if (B.byteLength !== 8) {
        throw new Error("Int64 buffers must be exactly 8 bytes");
      }
    }
    static {
      uJ(this, "Int64");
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
        G60(Q);
      }
      return new A(Q);
    }
    valueOf() {
      let B = this.bytes.slice(0);
      let Q = B[0] & 128;
      if (Q) {
        G60(B);
      }
      return parseInt(dk.toHex(B), 16) * (Q ? -1 : 1);
    }
    toString() {
      return String(this.valueOf());
    }
  };
  function G60(A) {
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
  uJ(G60, "negate");
  var OB2 = uJ((A, B) => {
    A = A.toLowerCase();
    for (let Q of Object.keys(B)) {
      if (A === Q.toLowerCase()) {
        return true;
      }
    }
    return false;
  }, "hasHeader");
  var RB2 = BV();
  var TB2 = uJ((A, B = {}) => {
    let {
      headers: Q,
      query: Z = {}
    } = RB2.HttpRequest.clone(A);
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
  var Y60 = uJ(A => {
    A = RB2.HttpRequest.clone(A);
    for (let B of Object.keys(A.headers)) {
      if (zB2.indexOf(B.toLowerCase()) > -1) {
        delete A.headers[B];
      }
    }
    return A;
  }, "prepareRequest");
  var WB2 = D8();
  var IV4 = mB();
  var cq1 = ZB2();
  var PB2 = uJ(({
    query: A = {}
  }) => {
    let B = [];
    let Q = {};
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === DB2) {
        continue;
      }
      let G = cq1.escapeUri(Z);
      B.push(G);
      let Y = A[Z];
      if (typeof Y === "string") {
        Q[G] = `${G}=${cq1.escapeUri(Y)}`;
      } else if (Array.isArray(Y)) {
        Q[G] = Y.slice(0).reduce((I, W) => I.concat([`${G}=${cq1.escapeUri(W)}`]), []).sort().join("&");
      }
    }
    return B.sort().map(Z => Q[Z]).filter(Z => Z).join("&");
  }, "getCanonicalQuery");
  var WV4 = uJ(A => JV4(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601");
  var JV4 = uJ(A => {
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
  var SB2 = class {
    static {
      uJ(this, "SignatureV4Base");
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
      this.regionProvider = WB2.normalizeProvider(Q);
      this.credentialProvider = WB2.normalizeProvider(B);
    }
    createCanonicalRequest(A, B, Q) {
      let Z = Object.keys(B).sort();
      return `${A.method}
${this.getCanonicalPath(A)}
${PB2(A)}
${Z.map(G => `${G}:${B[G]}`).join(`
`)}

${Z.join(";")}
${Q}`;
    }
    async createStringToSign(A, B, Q, Z) {
      let G = new this.sha256();
      G.update(IV4.toUint8Array(Q));
      let Y = await G.digest();
      return `${Z}
${A}
${B}
${dk.toHex(Y)}`;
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
        return cq1.escapeUri(Q).replace(/%2F/g, "/");
      }
      return A;
    }
    validateResolvedCredentials(A) {
      if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") {
        throw new Error("Resolved credential object is not valid");
      }
    }
    formatDate(A) {
      let B = WV4(A).replace(/[\-:]/g, "");
      return {
        longDate: B,
        shortDate: B.slice(0, 8)
      };
    }
    getCanonicalHeaderList(A) {
      return Object.keys(A).sort().join(";");
    }
  };
  var XV4 = class extends SB2 {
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
      this.headerFormatter = new ZV4();
    }
    static {
      uJ(this, "SignatureV4");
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
      if (Z > LB2) {
        return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
      }
      let z = mq1(H, V, X ?? this.service);
      let D = TB2(Y60(A), {
        unhoistableHeaders: Y,
        hoistableHeaders: W
      });
      if (F.sessionToken) {
        D.query[J60] = F.sessionToken;
      }
      D.query[XB2] = gq1;
      D.query[FB2] = `${F.accessKeyId}/${z}`;
      D.query[I60] = K;
      D.query[KB2] = Z.toString(10);
      let C = Z60(D, G, I);
      D.query[VB2] = this.getCanonicalHeaderList(C);
      D.query[W60] = await this.getSignature(K, z, this.getSigningKey(F, V, H, X), this.createCanonicalRequest(D, C, await dq1(A, this.sha256)));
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
      let X = mq1(W, I, Y ?? this.service);
      let F = await dq1({
        headers: {},
        body: B
      }, this.sha256);
      let V = new this.sha256();
      V.update(A);
      let K = dk.toHex(await V.digest());
      let H = [wB2, J, X, Z, K, F].join(`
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
      W.update(GB2.toUint8Array(A));
      return dk.toHex(await W.digest());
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
      let J = Y60(A);
      let {
        longDate: X,
        shortDate: F
      } = this.formatDate(B);
      let V = mq1(F, W, Y ?? this.service);
      J.headers[F60] = X;
      if (I.sessionToken) {
        J.headers[CB2] = I.sessionToken;
      }
      let K = await dq1(J, this.sha256);
      if (!OB2(lq1, J.headers) && this.applyChecksum) {
        J.headers[lq1] = K;
      }
      let H = Z60(J, Z, Q);
      let z = await this.getSignature(X, V, this.getSigningKey(I, W, F, Y), this.createCanonicalRequest(J, H, K));
      J.headers[X60] = `${gq1} Credential=${I.accessKeyId}/${V}, SignedHeaders=${this.getCanonicalHeaderList(H)}, Signature=${z}`;
      return J;
    }
    async getSignature(A, B, Q, Z) {
      let G = await this.createStringToSign(A, B, Z, gq1);
      let Y = new this.sha256(await Q);
      Y.update(GB2.toUint8Array(G));
      return dk.toHex(await Y.digest());
    }
    getSigningKey(A, B, Q, Z) {
      return MB2(this.sha256, A, Q, B, Z || this.service);
    }
  };
  var FV4 = {
    SignatureV4a: null
  };
}