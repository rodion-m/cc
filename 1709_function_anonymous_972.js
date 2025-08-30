(aC8, KhA) => {
  var {
    defineProperty: kE1,
    getOwnPropertyDescriptor: mi9,
    getOwnPropertyNames: di9
  } = Object;
  var ci9 = Object.prototype.hasOwnProperty;
  var vJ = (A, B) => kE1(A, "name", {
    value: B,
    configurable: true
  });
  var li9 = (A, B) => {
    for (var Q in B) {
      kE1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var pi9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of di9(B)) {
        if (!ci9.call(A, G) && G !== Q) {
          kE1(A, G, {
            get: () => B[G],
            enumerable: !(Z = mi9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var ii9 = A => pi9(kE1({}, "__esModule", {
    value: true
  }), A);
  var lfA = {};
  li9(lfA, {
    ALGORITHM_IDENTIFIER: () => RE1,
    ALGORITHM_IDENTIFIER_V4A: () => ri9,
    ALGORITHM_QUERY_PARAM: () => pfA,
    ALWAYS_UNSIGNABLE_HEADERS: () => efA,
    AMZ_DATE_HEADER: () => eA0,
    AMZ_DATE_QUERY_PARAM: () => sA0,
    AUTH_HEADER: () => tA0,
    CREDENTIAL_QUERY_PARAM: () => ifA,
    DATE_HEADER: () => sfA,
    EVENT_ALGORITHM_IDENTIFIER: () => QhA,
    EXPIRES_QUERY_PARAM: () => afA,
    GENERATED_HEADERS: () => rfA,
    HOST_HEADER: () => ai9,
    KEY_TYPE_IDENTIFIER: () => A20,
    MAX_CACHE_SIZE: () => GhA,
    MAX_PRESIGNED_TTL: () => YhA,
    PROXY_HEADER_PATTERN: () => AhA,
    REGION_SET_PARAM: () => ni9,
    SEC_HEADER_PATTERN: () => BhA,
    SHA256_HEADER: () => yE1,
    SIGNATURE_HEADER: () => ofA,
    SIGNATURE_QUERY_PARAM: () => rA0,
    SIGNED_HEADERS_QUERY_PARAM: () => nfA,
    SignatureV4: () => Wn9,
    SignatureV4Base: () => VhA,
    TOKEN_HEADER: () => tfA,
    TOKEN_QUERY_PARAM: () => oA0,
    UNSIGNABLE_PATTERNS: () => si9,
    UNSIGNED_PAYLOAD: () => ZhA,
    clearCredentialCache: () => ti9,
    createScope: () => PE1,
    getCanonicalHeaders: () => iA0,
    getCanonicalQuery: () => FhA,
    getPayloadHash: () => SE1,
    getSigningKey: () => IhA,
    hasHeader: () => WhA,
    moveHeadersToQuery: () => XhA,
    prepareRequest: () => aA0,
    signatureV4aContainer: () => Jn9
  });
  KhA.exports = ii9(lfA);
  var ufA = mB();
  var pfA = "X-Amz-Algorithm";
  var ifA = "X-Amz-Credential";
  var sA0 = "X-Amz-Date";
  var nfA = "X-Amz-SignedHeaders";
  var afA = "X-Amz-Expires";
  var rA0 = "X-Amz-Signature";
  var oA0 = "X-Amz-Security-Token";
  var ni9 = "X-Amz-Region-Set";
  var tA0 = "authorization";
  var eA0 = sA0.toLowerCase();
  var sfA = "date";
  var rfA = [tA0, eA0, sfA];
  var ofA = rA0.toLowerCase();
  var yE1 = "x-amz-content-sha256";
  var tfA = oA0.toLowerCase();
  var ai9 = "host";
  var efA = {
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
  var AhA = /^proxy-/;
  var BhA = /^sec-/;
  var si9 = [/^proxy-/i, /^sec-/i];
  var RE1 = "AWS4-HMAC-SHA256";
  var ri9 = "AWS4-ECDSA-P256-SHA256";
  var QhA = "AWS4-HMAC-SHA256-PAYLOAD";
  var ZhA = "UNSIGNED-PAYLOAD";
  var GhA = 50;
  var A20 = "aws4_request";
  var YhA = 604800;
  var Vk = cy();
  var oi9 = mB();
  var an = {};
  var TE1 = [];
  var PE1 = vJ((A, B, Q) => `${A}/${B}/${Q}/${A20}`, "createScope");
  var IhA = vJ(async (A, B, Q, Z, G) => {
    let Y = await mfA(A, B.secretAccessKey, B.accessKeyId);
    let I = `${Q}:${Z}:${G}:${Vk.toHex(Y)}:${B.sessionToken}`;
    if (I in an) {
      return an[I];
    }
    TE1.push(I);
    while (TE1.length > GhA) {
      delete an[TE1.shift()];
    }
    let W = `AWS4${B.secretAccessKey}`;
    for (let J of [Q, Z, G, A20]) {
      W = await mfA(A, W, J);
    }
    return an[I] = W;
  }, "getSigningKey");
  var ti9 = vJ(() => {
    TE1.length = 0;
    Object.keys(an).forEach(A => {
      delete an[A];
    });
  }, "clearCredentialCache");
  var mfA = vJ((A, B, Q) => {
    let Z = new A(B);
    Z.update(oi9.toUint8Array(Q));
    return Z.digest();
  }, "hmac");
  var iA0 = vJ(({
    headers: A
  }, B, Q) => {
    let Z = {};
    for (let G of Object.keys(A).sort()) {
      if (A[G] == null) {
        continue;
      }
      let Y = G.toLowerCase();
      if (Y in efA || B?.has(Y) || AhA.test(Y) || BhA.test(Y)) {
        if (!Q || Q && !Q.has(Y)) {
          continue;
        }
      }
      Z[Y] = A[G].trim().replace(/\s+/g, " ");
    }
    return Z;
  }, "getCanonicalHeaders");
  var ei9 = vfA();
  var An9 = mB();
  var SE1 = vJ(async ({
    headers: A,
    body: B
  }, Q) => {
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === yE1) {
        return A[Z];
      }
    }
    if (B == null) {
      return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    } else if (typeof B === "string" || ArrayBuffer.isView(B) || ei9.isArrayBuffer(B)) {
      let Z = new Q();
      Z.update(An9.toUint8Array(B));
      return Vk.toHex(await Z.digest());
    }
    return ZhA;
  }, "getPayloadHash");
  var dfA = mB();
  var Bn9 = class {
    static {
      vJ(this, "HeaderFormatter");
    }
    format(A) {
      let B = [];
      for (let G of Object.keys(A)) {
        let Y = dfA.fromUtf8(G);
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
          let I = dfA.fromUtf8(A.value);
          let W = new DataView(new ArrayBuffer(3 + I.byteLength));
          W.setUint8(0, 7);
          W.setUint16(1, I.byteLength, false);
          let J = new Uint8Array(W.buffer);
          J.set(I, 3);
          return J;
        case "timestamp":
          let X = new Uint8Array(9);
          X[0] = 8;
          X.set(Zn9.fromNumber(A.value.valueOf()).bytes, 1);
          return X;
        case "uuid":
          if (!Qn9.test(A.value)) {
            throw new Error(`Invalid UUID received: ${A.value}`);
          }
          let F = new Uint8Array(17);
          F[0] = 9;
          F.set(Vk.fromHex(A.value.replace(/\-/g, "")), 1);
          return F;
      }
    }
  };
  var Qn9 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  var Zn9 = class A {
    constructor(B) {
      this.bytes = B;
      if (B.byteLength !== 8) {
        throw new Error("Int64 buffers must be exactly 8 bytes");
      }
    }
    static {
      vJ(this, "Int64");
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
        nA0(Q);
      }
      return new A(Q);
    }
    valueOf() {
      let B = this.bytes.slice(0);
      let Q = B[0] & 128;
      if (Q) {
        nA0(B);
      }
      return parseInt(Vk.toHex(B), 16) * (Q ? -1 : 1);
    }
    toString() {
      return String(this.valueOf());
    }
  };
  function nA0(A) {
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
  vJ(nA0, "negate");
  var WhA = vJ((A, B) => {
    A = A.toLowerCase();
    for (let Q of Object.keys(B)) {
      if (A === Q.toLowerCase()) {
        return true;
      }
    }
    return false;
  }, "hasHeader");
  var JhA = K41();
  var XhA = vJ((A, B = {}) => {
    let {
      headers: Q,
      query: Z = {}
    } = JhA.HttpRequest.clone(A);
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
  var aA0 = vJ(A => {
    A = JhA.HttpRequest.clone(A);
    for (let B of Object.keys(A.headers)) {
      if (rfA.indexOf(B.toLowerCase()) > -1) {
        delete A.headers[B];
      }
    }
    return A;
  }, "prepareRequest");
  var cfA = D8();
  var Gn9 = mB();
  var jE1 = gfA();
  var FhA = vJ(({
    query: A = {}
  }) => {
    let B = [];
    let Q = {};
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === ofA) {
        continue;
      }
      let G = jE1.escapeUri(Z);
      B.push(G);
      let Y = A[Z];
      if (typeof Y === "string") {
        Q[G] = `${G}=${jE1.escapeUri(Y)}`;
      } else if (Array.isArray(Y)) {
        Q[G] = Y.slice(0).reduce((I, W) => I.concat([`${G}=${jE1.escapeUri(W)}`]), []).sort().join("&");
      }
    }
    return B.sort().map(Z => Q[Z]).filter(Z => Z).join("&");
  }, "getCanonicalQuery");
  var Yn9 = vJ(A => In9(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601");
  var In9 = vJ(A => {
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
  var VhA = class {
    static {
      vJ(this, "SignatureV4Base");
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
      this.regionProvider = cfA.normalizeProvider(Q);
      this.credentialProvider = cfA.normalizeProvider(B);
    }
    createCanonicalRequest(A, B, Q) {
      let Z = Object.keys(B).sort();
      return `${A.method}
${this.getCanonicalPath(A)}
${FhA(A)}
${Z.map(G => `${G}:${B[G]}`).join(`
`)}

${Z.join(";")}
${Q}`;
    }
    async createStringToSign(A, B, Q, Z) {
      let G = new this.sha256();
      G.update(Gn9.toUint8Array(Q));
      let Y = await G.digest();
      return `${Z}
${A}
${B}
${Vk.toHex(Y)}`;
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
        return jE1.escapeUri(Q).replace(/%2F/g, "/");
      }
      return A;
    }
    validateResolvedCredentials(A) {
      if (typeof A !== "object" || typeof A.accessKeyId !== "string" || typeof A.secretAccessKey !== "string") {
        throw new Error("Resolved credential object is not valid");
      }
    }
    formatDate(A) {
      let B = Yn9(A).replace(/[\-:]/g, "");
      return {
        longDate: B,
        shortDate: B.slice(0, 8)
      };
    }
    getCanonicalHeaderList(A) {
      return Object.keys(A).sort().join(";");
    }
  };
  var Wn9 = class extends VhA {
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
      this.headerFormatter = new Bn9();
    }
    static {
      vJ(this, "SignatureV4");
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
      if (Z > YhA) {
        return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
      }
      let z = PE1(H, V, X ?? this.service);
      let D = XhA(aA0(A), {
        unhoistableHeaders: Y,
        hoistableHeaders: W
      });
      if (F.sessionToken) {
        D.query[oA0] = F.sessionToken;
      }
      D.query[pfA] = RE1;
      D.query[ifA] = `${F.accessKeyId}/${z}`;
      D.query[sA0] = K;
      D.query[afA] = Z.toString(10);
      let C = iA0(D, G, I);
      D.query[nfA] = this.getCanonicalHeaderList(C);
      D.query[rA0] = await this.getSignature(K, z, this.getSigningKey(F, V, H, X), this.createCanonicalRequest(D, C, await SE1(A, this.sha256)));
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
      let X = PE1(W, I, Y ?? this.service);
      let F = await SE1({
        headers: {},
        body: B
      }, this.sha256);
      let V = new this.sha256();
      V.update(A);
      let K = Vk.toHex(await V.digest());
      let H = [QhA, J, X, Z, K, F].join(`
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
      W.update(ufA.toUint8Array(A));
      return Vk.toHex(await W.digest());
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
      let J = aA0(A);
      let {
        longDate: X,
        shortDate: F
      } = this.formatDate(B);
      let V = PE1(F, W, Y ?? this.service);
      J.headers[eA0] = X;
      if (I.sessionToken) {
        J.headers[tfA] = I.sessionToken;
      }
      let K = await SE1(J, this.sha256);
      if (!WhA(yE1, J.headers) && this.applyChecksum) {
        J.headers[yE1] = K;
      }
      let H = iA0(J, Z, Q);
      let z = await this.getSignature(X, V, this.getSigningKey(I, W, F, Y), this.createCanonicalRequest(J, H, K));
      J.headers[tA0] = `${RE1} Credential=${I.accessKeyId}/${V}, SignedHeaders=${this.getCanonicalHeaderList(H)}, Signature=${z}`;
      return J;
    }
    async getSignature(A, B, Q, Z) {
      let G = await this.createStringToSign(A, B, Z, RE1);
      let Y = new this.sha256(await Q);
      Y.update(ufA.toUint8Array(G));
      return Vk.toHex(await Y.digest());
    }
    getSigningKey(A, B, Q, Z) {
      return IhA(this.sha256, A, Q, B, Z || this.service);
    }
  };
  var Jn9 = {
    SignatureV4a: null
  };
}