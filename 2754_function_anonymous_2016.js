nNB => {
  Object.defineProperty(nNB, "__esModule", {
    value: true
  });
  nNB.StreamDecoder = undefined;
  var dM;
  (function (A) {
    A[A.NO_DATA = 0] = "NO_DATA";
    A[A.READING_SIZE = 1] = "READING_SIZE";
    A[A.READING_MESSAGE = 2] = "READING_MESSAGE";
  })(dM ||= {});
  class iNB {
    constructor(A) {
      this.maxReadMessageLength = A;
      this.readState = dM.NO_DATA;
      this.readCompressFlag = Buffer.alloc(1);
      this.readPartialSize = Buffer.alloc(4);
      this.readSizeRemaining = 4;
      this.readMessageSize = 0;
      this.readPartialMessage = [];
      this.readMessageRemaining = 0;
    }
    write(A) {
      let B = 0;
      let Q;
      let Z = [];
      while (B < A.length) {
        switch (this.readState) {
          case dM.NO_DATA:
            this.readCompressFlag = A.slice(B, B + 1);
            B += 1;
            this.readState = dM.READING_SIZE;
            this.readPartialSize.fill(0);
            this.readSizeRemaining = 4;
            this.readMessageSize = 0;
            this.readMessageRemaining = 0;
            this.readPartialMessage = [];
            break;
          case dM.READING_SIZE:
            Q = Math.min(A.length - B, this.readSizeRemaining);
            A.copy(this.readPartialSize, 4 - this.readSizeRemaining, B, B + Q);
            this.readSizeRemaining -= Q;
            B += Q;
            if (this.readSizeRemaining === 0) {
              this.readMessageSize = this.readPartialSize.readUInt32BE(0);
              if (this.maxReadMessageLength !== -1 && this.readMessageSize > this.maxReadMessageLength) {
                throw new Error(`Received message larger than max (${this.readMessageSize} vs ${this.maxReadMessageLength})`);
              }
              this.readMessageRemaining = this.readMessageSize;
              if (this.readMessageRemaining > 0) {
                this.readState = dM.READING_MESSAGE;
              } else {
                let G = Buffer.concat([this.readCompressFlag, this.readPartialSize], 5);
                this.readState = dM.NO_DATA;
                Z.push(G);
              }
            }
            break;
          case dM.READING_MESSAGE:
            Q = Math.min(A.length - B, this.readMessageRemaining);
            this.readPartialMessage.push(A.slice(B, B + Q));
            this.readMessageRemaining -= Q;
            B += Q;
            if (this.readMessageRemaining === 0) {
              let G = [this.readCompressFlag, this.readPartialSize].concat(this.readPartialMessage);
              let Y = Buffer.concat(G, this.readMessageSize + 5);
              this.readState = dM.NO_DATA;
              Z.push(Y);
            }
            break;
          default:
            throw new Error("Unexpected read state");
        }
      }
      return Z;
    }
  }
  nNB.StreamDecoder = iNB;
}