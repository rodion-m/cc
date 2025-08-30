_i0 => {
  var {
    _nullishCoalesce: Xp1
  } = EA();
  Object.defineProperty(_i0, "__esModule", {
    value: true
  });
  var oOQ = X1("http");
  var tOQ = X1("https");
  var eOQ = X1("stream");
  var ki0 = X1("url");
  var ARQ = X1("zlib");
  var yi0 = j9();
  var BRQ = EA();
  var QRQ = ji0();
  var ZRQ = 32768;
  function GRQ(A) {
    return new eOQ.Readable({
      read() {
        this.push(A);
        this.push(null);
      }
    });
  }
  function YRQ(A) {
    let B;
    try {
      B = new ki0.URL(A.url);
    } catch (J) {
      BRQ.consoleSandbox(() => {
        console.warn("[@sentry/node]: Invalid dsn or tunnel option, will not send any events. The tunnel option must be a full URL when used.");
      });
      return yi0.createTransport(A, () => Promise.resolve({}));
    }
    let Q = B.protocol === "https:";
    let Z = IRQ(B, A.proxy || (Q ? process.env.https_proxy : undefined) || process.env.http_proxy);
    let G = Q ? tOQ : oOQ;
    let Y = A.keepAlive === undefined ? false : A.keepAlive;
    let I = Z ? new QRQ.HttpsProxyAgent(Z) : new G.Agent({
      keepAlive: Y,
      maxSockets: 30,
      timeout: 2000
    });
    let W = WRQ(A, Xp1(A.httpModule, () => G), I);
    return yi0.createTransport(A, W);
  }
  function IRQ(A, B) {
    let {
      no_proxy: Q
    } = process.env;
    if (Q && Q.split(",").some(G => A.host.endsWith(G) || A.hostname.endsWith(G))) {
      return;
    } else {
      return B;
    }
  }
  function WRQ(A, B, Q) {
    let {
      hostname: Z,
      pathname: G,
      port: Y,
      protocol: I,
      search: W
    } = new ki0.URL(A.url);
    return function J(X) {
      return new Promise((F, V) => {
        let K = GRQ(X.body);
        let H = {
          ...A.headers
        };
        if (X.body.length > ZRQ) {
          H["content-encoding"] = "gzip";
          K = K.pipe(ARQ.createGzip());
        }
        let z = B.request({
          method: "POST",
          agent: Q,
          headers: H,
          hostname: Z,
          path: `${G}${W}`,
          port: Y,
          protocol: I,
          ca: A.caCerts
        }, D => {
          D.on("data", () => {});
          D.on("end", () => {});
          D.setEncoding("utf8");
          let C = Xp1(D.headers["retry-after"], () => null);
          let w = Xp1(D.headers["x-sentry-rate-limits"], () => null);
          F({
            statusCode: D.statusCode,
            headers: {
              "retry-after": C,
              "x-sentry-rate-limits": Array.isArray(w) ? w[0] : w
            }
          });
        });
        z.on("error", V);
        K.pipe(z);
      });
    };
  }
  _i0.makeNodeTransport = YRQ;
}