uKB => {
  Object.defineProperty(uKB, "__esModule", {
    value: true
  });
  uKB.serviceInstanceIdDetector = undefined;
  var z05 = lP();
  var D05 = X1("crypto");
  class gKB {
    detect(A) {
      return {
        attributes: {
          [z05.SEMRESATTRS_SERVICE_INSTANCE_ID]: D05.randomUUID()
        }
      };
    }
  }
  uKB.serviceInstanceIdDetector = new gKB();
}