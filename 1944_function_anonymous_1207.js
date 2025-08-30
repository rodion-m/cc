(dM8, UY2) => {
  var {
    defineProperty: rN1,
    getOwnPropertyDescriptor: wM4,
    getOwnPropertyNames: qM4
  } = Object;
  var NM4 = Object.prototype.hasOwnProperty;
  var iJ = (A, B) => rN1(A, "name", {
    value: B,
    configurable: true
  });
  var LM4 = (A, B) => {
    for (var Q in B) {
      rN1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var MM4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of qM4(B)) {
        if (!NM4.call(A, G) && G !== Q) {
          rN1(A, G, {
            get: () => B[G],
            enumerable: !(Z = wM4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var OM4 = A => MM4(rN1({}, "__esModule", {
    value: true
  }), A);
  var sG2 = {};
  LM4(sG2, {
    ALGORITHM_IDENTIFIER: () => lN1,
    ALGORITHM_IDENTIFIER_V4A: () => SM4,
    ALGORITHM_QUERY_PARAM: () => rG2,
    ALWAYS_UNSIGNABLE_HEADERS: () => GY2,
    AMZ_DATE_HEADER: () => X70,
    AMZ_DATE_QUERY_PARAM: () => Y70,
    AUTH_HEADER: () => J70,
    CREDENTIAL_QUERY_PARAM: () => oG2,
    DATE_HEADER: () => AY2,
    EVENT_ALGORITHM_IDENTIFIER: () => WY2,
    EXPIRES_QUERY_PARAM: () => eG2,
    GENERATED_HEADERS: () => BY2,
    HOST_HEADER: () => TM4,
    KEY_TYPE_IDENTIFIER: () => F70,
    MAX_CACHE_SIZE: () => XY2,
    MAX_PRESIGNED_TTL: () => FY2,
    PROXY_HEADER_PATTERN: () => YY2,
    REGION_SET_PARAM: () => RM4,
    SEC_HEADER_PATTERN: () => IY2,
    SHA256_HEADER: () => sN1,
    SIGNATURE_HEADER: () => QY2,
    SIGNATURE_QUERY_PARAM: () => I70,
    SIGNED_HEADERS_QUERY_PARAM: () => tG2,
    SignatureV4: () => uM4,
    SignatureV4Base: () => CY2,
    TOKEN_HEADER: () => ZY2,
    TOKEN_QUERY_PARAM: () => W70,
    UNSIGNABLE_PATTERNS: () => PM4,
    UNSIGNED_PAYLOAD: () => JY2,
    clearCredentialCache: () => yM4,
    createScope: () => iN1,
    getCanonicalHeaders: () => Q70,
    getCanonicalQuery: () => DY2,
    getPayloadHash: () => nN1,
    getSigningKey: () => VY2,
    hasHeader: () => KY2,
    moveHeadersToQuery: () => zY2,
    prepareRequest: () => G70,
    signatureV4aContainer: () => mM4
  });
  UY2.exports = OM4(sG2);
  var pG2 = mB();
  var rG2 = "X-Amz-Algorithm";
  var oG2 = "X-Amz-Credential";
  var Y70 = "X-Amz-Date";
  var tG2 = "X-Amz-SignedHeaders";
  var eG2 = "X-Amz-Expires";
  var I70 = "X-Amz-Signature";
  var W70 = "X-Amz-Security-Token";
  var RM4 = "X-Amz-Region-Set";
  var J70 = "authorization";
  var X70 = Y70.toLowerCase();
  var AY2 = "date";
  var BY2 = [J70, X70, AY2];
  var QY2 = I70.toLowerCase();
  var sN1 = "x-amz-content-sha256";
  var ZY2 = W70.toLowerCase();
  var TM4 = "host";
  var GY2 = {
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
  var YY2 = /^proxy-/;
  var IY2 = /^sec-/;
  var PM4 = [/^proxy-/i, /^sec-/i];
  var lN1 = "AWS4-HMAC-SHA256";
  var SM4 = "AWS4-ECDSA-P256-SHA256";
  var WY2 = "AWS4-HMAC-SHA256-PAYLOAD";
  var JY2 = "UNSIGNED-PAYLOAD";
  var XY2 = 50;
  var F70 = "aws4_request";
  var FY2 = 604800;
  var ek = cy();
  var jM4 = mB();
  var zr = {};
  var pN1 = [];
  var iN1 = iJ((A, B, Q) => `${A}/${B}/${Q}/${F70}`, "createScope");
  var VY2 = iJ(async (A, B, Q, Z, G) => {
    let Y = await iG2(A, B.secretAccessKey, B.accessKeyId);
    let I = `${Q}:${Z}:${G}:${ek.toHex(Y)}:${B.sessionToken}`;
    if (I in zr) {
      return zr[I];
    }
    pN1.push(I);
    while (pN1.length > XY2) {
      delete zr[pN1.shift()];
    }
    let W = `AWS4${B.secretAccessKey}`;
    for (let J of [Q, Z, G, F70]) {
      W = await iG2(A, W, J);
    }
    return zr[I] = W;
  }, "getSigningKey");
  var yM4 = iJ(() => {
    pN1.length = 0;
    Object.keys(zr).forEach(A => {
      delete zr[A];
    });
  }, "clearCredentialCache");
  var iG2 = iJ((A, B, Q) => {
    let Z = new A(B);
    Z.update(jM4.toUint8Array(Q));
    return Z.digest();
  }, "hmac");
  var Q70 = iJ(({
    headers: A
  }, B, Q) => {
    let Z = {};
    for (let G of Object.keys(A).sort()) {
      if (A[G] == null) {
        continue;
      }
      let Y = G.toLowerCase();
      if (Y in GY2 || B?.has(Y) || YY2.test(Y) || IY2.test(Y)) {
        if (!Q || Q && !Q.has(Y)) {
          continue;
        }
      }
      Z[Y] = A[G].trim().replace(/\s+/g, " ");
    }
    return Z;
  }, "getCanonicalHeaders");
  var kM4 = uG2();
  var _M4 = mB();
  var nN1 = iJ(async ({
    headers: A,
    body: B
  }, Q) => {
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === sN1) {
        return A[Z];
      }
    }
    if (B == null) {
      return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    } else if (typeof B === "string" || ArrayBuffer.isView(B) || kM4.isArrayBuffer(B)) {
      let Z = new Q();
      Z.update(_M4.toUint8Array(B));
      return ek.toHex(await Z.digest());
    }
    return JY2;
  }, "getPayloadHash");
  var nG2 = mB();
  var xM4 = class {
    static {
      iJ(this, "HeaderFormatter");
    }
    format(A) {
      let B = [];
      for (let G of Object.keys(A)) {
        let Y = nG2.fromUtf8(G);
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
          let I = nG2.fromUtf8(A.value);
          let W = new DataView(new ArrayBuffer(3 + I.byteLength));
          W.setUint8(0, 7);
          W.setUint16(1, I.byteLength, false);
          let J = new Uint8Array(W.buffer);
          J.set(I, 3);
          return J;
        case "timestamp":
          let X = new Uint8Array(9);
          X[0] = 8;
          X.set(bM4.fromNumber(A.value.valueOf()).bytes, 1);
          return X;
        case "uuid":
          if (!vM4.test(A.value)) {
            throw new Error(`Invalid UUID received: ${A.value}`);
          }
          let F = new Uint8Array(17);
          F[0] = 9;
          F.set(ek.fromHex(A.value.replace(/\-/g, "")), 1);
          return F;
      }
    }
  };
  var vM4 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  var bM4 = class A {
    constructor(B) {
      this.bytes = B;
      if (B.byteLength !== 8) {
        throw new Error("Int64 buffers must be exactly 8 bytes");
      }
    }
    static {
      iJ(this, "Int64");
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
        Z70(Q);
      }
      return new A(Q);
    }
    valueOf() {
      let B = this.bytes.slice(0);
      let Q = B[0] & 128;
      if (Q) {
        Z70(B);
      }
      return parseInt(ek.toHex(B), 16) * (Q ? -1 : 1);
    }
    toString() {
      return String(this.valueOf());
    }
  };
  function Z70(A) {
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
  iJ(Z70, "negate");
  var KY2 = iJ((A, B) => {
    A = A.toLowerCase();
    for (let Q of Object.keys(B)) {
      if (A === Q.toLowerCase()) {
        return true;
      }
    }
    return false;
  }, "hasHeader");
  var HY2 = pK();
  var zY2 = iJ((A, B = {}) => {
    let {
      headers: Q,
      query: Z = {}
    } = HY2.HttpRequest.clone(A);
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
  var G70 = iJ(A => {
    A = HY2.HttpRequest.clone(A);
    for (let B of Object.keys(A.headers)) {
      if (BY2.indexOf(B.toLowerCase()) > -1) {
        delete A.headers[B];
      }
    }
    return A;
  }, "prepareRequest");
  var aG2 = D8();
  var fM4 = mB();
  var aN1 = lG2();
  var DY2 = iJ(({
    query: A = {}
  }) => {
    let B = [];
    let Q = {};
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === QY2) {
        continue;
      }
      let G = aN1.escapeUri(Z);
      B.push(G);
      let Y = A[Z];
      if (typeof Y === "string") {
        Q[G] = `${G}=${aN1.escapeUri(Y)}`;
      } else if (Array.isArray(Y)) {
        Q[G] = Y.slice(0).reduce((I, W) => I.concat([`${G}=${aN1.escapeUri(W)}`]), []).sort().join("&");
      }
    }
    return B.sort().map(Z => Q[Z]).filter(Z => Z).join("&");
  }, "getCanonicalQuery");
  var hM4 = iJ(A => gM4(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601");
  var gM4 = iJ(A => {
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
  var CY2 = class {
    static {
      iJ(this, "SignatureV4Base");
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
      this.regionProvider = aG2.normalizeProvider(Q);
      this.credentialProvider = aG2.normalizeProvider(B);
    }
    createCanonicalRequest(A, B, Q) {
      let Z = Object.keys(B).sort();
      return `${A.method}
${this.getCanonicalPath(A)}
${DY2(A)}
${Z.map(G => `${G}:${B[G]}`).join(`
`)}

${Z.join(";")}
${Q}`;
    }
    async createStringToSign(A, B, Q, Z) {
      let G = new this.sha256();
      G.update(fM4.toUint8Array(Q));
      let Y = await G.digest();
      return `${Z}
${A}
${B}
${ek.toHex(Y)}`;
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
        return aN1.escapeUri(Q).replace(/%2F/g, "/");
      }
      return A;
    }
    validateResolvedCredentials(A) {
      if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") {
        throw new Error("Resolved credential object is not valid");
      }
    }
    formatDate(A) {
      let B = hM4(A).replace(/[\-:]/g, "");
      return {
        longDate: B,
        shortDate: B.slice(0, 8)
      };
    }
    getCanonicalHeaderList(A) {
      return Object.keys(A).sort().join(";");
    }
  };
  var uM4 = class extends CY2 {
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
      this.headerFormatter = new xM4();
    }
    static {
      iJ(this, "SignatureV4");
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
      if (Z > FY2) {
        return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
      }
      let z = iN1(H, V, X ?? this.service);
      let D = zY2(G70(A), {
        unhoistableHeaders: Y,
        hoistableHeaders: W
      });
      if (F.sessionToken) {
        D.query[W70] = F.sessionToken;
      }
      D.query[rG2] = lN1;
      D.query[oG2] = `${F.accessKeyId}/${z}`;
      D.query[Y70] = K;
      D.query[eG2] = Z.toString(10);
      let C = Q70(D, G, I);
      D.query[tG2] = this.getCanonicalHeaderList(C);
      D.query[I70] = await this.getSignature(K, z, this.getSigningKey(F, V, H, X), this.createCanonicalRequest(D, C, await nN1(A, this.sha256)));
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
      let X = iN1(W, I, Y ?? this.service);
      let F = await nN1({
        headers: {},
        body: B
      }, this.sha256);
      let V = new this.sha256();
      V.update(A);
      let K = ek.toHex(await V.digest());
      let H = [WY2, J, X, Z, K, F].join(`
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
      W.update(pG2.toUint8Array(A));
      return ek.toHex(await W.digest());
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
      let J = G70(A);
      let {
        longDate: X,
        shortDate: F
      } = this.formatDate(B);
      let V = iN1(F, W, Y ?? this.service);
      J.headers[X70] = X;
      if (I.sessionToken) {
        J.headers[ZY2] = I.sessionToken;
      }
      let K = await nN1(J, this.sha256);
      if (!KY2(sN1, J.headers) && this.applyChecksum) {
        J.headers[sN1] = K;
      }
      let H = Q70(J, Z, Q);
      let z = await this.getSignature(X, V, this.getSigningKey(I, W, F, Y), this.createCanonicalRequest(J, H, K));
      J.headers[J70] = `${lN1} Credential=${I.accessKeyId}/${V}, SignedHeaders=${this.getCanonicalHeaderList(H)}, Signature=${z}`;
      return J;
    }
    async getSignature(A, B, Q, Z) {
      let G = await this.createStringToSign(A, B, Z, lN1);
      let Y = new this.sha256(await Q);
      Y.update(pG2.toUint8Array(G));
      return ek.toHex(await Y.digest());
    }
    getSigningKey(A, B, Q, Z) {
      return VY2(this.sha256, A, Q, B, Z || this.service);
    }
  };
  var mM4 = {
    SignatureV4a: null
  };
}