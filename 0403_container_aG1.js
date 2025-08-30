class aG1 extends Error {
    constructor(A) {
      super(A);
      this.name = "InterceptorConfigurationError";
      Error.captureStackTrace(this, aG1);
    }
  }