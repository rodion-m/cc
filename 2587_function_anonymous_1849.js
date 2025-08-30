RKB => {
  Object.defineProperty(RKB, "__esModule", {
    value: true
  });
  RKB.hostDetector = undefined;
  var bE0 = lP();
  var MKB = X1("os");
  var X05 = qKB();
  var F05 = vE0();
  class OKB {
    detect(A) {
      return {
        attributes: {
          [bE0.SEMRESATTRS_HOST_NAME]: MKB.hostname(),
          [bE0.SEMRESATTRS_HOST_ARCH]: F05.normalizeArch(MKB.arch()),
          [bE0.SEMRESATTRS_HOST_ID]: X05.getMachineId()
        }
      };
    }
  }
  RKB.hostDetector = new OKB();
}