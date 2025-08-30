(yT8, uD2) => {
  var {
    defineProperty: IM1,
    getOwnPropertyDescriptor: Ag4,
    getOwnPropertyNames: Bg4
  } = Object;
  var Qg4 = Object.prototype.hasOwnProperty;
  var sJ = (A, B) => IM1(A, "name", {
    value: B,
    configurable: true
  });
  var Zg4 = (A, B) => {
    for (var Q in B) {
      IM1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Gg4 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of Bg4(B)) {
        if (!Qg4.call(A, G) && G !== Q) {
          IM1(A, G, {
            get: () => B[G],
            enumerable: !(Z = Ag4(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var Yg4 = A => Gg4(IM1({}, "__esModule", {
    value: true
  }), A);
  var ED2 = {};
  Zg4(ED2, {
    ALGORITHM_IDENTIFIER: () => AM1,
    ALGORITHM_IDENTIFIER_V4A: () => Xg4,
    ALGORITHM_QUERY_PARAM: () => $D2,
    ALWAYS_UNSIGNABLE_HEADERS: () => TD2,
    AMZ_DATE_HEADER: () => bZ0,
    AMZ_DATE_QUERY_PARAM: () => kZ0,
    AUTH_HEADER: () => vZ0,
    CREDENTIAL_QUERY_PARAM: () => wD2,
    DATE_HEADER: () => LD2,
    EVENT_ALGORITHM_IDENTIFIER: () => jD2,
    EXPIRES_QUERY_PARAM: () => ND2,
    GENERATED_HEADERS: () => MD2,
    HOST_HEADER: () => Wg4,
    KEY_TYPE_IDENTIFIER: () => fZ0,
    MAX_CACHE_SIZE: () => kD2,
    MAX_PRESIGNED_TTL: () => _D2,
    PROXY_HEADER_PATTERN: () => PD2,
    REGION_SET_PARAM: () => Ig4,
    SEC_HEADER_PATTERN: () => SD2,
    SHA256_HEADER: () => YM1,
    SIGNATURE_HEADER: () => OD2,
    SIGNATURE_QUERY_PARAM: () => _Z0,
    SIGNED_HEADERS_QUERY_PARAM: () => qD2,
    SignatureV4: () => wg4,
    SignatureV4Base: () => gD2,
    TOKEN_HEADER: () => RD2,
    TOKEN_QUERY_PARAM: () => xZ0,
    UNSIGNABLE_PATTERNS: () => Jg4,
    UNSIGNED_PAYLOAD: () => yD2,
    clearCredentialCache: () => Vg4,
    createScope: () => QM1,
    getCanonicalHeaders: () => SZ0,
    getCanonicalQuery: () => hD2,
    getPayloadHash: () => ZM1,
    getSigningKey: () => xD2,
    hasHeader: () => vD2,
    moveHeadersToQuery: () => fD2,
    prepareRequest: () => yZ0,
    signatureV4aContainer: () => qg4
  });
  uD2.exports = Yg4(ED2);
  var zD2 = mB();
  var $D2 = "X-Amz-Algorithm";
  var wD2 = "X-Amz-Credential";
  var kZ0 = "X-Amz-Date";
  var qD2 = "X-Amz-SignedHeaders";
  var ND2 = "X-Amz-Expires";
  var _Z0 = "X-Amz-Signature";
  var xZ0 = "X-Amz-Security-Token";
  var Ig4 = "X-Amz-Region-Set";
  var vZ0 = "authorization";
  var bZ0 = kZ0.toLowerCase();
  var LD2 = "date";
  var MD2 = [vZ0, bZ0, LD2];
  var OD2 = _Z0.toLowerCase();
  var YM1 = "x-amz-content-sha256";
  var RD2 = xZ0.toLowerCase();
  var Wg4 = "host";
  var TD2 = {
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
  var PD2 = /^proxy-/;
  var SD2 = /^sec-/;
  var Jg4 = [/^proxy-/i, /^sec-/i];
  var AM1 = "AWS4-HMAC-SHA256";
  var Xg4 = "AWS4-ECDSA-P256-SHA256";
  var jD2 = "AWS4-HMAC-SHA256-PAYLOAD";
  var yD2 = "UNSIGNED-PAYLOAD";
  var kD2 = 50;
  var fZ0 = "aws4_request";
  var _D2 = 604800;
  var J_ = cy();
  var Fg4 = mB();
  var ur = {};
  var BM1 = [];
  var QM1 = sJ((A, B, Q) => `${A}/${B}/${Q}/${fZ0}`, "createScope");
  var xD2 = sJ(async (A, B, Q, Z, G) => {
    let Y = await DD2(A, B.secretAccessKey, B.accessKeyId);
    let I = `${Q}:${Z}:${G}:${J_.toHex(Y)}:${B.sessionToken}`;
    if (I in ur) {
      return ur[I];
    }
    BM1.push(I);
    while (BM1.length > kD2) {
      delete ur[BM1.shift()];
    }
    let W = `AWS4${B.secretAccessKey}`;
    for (let J of [Q, Z, G, fZ0]) {
      W = await DD2(A, W, J);
    }
    return ur[I] = W;
  }, "getSigningKey");
  var Vg4 = sJ(() => {
    BM1.length = 0;
    Object.keys(ur).forEach(A => {
      delete ur[A];
    });
  }, "clearCredentialCache");
  var DD2 = sJ((A, B, Q) => {
    let Z = new A(B);
    Z.update(Fg4.toUint8Array(Q));
    return Z.digest();
  }, "hmac");
  var SZ0 = sJ(({
    headers: A
  }, B, Q) => {
    let Z = {};
    for (let G of Object.keys(A).sort()) {
      if (A[G] == null) {
        continue;
      }
      let Y = G.toLowerCase();
      if (Y in TD2 || B?.has(Y) || PD2.test(Y) || SD2.test(Y)) {
        if (!Q || Q && !Q.has(Y)) {
          continue;
        }
      }
      Z[Y] = A[G].trim().replace(/\s+/g, " ");
    }
    return Z;
  }, "getCanonicalHeaders");
  var Kg4 = XD2();
  var Hg4 = mB();
  var ZM1 = sJ(async ({
    headers: A,
    body: B
  }, Q) => {
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === YM1) {
        return A[Z];
      }
    }
    if (B == null) {
      return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    } else if (typeof B === "string" || ArrayBuffer.isView(B) || Kg4.isArrayBuffer(B)) {
      let Z = new Q();
      Z.update(Hg4.toUint8Array(B));
      return J_.toHex(await Z.digest());
    }
    return yD2;
  }, "getPayloadHash");
  var CD2 = mB();
  var zg4 = class {
    static {
      sJ(this, "HeaderFormatter");
    }
    format(A) {
      let B = [];
      for (let G of Object.keys(A)) {
        let Y = CD2.fromUtf8(G);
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
          let I = CD2.fromUtf8(A.value);
          let W = new DataView(new ArrayBuffer(3 + I.byteLength));
          W.setUint8(0, 7);
          W.setUint16(1, I.byteLength, false);
          let J = new Uint8Array(W.buffer);
          J.set(I, 3);
          return J;
        case "timestamp":
          let X = new Uint8Array(9);
          X[0] = 8;
          X.set(Cg4.fromNumber(A.value.valueOf()).bytes, 1);
          return X;
        case "uuid":
          if (!Dg4.test(A.value)) {
            throw new Error(`Invalid UUID received: ${A.value}`);
          }
          let F = new Uint8Array(17);
          F[0] = 9;
          F.set(J_.fromHex(A.value.replace(/\-/g, "")), 1);
          return F;
      }
    }
  };
  var Dg4 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  var Cg4 = class A {
    constructor(B) {
      this.bytes = B;
      if (B.byteLength !== 8) {
        throw new Error("Int64 buffers must be exactly 8 bytes");
      }
    }
    static {
      sJ(this, "Int64");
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
        jZ0(Q);
      }
      return new A(Q);
    }
    valueOf() {
      let B = this.bytes.slice(0);
      let Q = B[0] & 128;
      if (Q) {
        jZ0(B);
      }
      return parseInt(J_.toHex(B), 16) * (Q ? -1 : 1);
    }
    toString() {
      return String(this.valueOf());
    }
  };
  function jZ0(A) {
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
  sJ(jZ0, "negate");
  var vD2 = sJ((A, B) => {
    A = A.toLowerCase();
    for (let Q of Object.keys(B)) {
      if (A === Q.toLowerCase()) {
        return true;
      }
    }
    return false;
  }, "hasHeader");
  var bD2 = bz();
  var fD2 = sJ((A, B = {}) => {
    let {
      headers: Q,
      query: Z = {}
    } = bD2.HttpRequest.clone(A);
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
  var yZ0 = sJ(A => {
    A = bD2.HttpRequest.clone(A);
    for (let B of Object.keys(A.headers)) {
      if (MD2.indexOf(B.toLowerCase()) > -1) {
        delete A.headers[B];
      }
    }
    return A;
  }, "prepareRequest");
  var UD2 = D8();
  var Ug4 = mB();
  var GM1 = HD2();
  var hD2 = sJ(({
    query: A = {}
  }) => {
    let B = [];
    let Q = {};
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === OD2) {
        continue;
      }
      let G = GM1.escapeUri(Z);
      B.push(G);
      let Y = A[Z];
      if (typeof Y === "string") {
        Q[G] = `${G}=${GM1.escapeUri(Y)}`;
      } else if (Array.isArray(Y)) {
        Q[G] = Y.slice(0).reduce((I, W) => I.concat([`${G}=${GM1.escapeUri(W)}`]), []).sort().join("&");
      }
    }
    return B.sort().map(Z => Q[Z]).filter(Z => Z).join("&");
  }, "getCanonicalQuery");
  var Eg4 = sJ(A => $g4(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601");
  var $g4 = sJ(A => {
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
  var gD2 = class {
    static {
      sJ(this, "SignatureV4Base");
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
      this.regionProvider = UD2.normalizeProvider(Q);
      this.credentialProvider = UD2.normalizeProvider(B);
    }
    createCanonicalRequest(A, B, Q) {
      let Z = Object.keys(B).sort();
      return `${A.method}
${this.getCanonicalPath(A)}
${hD2(A)}
${Z.map(G => `${G}:${B[G]}`).join(`
`)}

${Z.join(";")}
${Q}`;
    }
    async createStringToSign(A, B, Q, Z) {
      let G = new this.sha256();
      G.update(Ug4.toUint8Array(Q));
      let Y = await G.digest();
      return `${Z}
${A}
${B}
${J_.toHex(Y)}`;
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
        return GM1.escapeUri(Q).replace(/%2F/g, "/");
      }
      return A;
    }
    validateResolvedCredentials(A) {
      if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") {
        throw new Error("Resolved credential object is not valid");
      }
    }
    formatDate(A) {
      let B = Eg4(A).replace(/[\-:]/g, "");
      return {
        longDate: B,
        shortDate: B.slice(0, 8)
      };
    }
    getCanonicalHeaderList(A) {
      return Object.keys(A).sort().join(";");
    }
  };
  var wg4 = class extends gD2 {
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
      this.headerFormatter = new zg4();
    }
    static {
      sJ(this, "SignatureV4");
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
      if (Z > _D2) {
        return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
      }
      let z = QM1(H, V, X ?? this.service);
      let D = fD2(yZ0(A), {
        unhoistableHeaders: Y,
        hoistableHeaders: W
      });
      if (F.sessionToken) {
        D.query[xZ0] = F.sessionToken;
      }
      D.query[$D2] = AM1;
      D.query[wD2] = `${F.accessKeyId}/${z}`;
      D.query[kZ0] = K;
      D.query[ND2] = Z.toString(10);
      let C = SZ0(D, G, I);
      D.query[qD2] = this.getCanonicalHeaderList(C);
      D.query[_Z0] = await this.getSignature(K, z, this.getSigningKey(F, V, H, X), this.createCanonicalRequest(D, C, await ZM1(A, this.sha256)));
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
      let X = QM1(W, I, Y ?? this.service);
      let F = await ZM1({
        headers: {},
        body: B
      }, this.sha256);
      let V = new this.sha256();
      V.update(A);
      let K = J_.toHex(await V.digest());
      let H = [jD2, J, X, Z, K, F].join(`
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
      W.update(zD2.toUint8Array(A));
      return J_.toHex(await W.digest());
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
      let J = yZ0(A);
      let {
        longDate: X,
        shortDate: F
      } = this.formatDate(B);
      let V = QM1(F, W, Y ?? this.service);
      J.headers[bZ0] = X;
      if (I.sessionToken) {
        J.headers[RD2] = I.sessionToken;
      }
      let K = await ZM1(J, this.sha256);
      if (!vD2(YM1, J.headers) && this.applyChecksum) {
        J.headers[YM1] = K;
      }
      let H = SZ0(J, Z, Q);
      let z = await this.getSignature(X, V, this.getSigningKey(I, W, F, Y), this.createCanonicalRequest(J, H, K));
      J.headers[vZ0] = `${AM1} Credential=${I.accessKeyId}/${V}, SignedHeaders=${this.getCanonicalHeaderList(H)}, Signature=${z}`;
      return J;
    }
    async getSignature(A, B, Q, Z) {
      let G = await this.createStringToSign(A, B, Z, AM1);
      let Y = new this.sha256(await Q);
      Y.update(zD2.toUint8Array(G));
      return J_.toHex(await Y.digest());
    }
    getSigningKey(A, B, Q, Z) {
      return xD2(this.sha256, A, Q, B, Z || this.service);
    }
  };
  var qg4 = {
    SignatureV4a: null
  };
}