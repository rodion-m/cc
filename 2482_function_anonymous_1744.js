L6B => {
  Object.defineProperty(L6B, "__esModule", {
    value: true
  });
  L6B.validateValue = L6B.validateKey = undefined;
  var LU0 = "[_0-9a-z-*/]";
  var ih6 = `[a-z]${LU0}{0,255}`;
  var nh6 = `[a-z0-9]${LU0}{0,240}@[a-z]${LU0}{0,13}`;
  var ah6 = new RegExp(`^(?:${ih6}|${nh6})$`);
  var sh6 = /^[ -~]{0,255}[!-~]$/;
  var rh6 = /,|=/;
  function oh6(A) {
    return ah6.test(A);
  }
  L6B.validateKey = oh6;
  function th6(A) {
    return sh6.test(A) && !rh6.test(A);
  }
  L6B.validateValue = th6;
}