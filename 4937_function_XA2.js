function XA2() {
  let A = p61();
  let B = QA2();
  let Q = KT();
  if (A) {
    GB.defaults.proxy = false;
    let Z;
    if (Q) {
      Z = new Hq1.HttpsProxyAgent(A, {
        cert: Q.cert,
        key: Q.key,
        passphrase: Q.passphrase
      });
    } else {
      Z = new Hq1.HttpsProxyAgent(A);
    }
    GB.interceptors.request.use(G => {
      if (G.url && sJ4(G.url)) {
        if (B) {
          G.httpsAgent = B;
          G.httpAgent = B;
        } else {
          delete G.httpsAgent;
          delete G.httpAgent;
        }
      } else {
        G.httpsAgent = Z;
        G.httpAgent = Z;
      }
      return G;
    });
    Kq1(WA2(A));
  } else if (B) {
    GB.defaults.httpsAgent = B;
    let Z = Cg();
    if (Z.dispatcher) {
      Kq1(Z.dispatcher);
    }
  }
}