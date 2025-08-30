ix => {
  Object.defineProperty(ix, "__esModule", {
    value: true
  });
  ix.noopDetector = ix.serviceInstanceIdDetector = ix.processDetector = ix.osDetector = ix.hostDetector = ix.envDetector = undefined;
  var L05 = AKB();
  Object.defineProperty(ix, "envDetector", {
    enumerable: true,
    get: function () {
      return L05.envDetector;
    }
  });
  var Vx1 = lKB();
  Object.defineProperty(ix, "hostDetector", {
    enumerable: true,
    get: function () {
      return Vx1.hostDetector;
    }
  });
  Object.defineProperty(ix, "osDetector", {
    enumerable: true,
    get: function () {
      return Vx1.osDetector;
    }
  });
  Object.defineProperty(ix, "processDetector", {
    enumerable: true,
    get: function () {
      return Vx1.processDetector;
    }
  });
  Object.defineProperty(ix, "serviceInstanceIdDetector", {
    enumerable: true,
    get: function () {
      return Vx1.serviceInstanceIdDetector;
    }
  });
  var M05 = nKB();
  Object.defineProperty(ix, "noopDetector", {
    enumerable: true,
    get: function () {
      return M05.noopDetector;
    }
  });
}