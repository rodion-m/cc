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