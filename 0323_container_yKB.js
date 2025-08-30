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