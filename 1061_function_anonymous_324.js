(bo5, gr0) => {
  var fr0 = X1("path");
  var VvQ = xr0();
  var KvQ = br0();
  function hr0(A, B) {
    let Q = A.options.env || process.env;
    let Z = process.cwd();
    let G = A.options.cwd != null;
    let Y = G && process.chdir !== undefined && !process.chdir.disabled;
    if (Y) {
      try {
        process.chdir(A.options.cwd);
      } catch (W) {}
    }
    let I;
    try {
      I = VvQ.sync(A.command, {
        path: Q[KvQ({
          env: Q
        })],
        pathExt: B ? fr0.delimiter : undefined
      });
    } catch (W) {} finally {
      if (Y) {
        process.chdir(Z);
      }
    }
    if (I) {
      I = fr0.resolve(G ? A.options.cwd : "", I);
    }
    return I;
  }
  function HvQ(A) {
    return hr0(A) || hr0(A, true);
  }
  gr0.exports = HvQ;
}