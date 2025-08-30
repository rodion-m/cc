class Xx {
    constructor(A, B = {}) {
      let Q;
      if (!oS1(A)) {
        if (A && A.href) {
          Q = oF0(A.href);
        } else {
          Q = oF0(`${A}`);
        }
        A = {};
      } else {
        Q = oF0(A.url);
      }
      let Z = B.method || A.method || "GET";
      Z = Z.toUpperCase();
      if ((B.body != null || oS1(A) && A.body !== null) && (Z === "GET" || Z === "HEAD")) {
        throw new TypeError("Request with GET/HEAD method cannot have body");
      }
      let G = B.body ?? (oS1(A) && A.body !== null ? Sp2(A) : null);
      gW.call(this, G, {
        timeout: B.timeout || A.timeout || 0,
        size: B.size || A.size || 0
      });
      let Y = new jU(B.headers || A.headers || {});
      if (G != null && !Y.has("Content-Type")) {
        let W = jp2(G);
        if (W) {
          Y.append("Content-Type", W);
        }
      }
      let I = oS1(A) ? A.signal : null;
      if ("signal" in B) {
        I = B.signal;
      }
      if (I != null && !UC6(I)) {
        throw new TypeError("Expected signal to be an instanceof AbortSignal");
      }
      this[LP] = {
        method: Z,
        redirect: B.redirect || A.redirect || "follow",
        headers: Y,
        parsedURL: Q,
        signal: I
      };
      this.follow = B.follow !== undefined ? B.follow : A.follow !== undefined ? A.follow : 20;
      this.compress = B.compress !== undefined ? B.compress : A.compress !== undefined ? A.compress : true;
      this.counter = B.counter || A.counter || 0;
      this.agent = B.agent || A.agent;
    }
    get method() {
      return this[LP].method;
    }
    get url() {
      return DC6(this[LP].parsedURL);
    }
    get headers() {
      return this[LP].headers;
    }
    get redirect() {
      return this[LP].redirect;
    }
    get signal() {
      return this[LP].signal;
    }
    clone() {
      return new Xx(this);
    }
  }