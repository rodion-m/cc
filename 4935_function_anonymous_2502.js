A => {
  let B = KT();
  let Q = {
    httpProxy: A,
    httpsProxy: A,
    noProxy: process.env.NO_PROXY || process.env.no_proxy
  };
  if (B) {
    Q.connect = {
      cert: B.cert,
      key: B.key,
      passphrase: B.passphrase
    };
  }
  return new u40(Q);
}