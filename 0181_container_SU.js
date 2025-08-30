class SU {
    constructor(A = null, B = {}) {
      gW.call(this, A, B);
      let Q = B.status || 200;
      let Z = new jU(B.headers);
      if (A != null && !Z.has("Content-Type")) {
        let G = jp2(A);
        if (G) {
          Z.append("Content-Type", G);
        }
      }
      this[Wx] = {
        url: B.url,
        status: Q,
        statusText: B.statusText || KC6[Q],
        headers: Z,
        counter: B.counter
      };
    }
    get url() {
      return this[Wx].url || "";
    }
    get status() {
      return this[Wx].status;
    }
    get ok() {
      return this[Wx].status >= 200 && this[Wx].status < 300;
    }
    get redirected() {
      return this[Wx].counter > 0;
    }
    get statusText() {
      return this[Wx].statusText;
    }
    get headers() {
      return this[Wx].headers;
    }
    clone() {
      return new SU(Sp2(this), {
        url: this.url,
        status: this.status,
        statusText: this.statusText,
        headers: this.headers,
        ok: this.ok,
        redirected: this.redirected
      });
    }
  }