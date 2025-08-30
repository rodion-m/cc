function Cg() {
  let A = KT();
  if (!A) {
    return {};
  }
  let B = {
    cert: A.cert,
    key: A.key,
    passphrase: A.passphrase
  };
  let Q = new g40({
    connect: B,
    pipelining: 1
  });
  x1("mTLS: Created undici agent with custom certificates");
  return {
    dispatcher: Q
  };
}