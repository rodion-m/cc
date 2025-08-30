function ZA2() {
  let A = KT();
  if (!A) {
    return;
  }
  return {
    cert: A.cert,
    key: A.key,
    passphrase: A.passphrase
  };
}