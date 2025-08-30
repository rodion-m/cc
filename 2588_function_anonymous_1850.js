kKB => {
  Object.defineProperty(kKB, "__esModule", {
    value: true
  });
  kKB.osDetector = undefined;
  var SKB = lP();
  var jKB = X1("os");
  var V05 = vE0();
  class yKB {
    detect(A) {
      return {
        attributes: {
          [SKB.SEMRESATTRS_OS_TYPE]: V05.normalizeType(jKB.platform()),
          [SKB.SEMRESATTRS_OS_VERSION]: jKB.release()
        }
      };
    }
  }
  kKB.osDetector = new yKB();
}