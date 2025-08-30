ad0 => {
  Object.defineProperty(ad0, "__esModule", {
    value: true
  });
  function WUQ(A, ...B) {
    let Q = new String(String.raw(A, ...B));
    Q.__sentry_template_string__ = A.join("\0").replace(/%/g, "%%").replace(/\0/g, "%s");
    Q.__sentry_template_values__ = B;
    return Q;
  }
  ad0.parameterize = WUQ;
}