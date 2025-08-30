ee => {
  Object.defineProperty(ee, "__esModule", {
    value: true
  });
  ee.serviceInstanceIdDetector = ee.processDetector = ee.osDetector = ee.hostDetector = undefined;
  var Fx1 = cKB();
  Object.defineProperty(ee, "hostDetector", {
    enumerable: true,
    get: function () {
      return Fx1.hostDetector;
    }
  });
  Object.defineProperty(ee, "osDetector", {
    enumerable: true,
    get: function () {
      return Fx1.osDetector;
    }
  });
  Object.defineProperty(ee, "processDetector", {
    enumerable: true,
    get: function () {
      return Fx1.processDetector;
    }
  });
  Object.defineProperty(ee, "serviceInstanceIdDetector", {
    enumerable: true,
    get: function () {
      return Fx1.serviceInstanceIdDetector;
    }
  });
}