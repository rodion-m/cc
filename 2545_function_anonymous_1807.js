TM => {
  Object.defineProperty(TM, "__esModule", {
    value: true
  });
  TM.getStringListFromEnv = TM.getNumberFromEnv = TM.getStringFromEnv = TM.getBooleanFromEnv = TM.unrefTimer = TM.otperformance = TM._globalThis = TM.SDK_INFO = undefined;
  var lx = PXB();
  Object.defineProperty(TM, "SDK_INFO", {
    enumerable: true,
    get: function () {
      return lx.SDK_INFO;
    }
  });
  Object.defineProperty(TM, "_globalThis", {
    enumerable: true,
    get: function () {
      return lx._globalThis;
    }
  });
  Object.defineProperty(TM, "otperformance", {
    enumerable: true,
    get: function () {
      return lx.otperformance;
    }
  });
  Object.defineProperty(TM, "unrefTimer", {
    enumerable: true,
    get: function () {
      return lx.unrefTimer;
    }
  });
  Object.defineProperty(TM, "getBooleanFromEnv", {
    enumerable: true,
    get: function () {
      return lx.getBooleanFromEnv;
    }
  });
  Object.defineProperty(TM, "getStringFromEnv", {
    enumerable: true,
    get: function () {
      return lx.getStringFromEnv;
    }
  });
  Object.defineProperty(TM, "getNumberFromEnv", {
    enumerable: true,
    get: function () {
      return lx.getNumberFromEnv;
    }
  });
  Object.defineProperty(TM, "getStringListFromEnv", {
    enumerable: true,
    get: function () {
      return lx.getStringListFromEnv;
    }
  });
}