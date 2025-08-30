YDB => {
  Object.defineProperty(YDB, "__esModule", {
    value: true
  });
  YDB.getSharedConfigurationDefaults = YDB.mergeOtlpSharedConfigurationWithDefaults = YDB.wrapStaticHeadersInFunction = YDB.validateTimeoutMillis = undefined;
  function GDB(A) {
    if (Number.isFinite(A) && A > 0) {
      return A;
    }
    throw new Error(`Configuration: timeoutMillis is invalid, expected number greater than 0 (actual: '${A}')`);
  }
  YDB.validateTimeoutMillis = GDB;
  function J25(A) {
    if (A == null) {
      return;
    }
    return () => A;
  }
  YDB.wrapStaticHeadersInFunction = J25;
  function X25(A, B, Q) {
    return {
      timeoutMillis: GDB(A.timeoutMillis ?? B.timeoutMillis ?? Q.timeoutMillis),
      concurrencyLimit: A.concurrencyLimit ?? B.concurrencyLimit ?? Q.concurrencyLimit,
      compression: A.compression ?? B.compression ?? Q.compression
    };
  }
  YDB.mergeOtlpSharedConfigurationWithDefaults = X25;
  function F25() {
    return {
      timeoutMillis: 10000,
      concurrencyLimit: 30,
      compression: "none"
    };
  }
  YDB.getSharedConfigurationDefaults = F25;
}