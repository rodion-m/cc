(w$8, QoA) => {
  var Z34 = va();
  var {
    kClose: G34,
    kDestroy: Y34,
    kClosed: orA,
    kDestroyed: trA,
    kDispatch: I34,
    kNoProxyAgent: U61,
    kHttpProxyAgent: Sk,
    kHttpsProxyAgent: Yg
  } = VZ();
  var erA = k90();
  var W34 = ta();
  var J34 = {
    "http:": 80,
    "https:": 443
  };
  var AoA = false;
  class BoA extends Z34 {
    #A = null;
    #B = null;
    #Q = null;
    constructor(A = {}) {
      super();
      this.#Q = A;
      if (!AoA) {
        AoA = true;
        process.emitWarning("EnvHttpProxyAgent is experimental, expect them to change at any time.", {
          code: "UNDICI-EHPA"
        });
      }
      let {
        httpProxy: B,
        httpsProxy: Q,
        noProxy: Z,
        ...G
      } = A;
      this[U61] = new W34(G);
      let Y = B ?? process.env.http_proxy ?? process.env.HTTP_PROXY;
      if (Y) {
        this[Sk] = new erA({
          ...G,
          uri: Y
        });
      } else {
        this[Sk] = this[U61];
      }
      let I = Q ?? process.env.https_proxy ?? process.env.HTTPS_PROXY;
      if (I) {
        this[Yg] = new erA({
          ...G,
          uri: I
        });
      } else {
        this[Yg] = this[Sk];
      }
      this.#J();
    }
    [I34](A, B) {
      let Q = new URL(A.origin);
      return this.#Z(Q).dispatch(A, B);
    }
    async [G34]() {
      await this[U61].close();
      if (!this[Sk][orA]) {
        await this[Sk].close();
      }
      if (!this[Yg][orA]) {
        await this[Yg].close();
      }
    }
    async [Y34](A) {
      await this[U61].destroy(A);
      if (!this[Sk][trA]) {
        await this[Sk].destroy(A);
      }
      if (!this[Yg][trA]) {
        await this[Yg].destroy(A);
      }
    }
    #Z(A) {
      let {
        protocol: B,
        host: Q,
        port: Z
      } = A;
      Q = Q.replace(/:\d*$/, "").toLowerCase();
      Z = Number.parseInt(Z, 10) || J34[B] || 0;
      if (!this.#G(Q, Z)) {
        return this[U61];
      }
      if (B === "https:") {
        return this[Yg];
      }
      return this[Sk];
    }
    #G(A, B) {
      if (this.#Y) {
        this.#J();
      }
      if (this.#B.length === 0) {
        return true;
      }
      if (this.#A === "*") {
        return false;
      }
      for (let Q = 0; Q < this.#B.length; Q++) {
        let Z = this.#B[Q];
        if (Z.port && Z.port !== B) {
          continue;
        }
        if (!/^[.*]/.test(Z.hostname)) {
          if (A === Z.hostname) {
            return false;
          }
        } else if (A.endsWith(Z.hostname.replace(/^\*/, ""))) {
          return false;
        }
      }
      return true;
    }
    #J() {
      let A = this.#Q.noProxy ?? this.#F;
      let B = A.split(/[,\s]/);
      let Q = [];
      for (let Z = 0; Z < B.length; Z++) {
        let G = B[Z];
        if (!G) {
          continue;
        }
        let Y = G.match(/^(.+):(\d+)$/);
        Q.push({
          hostname: (Y ? Y[1] : G).toLowerCase(),
          port: Y ? Number.parseInt(Y[2], 10) : 0
        });
      }
      this.#A = A;
      this.#B = Q;
    }
    get #Y() {
      if (this.#Q.noProxy !== undefined) {
        return false;
      }
      return this.#A !== this.#F;
    }
    get #F() {
      return process.env.no_proxy ?? process.env.NO_PROXY ?? "";
    }
  }
  QoA.exports = BoA;
}