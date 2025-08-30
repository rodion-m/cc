yn2 => {
  Object.defineProperty(yn2, "__esModule", {
    value: true
  });
  yn2.GCPEnv = undefined;
  yn2.clear = NE6;
  yn2.getEnv = LE6;
  var jn2 = R31();
  var TP;
  (function (A) {
    A.APP_ENGINE = "APP_ENGINE";
    A.KUBERNETES_ENGINE = "KUBERNETES_ENGINE";
    A.CLOUD_FUNCTIONS = "CLOUD_FUNCTIONS";
    A.COMPUTE_ENGINE = "COMPUTE_ENGINE";
    A.CLOUD_RUN = "CLOUD_RUN";
    A.NONE = "NONE";
  })(TP || (yn2.GCPEnv = TP = {}));
  var j31;
  function NE6() {
    j31 = undefined;
  }
  async function LE6() {
    if (j31) {
      return j31;
    }
    j31 = ME6();
    return j31;
  }
  async function ME6() {
    let A = TP.NONE;
    if (OE6()) {
      A = TP.APP_ENGINE;
    } else if (RE6()) {
      A = TP.CLOUD_FUNCTIONS;
    } else if (await SE6()) {
      if (await PE6()) {
        A = TP.KUBERNETES_ENGINE;
      } else if (TE6()) {
        A = TP.CLOUD_RUN;
      } else {
        A = TP.COMPUTE_ENGINE;
      }
    } else {
      A = TP.NONE;
    }
    return A;
  }
  function OE6() {
    return !!process.env.GAE_SERVICE || !!process.env.GAE_MODULE_NAME;
  }
  function RE6() {
    return !!process.env.FUNCTION_NAME || !!process.env.FUNCTION_TARGET;
  }
  function TE6() {
    return !!process.env.K_CONFIGURATION;
  }
  async function PE6() {
    try {
      await jn2.instance("attributes/cluster-name");
      return true;
    } catch (A) {
      return false;
    }
  }
  async function SE6() {
    return jn2.isAvailable();
  }
}