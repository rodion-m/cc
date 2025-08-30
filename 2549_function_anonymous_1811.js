dXB => {
  Object.defineProperty(dXB, "__esModule", {
    value: true
  });
  dXB.validateValue = dXB.validateKey = undefined;
  var HE0 = "[_0-9a-z-*/]";
  var st6 = `[a-z]${HE0}{0,255}`;
  var rt6 = `[a-z0-9]${HE0}{0,240}@[a-z]${HE0}{0,13}`;
  var ot6 = new RegExp(`^(?:${st6}|${rt6})$`);
  var tt6 = /^[ -~]{0,255}[!-~]$/;
  var et6 = /,|=/;
  function Ae6(A) {
    return ot6.test(A);
  }
  dXB.validateKey = Ae6;
  function Be6(A) {
    return tt6.test(A) && !et6.test(A);
  }
  dXB.validateValue = Be6;
}