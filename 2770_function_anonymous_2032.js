QMB => {
  Object.defineProperty(QMB, "__esModule", {
    value: true
  });
  QMB.ChannelImplementation = undefined;
  var uG5 = uG1();
  var mG5 = Tq0();
  class BMB {
    constructor(A, B, Q) {
      if (typeof A !== "string") {
        throw new TypeError("Channel target must be a string");
      }
      if (!(B instanceof uG5.ChannelCredentials)) {
        throw new TypeError("Channel credentials must be a ChannelCredentials object");
      }
      if (Q) {
        if (typeof Q !== "object") {
          throw new TypeError("Channel options must be an object");
        }
      }
      this.internalChannel = new mG5.InternalChannel(A, B, Q);
    }
    close() {
      this.internalChannel.close();
    }
    getTarget() {
      return this.internalChannel.getTarget();
    }
    getConnectivityState(A) {
      return this.internalChannel.getConnectivityState(A);
    }
    watchConnectivityState(A, B, Q) {
      this.internalChannel.watchConnectivityState(A, B, Q);
    }
    getChannelzRef() {
      return this.internalChannel.getChannelzRef();
    }
    createCall(A, B, Q, Z, G) {
      if (typeof A !== "string") {
        throw new TypeError("Channel#createCall: method must be a string");
      }
      if (typeof B !== "number" && !(B instanceof Date)) {
        throw new TypeError("Channel#createCall: deadline must be a number or Date");
      }
      return this.internalChannel.createCall(A, B, Q, Z, G);
    }
  }
  QMB.ChannelImplementation = BMB;
}