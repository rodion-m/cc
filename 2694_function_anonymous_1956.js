cEB => {
  Object.defineProperty(cEB, "__esModule", {
    value: true
  });
  cEB.CIPHER_SUITES = undefined;
  cEB.getDefaultRootsData = I45;
  var Y45 = X1("fs");
  cEB.CIPHER_SUITES = process.env.GRPC_SSL_CIPHER_SUITES;
  var dEB = process.env.GRPC_DEFAULT_SSL_ROOTS_FILE_PATH;
  var n$0 = null;
  function I45() {
    if (dEB) {
      if (n$0 === null) {
        n$0 = Y45.readFileSync(dEB);
      }
      return n$0;
    }
    return null;
  }
}