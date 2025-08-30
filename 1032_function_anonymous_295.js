Ea0 => {
  Object.defineProperty(Ea0, "__esModule", {
    value: true
  });
  var Ua0 = EA();
  function xSQ(A, B) {
    return Ua0.extractRequestData(A, {
      include: B
    });
  }
  function vSQ(A, B, Q = {}) {
    return Ua0.addRequestDataToEvent(A, B, {
      include: Q
    });
  }
  Ea0.extractRequestData = xSQ;
  Ea0.parseRequest = vSQ;
}