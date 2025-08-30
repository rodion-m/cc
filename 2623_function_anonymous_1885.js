QDB => {
  Object.defineProperty(QDB, "__esModule", {
    value: true
  });
  QDB.OTLPExporterError = undefined;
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
  QDB.OTLPExporterError = BDB;
}