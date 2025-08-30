te => {
  Object.defineProperty(te, "__esModule", {
    value: true
  });
  te.serviceInstanceIdDetector = te.processDetector = te.osDetector = te.hostDetector = undefined;
  var C05 = PKB();
  Object.defineProperty(te, "hostDetector", {
    enumerable: true,
    get: function () {
      return C05.hostDetector;
    }
  });
  var U05 = xKB();
  Object.defineProperty(te, "osDetector", {
    enumerable: true,
    get: function () {
      return U05.osDetector;
    }
  });
  var E05 = hKB();
  Object.defineProperty(te, "processDetector", {
    enumerable: true,
    get: function () {
      return E05.processDetector;
    }
  });
  var $05 = dKB();
  Object.defineProperty(te, "serviceInstanceIdDetector", {
    enumerable: true,
    get: function () {
      return $05.serviceInstanceIdDetector;
    }
  });
}