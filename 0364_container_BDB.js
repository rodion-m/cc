class BDB extends Error {
    code;
    name = "OTLPExporterError";
    data;
    constructor(A, B, Q) {
      super(A);
      this.data = Q;
      this.code = B;
    }
  }