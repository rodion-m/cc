oi2 => {
  Object.defineProperty(oi2, "__esModule", {
    value: true
  });
  oi2.DefaultTransporter = undefined;
  var oU6 = zw();
  var tU6 = si2();
  var eU6 = wV0();
  var ri2 = "google-api-nodejs-client";
  class T31 {
    constructor() {
      this.instance = new oU6.Gaxios();
    }
    configure(A = {}) {
      A.headers = A.headers || {};
      if (typeof window === "undefined") {
        let B = A.headers["User-Agent"];
        if (!B) {
          A.headers["User-Agent"] = T31.USER_AGENT;
        } else if (!B.includes(`${ri2}/`)) {
          A.headers["User-Agent"] = `${B} ${T31.USER_AGENT}`;
        }
        if (!A.headers["x-goog-api-client"]) {
          let Q = process.version.replace(/^v/, "");
          A.headers["x-goog-api-client"] = `gl-node/${Q}`;
        }
      }
      return A;
    }
    request(A) {
      A = this.configure(A);
      tU6.validate(A);
      return this.instance.request(A).catch(B => {
        throw this.processError(B);
      });
    }
    get defaults() {
      return this.instance.defaults;
    }
    set defaults(A) {
      this.instance.defaults = A;
    }
    processError(A) {
      let B = A.response;
      let Q = A;
      let Z = B ? B.data : null;
      if (B && Z && Z.error && B.status !== 200) {
        if (typeof Z.error === "string") {
          Q.message = Z.error;
          Q.status = B.status;
        } else if (Array.isArray(Z.error.errors)) {
          Q.message = Z.error.errors.map(G => G.message).join(`
`);
          Q.code = Z.error.code;
          Q.errors = Z.error.errors;
        } else {
          Q.message = Z.error.message;
          Q.code = Z.error.code;
        }
      } else if (B && B.status >= 400) {
        Q.message = Z;
        Q.status = B.status;
      }
      return Q;
    }
  }
  oi2.DefaultTransporter = T31;
  T31.USER_AGENT = `${ri2}/${eU6.version}`;
}