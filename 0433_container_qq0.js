class qq0 extends cZ5.BaseFilter {
    constructor(A, B) {
      var G;
      super();
      this.sharedFilterConfig = B;
      this.sendCompression = new P11();
      this.receiveCompression = new P11();
      this.currentCompressionAlgorithm = "identity";
      let Y = A["grpc.default_compression_algorithm"];
      this.maxReceiveMessageLength = A["grpc.max_receive_message_length"] ?? T11.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH;
      this.maxSendMessageLength = A["grpc.max_send_message_length"] ?? T11.DEFAULT_MAX_SEND_MESSAGE_LENGTH;
      if (Y !== undefined) {
        if (pZ5(Y)) {
          let I = ULB.CompressionAlgorithms[Y];
          let W = (G = B.serverSupportedEncodingHeader) === null || G === undefined ? undefined : G.split(",");
          if (!W || W.includes(I)) {
            this.currentCompressionAlgorithm = I;
            this.sendCompression = CLB(this.currentCompressionAlgorithm, -1);
          }
        } else {
          lZ5.log(T11.LogVerbosity.ERROR, `Invalid value provided for grpc.default_compression_algorithm option: ${Y}`);
        }
      }
    }
    async sendMetadata(A) {
      let B = await A;
      B.set("grpc-accept-encoding", "identity,deflate,gzip");
      B.set("accept-encoding", "identity");
      if (this.currentCompressionAlgorithm === "identity") {
        B.remove("grpc-encoding");
      } else {
        B.set("grpc-encoding", this.currentCompressionAlgorithm);
      }
      return B;
    }
    receiveMetadata(A) {
      let B = A.get("grpc-encoding");
      if (B.length > 0) {
        let Z = B[0];
        if (typeof Z === "string") {
          this.receiveCompression = CLB(Z, this.maxReceiveMessageLength);
        }
      }
      A.remove("grpc-encoding");
      let Q = A.get("grpc-accept-encoding")[0];
      if (Q) {
        this.sharedFilterConfig.serverSupportedEncodingHeader = Q;
        if (!Q.split(",").includes(this.currentCompressionAlgorithm)) {
          this.sendCompression = new P11();
          this.currentCompressionAlgorithm = "identity";
        }
      }
      A.remove("grpc-accept-encoding");
      return A;
    }
    async sendMessage(A) {
      let Q = await A;
      if (this.maxSendMessageLength !== -1 && Q.message.length > this.maxSendMessageLength) {
        throw {
          code: T11.Status.RESOURCE_EXHAUSTED,
          details: `Attempted to send message with a size larger than ${this.maxSendMessageLength}`
        };
      }
      let Z;
      if (this.sendCompression instanceof P11) {
        Z = false;
      } else {
        Z = ((Q.flags ?? 0) & 2) === 0;
      }
      return {
        message: await this.sendCompression.writeMessage(Q.message, Z),
        flags: Q.flags
      };
    }
    async receiveMessage(A) {
      return this.receiveCompression.readMessage(await A);
    }
  }