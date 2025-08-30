function GA2() {
  if (!KT()) {
    return;
  }
  if (process.env.NODE_EXTRA_CA_CERTS) {
    x1("NODE_EXTRA_CA_CERTS detected - Node.js will automatically append to built-in CAs");
  }
}