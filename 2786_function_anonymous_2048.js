vOB => {
  Object.defineProperty(vOB, "__esModule", {
    value: true
  });
  vOB.createOtlpGrpcExporterTransport = vOB.GrpcExporterTransport = vOB.createEmptyMetadata = vOB.createSslCredentials = vOB.createInsecureCredentials = undefined;
  var FW5 = 0;
  var VW5 = 2;
  function KW5(A) {
    if (A === "gzip") {
      return VW5;
    } else {
      return FW5;
    }
  }
  function HW5() {
    let {
      credentials: A
    } = wY1();
    return A.createInsecure();
  }
  vOB.createInsecureCredentials = HW5;
  function zW5(A, B, Q) {
    let {
      credentials: Z
    } = wY1();
    return Z.createSsl(A, B, Q);
  }
  vOB.createSslCredentials = zW5;
  function DW5() {
    let {
      Metadata: A
    } = wY1();
    return new A();
  }
  vOB.createEmptyMetadata = DW5;
  class VN0 {
    _parameters;
    _client;
    _metadata;
    constructor(A) {
      this._parameters = A;
    }
    shutdown() {
      this._client?.close();
    }
    send(A, B) {
      let Q = Buffer.from(A);
      if (this._client == null) {
        let {
          createServiceClientConstructor: Z
        } = xOB();
        try {
          this._metadata = this._parameters.metadata();
        } catch (Y) {
          return Promise.resolve({
            status: "failure",
            error: Y
          });
        }
        let G = Z(this._parameters.grpcPath, this._parameters.grpcName);
        try {
          this._client = new G(this._parameters.address, this._parameters.credentials(), {
            "grpc.default_compression_algorithm": KW5(this._parameters.compression)
          });
        } catch (Y) {
          return Promise.resolve({
            status: "failure",
            error: Y
          });
        }
      }
      return new Promise(Z => {
        let G = Date.now() + B;
        if (this._metadata == null) {
          return Z({
            error: new Error("metadata was null"),
            status: "failure"
          });
        }
        this._client.export(Q, this._metadata, {
          deadline: G
        }, (Y, I) => {
          if (Y) {
            Z({
              status: "failure",
              error: Y
            });
          } else {
            Z({
              data: I,
              status: "success"
            });
          }
        });
      });
    }
  }
  vOB.GrpcExporterTransport = VN0;
  function CW5(A) {
    return new VN0(A);
  }
  vOB.createOtlpGrpcExporterTransport = CW5;
}