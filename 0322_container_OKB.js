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