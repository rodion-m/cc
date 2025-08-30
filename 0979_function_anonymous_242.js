al0 => {
  Object.defineProperty(al0, "__esModule", {
    value: true
  });
  var rqQ = XB1();
  var oqQ = () => {
    let A = rqQ.getNavigationEntry();
    return A && A.activationStart || 0;
  };
  al0.getActivationStart = oqQ;
}