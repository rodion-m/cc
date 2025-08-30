(Vl8, ix2) => {
  var {
    defineProperty: XP1,
    getOwnPropertyDescriptor: X56,
    getOwnPropertyNames: F56
  } = Object;
  var V56 = Object.prototype.hasOwnProperty;
  var FI = (A, B) => XP1(A, "name", {
    value: B,
    configurable: true
  });
  var K56 = (A, B) => {
    for (var Q in B) {
      XP1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var H56 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of F56(B)) {
        if (!V56.call(A, G) && G !== Q) {
          XP1(A, G, {
            get: () => B[G],
            enumerable: !(Z = X56(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var z56 = A => H56(XP1({}, "__esModule", {
    value: true
  }), A);
  var kx2 = {};
  K56(kx2, {
    SignatureV4: () => m56,
    clearCredentialCache: () => y56,
    createScope: () => WP1,
    getCanonicalHeaders: () => hJ0,
    getCanonicalQuery: () => ux2,
    getPayloadHash: () => JP1,
    getSigningKey: () => gx2,
    moveHeadersToQuery: () => lx2,
    prepareRequest: () => uJ0
  });
  ix2.exports = z56(kx2);
  var Px2 = Ix2();
  var vJ0 = o71();
  var D56 = "X-Amz-Algorithm";
  var C56 = "X-Amz-Credential";
  var _x2 = "X-Amz-Date";
  var U56 = "X-Amz-SignedHeaders";
  var E56 = "X-Amz-Expires";
  var xx2 = "X-Amz-Signature";
  var vx2 = "X-Amz-Security-Token";
  var bx2 = "authorization";
  var fx2 = _x2.toLowerCase();
  var $56 = "date";
  var w56 = [bx2, fx2, $56];
  var q56 = xx2.toLowerCase();
  var fJ0 = "x-amz-content-sha256";
  var N56 = vx2.toLowerCase();
  var L56 = {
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
  var M56 = /^proxy-/;
  var O56 = /^sec-/;
  var bJ0 = "AWS4-HMAC-SHA256";
  var R56 = "AWS4-HMAC-SHA256-PAYLOAD";
  var T56 = "UNSIGNED-PAYLOAD";
  var P56 = 50;
  var hx2 = "aws4_request";
  var S56 = 604800;
  var o_ = Lx2();
  var j56 = o71();
  var It = {};
  var IP1 = [];
  var WP1 = FI((A, B, Q) => `${A}/${B}/${Q}/${hx2}`, "createScope");
  var gx2 = FI(async (A, B, Q, Z, G) => {
    let Y = await Sx2(A, B.secretAccessKey, B.accessKeyId);
    let I = `${Q}:${Z}:${G}:${o_.toHex(Y)}:${B.sessionToken}`;
    if (I in It) {
      return It[I];
    }
    IP1.push(I);
    while (IP1.length > P56) {
      delete It[IP1.shift()];
    }
    let W = `AWS4${B.secretAccessKey}`;
    for (let J of [Q, Z, G, hx2]) {
      W = await Sx2(A, W, J);
    }
    return It[I] = W;
  }, "getSigningKey");
  var y56 = FI(() => {
    IP1.length = 0;
    Object.keys(It).forEach(A => {
      delete It[A];
    });
  }, "clearCredentialCache");
  var Sx2 = FI((A, B, Q) => {
    let Z = new A(B);
    Z.update(j56.toUint8Array(Q));
    return Z.digest();
  }, "hmac");
  var hJ0 = FI(({
    headers: A
  }, B, Q) => {
    let Z = {};
    for (let G of Object.keys(A).sort()) {
      if (A[G] == null) {
        continue;
      }
      let Y = G.toLowerCase();
      if (Y in L56 || (B == null ? undefined : B.has(Y)) || M56.test(Y) || O56.test(Y)) {
        if (!Q || Q && !Q.has(Y)) {
          continue;
        }
      }
      Z[Y] = A[G].trim().replace(/\s+/g, " ");
    }
    return Z;
  }, "getCanonicalHeaders");
  var t71 = Tx2();
  var ux2 = FI(({
    query: A = {}
  }) => {
    let B = [];
    let Q = {};
    for (let Z of Object.keys(A).sort()) {
      if (Z.toLowerCase() === q56) {
        continue;
      }
      B.push(Z);
      let G = A[Z];
      if (typeof G === "string") {
        Q[Z] = `${t71.escapeUri(Z)}=${t71.escapeUri(G)}`;
      } else if (Array.isArray(G)) {
        Q[Z] = G.slice(0).reduce((Y, I) => Y.concat([`${t71.escapeUri(Z)}=${t71.escapeUri(I)}`]), []).sort().join("&");
      }
    }
    return B.map(Z => Q[Z]).filter(Z => Z).join("&");
  }, "getCanonicalQuery");
  var k56 = jJ0();
  var _56 = o71();
  var JP1 = FI(async ({
    headers: A,
    body: B
  }, Q) => {
    for (let Z of Object.keys(A)) {
      if (Z.toLowerCase() === fJ0) {
        return A[Z];
      }
    }
    if (B == null) {
      return "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    } else if (typeof B === "string" || ArrayBuffer.isView(B) || k56.isArrayBuffer(B)) {
      let Z = new Q();
      Z.update(_56.toUint8Array(B));
      return o_.toHex(await Z.digest());
    }
    return T56;
  }, "getPayloadHash");
  var jx2 = o71();
  var mx2 = class A {
    format(B) {
      let Q = [];
      for (let Y of Object.keys(B)) {
        let I = jx2.fromUtf8(Y);
        Q.push(Uint8Array.from([I.byteLength]), I, this.formatHeaderValue(B[Y]));
      }
      let Z = new Uint8Array(Q.reduce((Y, I) => Y + I.byteLength, 0));
      let G = 0;
      for (let Y of Q) {
        Z.set(Y, G);
        G += Y.byteLength;
      }
      return Z;
    }
    formatHeaderValue(B) {
      switch (B.type) {
        case "boolean":
          return Uint8Array.from([B.value ? 0 : 1]);
        case "byte":
          return Uint8Array.from([2, B.value]);
        case "short":
          let Q = new DataView(new ArrayBuffer(3));
          Q.setUint8(0, 3);
          Q.setInt16(1, B.value, false);
          return new Uint8Array(Q.buffer);
        case "integer":
          let Z = new DataView(new ArrayBuffer(5));
          Z.setUint8(0, 4);
          Z.setInt32(1, B.value, false);
          return new Uint8Array(Z.buffer);
        case "long":
          let G = new Uint8Array(9);
          G[0] = 5;
          G.set(B.value.bytes, 1);
          return G;
        case "binary":
          let Y = new DataView(new ArrayBuffer(3 + B.value.byteLength));
          Y.setUint8(0, 6);
          Y.setUint16(1, B.value.byteLength, false);
          let I = new Uint8Array(Y.buffer);
          I.set(B.value, 3);
          return I;
        case "string":
          let W = jx2.fromUtf8(B.value);
          let J = new DataView(new ArrayBuffer(3 + W.byteLength));
          J.setUint8(0, 7);
          J.setUint16(1, W.byteLength, false);
          let X = new Uint8Array(J.buffer);
          X.set(W, 3);
          return X;
        case "timestamp":
          let F = new Uint8Array(9);
          F[0] = 8;
          F.set(b56.fromNumber(B.value.valueOf()).bytes, 1);
          return F;
        case "uuid":
          if (!v56.test(B.value)) {
            throw new Error(`Invalid UUID received: ${B.value}`);
          }
          let V = new Uint8Array(17);
          V[0] = 9;
          V.set(o_.fromHex(B.value.replace(/\-/g, "")), 1);
          return V;
      }
    }
  };
  FI(mx2, "HeaderFormatter");
  var x56 = mx2;
  var v56 = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
  var dx2 = class A {
    constructor(B) {
      this.bytes = B;
      if (B.byteLength !== 8) {
        throw new Error("Int64 buffers must be exactly 8 bytes");
      }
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
        gJ0(Q);
      }
      return new A(Q);
    }
    valueOf() {
      let B = this.bytes.slice(0);
      let Q = B[0] & 128;
      if (Q) {
        gJ0(B);
      }
      return parseInt(o_.toHex(B), 16) * (Q ? -1 : 1);
    }
    toString() {
      return String(this.valueOf());
    }
  };
  FI(dx2, "Int64");
  var b56 = dx2;
  function gJ0(A) {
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
  FI(gJ0, "negate");
  var f56 = FI((A, B) => {
    A = A.toLowerCase();
    for (let Q of Object.keys(B)) {
      if (A === Q.toLowerCase()) {
        return true;
      }
    }
    return false;
  }, "hasHeader");
  var cx2 = FI(({
    headers: A,
    query: B,
    ...Q
  }) => ({
    ...Q,
    headers: {
      ...A
    },
    query: B ? h56(B) : undefined
  }), "cloneRequest");
  var h56 = FI(A => Object.keys(A).reduce((B, Q) => {
    let Z = A[Q];
    return {
      ...B,
      [Q]: Array.isArray(Z) ? [...Z] : Z
    };
  }, {}), "cloneQuery");
  var lx2 = FI((A, B = {}) => {
    var Q;
    let {
      headers: Z,
      query: G = {}
    } = typeof A.clone === "function" ? A.clone() : cx2(A);
    for (let Y of Object.keys(Z)) {
      let I = Y.toLowerCase();
      if (I.slice(0, 6) === "x-amz-" && !((Q = B.unhoistableHeaders) == null ? undefined : Q.has(I))) {
        G[Y] = Z[Y];
        delete Z[Y];
      }
    }
    return {
      ...A,
      headers: Z,
      query: G
    };
  }, "moveHeadersToQuery");
  var uJ0 = FI(A => {
    A = typeof A.clone === "function" ? A.clone() : cx2(A);
    for (let B of Object.keys(A.headers)) {
      if (w56.indexOf(B.toLowerCase()) > -1) {
        delete A.headers[B];
      }
    }
    return A;
  }, "prepareRequest");
  var g56 = FI(A => u56(A).toISOString().replace(/\.\d{3}Z$/, "Z"), "iso8601");
  var u56 = FI(A => {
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
  var px2 = class A {
    constructor({
      applyChecksum: B,
      credentials: Q,
      region: Z,
      service: G,
      sha256: Y,
      uriEscapePath: I = true
    }) {
      this.headerFormatter = new x56();
      this.service = G;
      this.sha256 = Y;
      this.uriEscapePath = I;
      this.applyChecksum = typeof B === "boolean" ? B : true;
      this.regionProvider = Px2.normalizeProvider(Z);
      this.credentialProvider = Px2.normalizeProvider(Q);
    }
    async presign(B, Q = {}) {
      let {
        signingDate: Z = new Date(),
        expiresIn: G = 3600,
        unsignableHeaders: Y,
        unhoistableHeaders: I,
        signableHeaders: W,
        signingRegion: J,
        signingService: X
      } = Q;
      let F = await this.credentialProvider();
      this.validateResolvedCredentials(F);
      let V = J ?? (await this.regionProvider());
      let {
        longDate: K,
        shortDate: H
      } = YP1(Z);
      if (G > S56) {
        return Promise.reject("Signature version 4 presigned URLs must have an expiration date less than one week in the future");
      }
      let z = WP1(H, V, X ?? this.service);
      let D = lx2(uJ0(B), {
        unhoistableHeaders: I
      });
      if (F.sessionToken) {
        D.query[vx2] = F.sessionToken;
      }
      D.query[D56] = bJ0;
      D.query[C56] = `${F.accessKeyId}/${z}`;
      D.query[_x2] = K;
      D.query[E56] = G.toString(10);
      let C = hJ0(D, Y, W);
      D.query[U56] = yx2(C);
      D.query[xx2] = await this.getSignature(K, z, this.getSigningKey(F, V, H, X), this.createCanonicalRequest(D, C, await JP1(B, this.sha256)));
      return D;
    }
    async sign(B, Q) {
      if (typeof B === "string") {
        return this.signString(B, Q);
      } else if (B.headers && B.payload) {
        return this.signEvent(B, Q);
      } else if (B.message) {
        return this.signMessage(B, Q);
      } else {
        return this.signRequest(B, Q);
      }
    }
    async signEvent({
      headers: B,
      payload: Q
    }, {
      signingDate: Z = new Date(),
      priorSignature: G,
      signingRegion: Y,
      signingService: I
    }) {
      let W = Y ?? (await this.regionProvider());
      let {
        shortDate: J,
        longDate: X
      } = YP1(Z);
      let F = WP1(J, W, I ?? this.service);
      let V = await JP1({
        headers: {},
        body: Q
      }, this.sha256);
      let K = new this.sha256();
      K.update(B);
      let H = o_.toHex(await K.digest());
      let z = [R56, X, F, G, H, V].join(`
`);
      return this.signString(z, {
        signingDate: Z,
        signingRegion: W,
        signingService: I
      });
    }
    async signMessage(B, {
      signingDate: Q = new Date(),
      signingRegion: Z,
      signingService: G
    }) {
      return this.signEvent({
        headers: this.headerFormatter.format(B.message.headers),
        payload: B.message.body
      }, {
        signingDate: Q,
        signingRegion: Z,
        signingService: G,
        priorSignature: B.priorSignature
      }).then(I => {
        return {
          message: B.message,
          signature: I
        };
      });
    }
    async signString(B, {
      signingDate: Q = new Date(),
      signingRegion: Z,
      signingService: G
    } = {}) {
      let Y = await this.credentialProvider();
      this.validateResolvedCredentials(Y);
      let I = Z ?? (await this.regionProvider());
      let {
        shortDate: W
      } = YP1(Q);
      let J = new this.sha256(await this.getSigningKey(Y, I, W, G));
      J.update(vJ0.toUint8Array(B));
      return o_.toHex(await J.digest());
    }
    async signRequest(B, {
      signingDate: Q = new Date(),
      signableHeaders: Z,
      unsignableHeaders: G,
      signingRegion: Y,
      signingService: I
    } = {}) {
      let W = await this.credentialProvider();
      this.validateResolvedCredentials(W);
      let J = Y ?? (await this.regionProvider());
      let X = uJ0(B);
      let {
        longDate: F,
        shortDate: V
      } = YP1(Q);
      let K = WP1(V, J, I ?? this.service);
      X.headers[fx2] = F;
      if (W.sessionToken) {
        X.headers[N56] = W.sessionToken;
      }
      let H = await JP1(X, this.sha256);
      if (!f56(fJ0, X.headers) && this.applyChecksum) {
        X.headers[fJ0] = H;
      }
      let z = hJ0(X, G, Z);
      let D = await this.getSignature(F, K, this.getSigningKey(W, J, V, I), this.createCanonicalRequest(X, z, H));
      X.headers[bx2] = `${bJ0} Credential=${W.accessKeyId}/${K}, SignedHeaders=${yx2(z)}, Signature=${D}`;
      return X;
    }
    createCanonicalRequest(B, Q, Z) {
      let G = Object.keys(Q).sort();
      return `${B.method}
${this.getCanonicalPath(B)}
${ux2(B)}
${G.map(Y => `${Y}:${Q[Y]}`).join(`
`)}

${G.join(";")}
${Z}`;
    }
    async createStringToSign(B, Q, Z) {
      let G = new this.sha256();
      G.update(vJ0.toUint8Array(Z));
      let Y = await G.digest();
      return `${bJ0}
${B}
${Q}
${o_.toHex(Y)}`;
    }
    getCanonicalPath({
      path: B
    }) {
      if (this.uriEscapePath) {
        let Q = [];
        for (let Y of B.split("/")) {
          if ((Y == null ? undefined : Y.length) === 0) {
            continue;
          }
          if (Y === ".") {
            continue;
          }
          if (Y === "..") {
            Q.pop();
          } else {
            Q.push(Y);
          }
        }
        let Z = `${(B == null ? undefined : B.startsWith("/")) ? "/" : ""}${Q.join("/")}${Q.length > 0 && (B == null ? undefined : B.endsWith("/")) ? "/" : ""}`;
        return t71.escapeUri(Z).replace(/%2F/g, "/");
      }
      return B;
    }
    async getSignature(B, Q, Z, G) {
      let Y = await this.createStringToSign(B, Q, G);
      let I = new this.sha256(await Z);
      I.update(vJ0.toUint8Array(Y));
      return o_.toHex(await I.digest());
    }
    getSigningKey(B, Q, Z, G) {
      return gx2(this.sha256, B, Z, Q, G || this.service);
    }
    validateResolvedCredentials(B) {
      if (typeof B !== "object" || typeof B.accessKeyId !== "string" || typeof B.secretAccessKey !== "string") {
        throw new Error("Resolved credential object is not valid");
      }
    }
  };
  FI(px2, "SignatureV4");
  var m56 = px2;
  var YP1 = FI(A => {
    let B = g56(A).replace(/[\-:]/g, "");
    return {
      longDate: B,
      shortDate: B.slice(0, 8)
    };
  }, "formatDate");
  var yx2 = FI(A => Object.keys(A).sort().join(";"), "getCanonicalHeaderList");
}