(ww8, p02) => {
  var {
    Transform: zJ4
  } = X1("node:stream");
  var {
    isASCIINumber: d02,
    isValidLastEventId: c02
  } = h40();
  var FT = [239, 187, 191];
  class l02 extends zJ4 {
    state = null;
    checkBOM = true;
    crlfCheck = false;
    eventEndCheck = false;
    buffer = null;
    pos = 0;
    event = {
      data: undefined,
      event: undefined,
      id: undefined,
      retry: undefined
    };
    constructor(A = {}) {
      A.readableObjectMode = true;
      super(A);
      this.state = A.eventSourceSettings || {};
      if (A.push) {
        this.push = A.push;
      }
    }
    _transform(A, B, Q) {
      if (A.length === 0) {
        Q();
        return;
      }
      if (this.buffer) {
        this.buffer = Buffer.concat([this.buffer, A]);
      } else {
        this.buffer = A;
      }
      if (this.checkBOM) {
        switch (this.buffer.length) {
          case 1:
            if (this.buffer[0] === FT[0]) {
              Q();
              return;
            }
            this.checkBOM = false;
            Q();
            return;
          case 2:
            if (this.buffer[0] === FT[0] && this.buffer[1] === FT[1]) {
              Q();
              return;
            }
            this.checkBOM = false;
            break;
          case 3:
            if (this.buffer[0] === FT[0] && this.buffer[1] === FT[1] && this.buffer[2] === FT[2]) {
              this.buffer = Buffer.alloc(0);
              this.checkBOM = false;
              Q();
              return;
            }
            this.checkBOM = false;
            break;
          default:
            if (this.buffer[0] === FT[0] && this.buffer[1] === FT[1] && this.buffer[2] === FT[2]) {
              this.buffer = this.buffer.subarray(3);
            }
            this.checkBOM = false;
            break;
        }
      }
      while (this.pos < this.buffer.length) {
        if (this.eventEndCheck) {
          if (this.crlfCheck) {
            if (this.buffer[this.pos] === 10) {
              this.buffer = this.buffer.subarray(this.pos + 1);
              this.pos = 0;
              this.crlfCheck = false;
              continue;
            }
            this.crlfCheck = false;
          }
          if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
            if (this.buffer[this.pos] === 13) {
              this.crlfCheck = true;
            }
            this.buffer = this.buffer.subarray(this.pos + 1);
            this.pos = 0;
            if (this.event.data !== undefined || this.event.event || this.event.id || this.event.retry) {
              this.processEvent(this.event);
            }
            this.clearEvent();
            continue;
          }
          this.eventEndCheck = false;
          continue;
        }
        if (this.buffer[this.pos] === 10 || this.buffer[this.pos] === 13) {
          if (this.buffer[this.pos] === 13) {
            this.crlfCheck = true;
          }
          this.parseLine(this.buffer.subarray(0, this.pos), this.event);
          this.buffer = this.buffer.subarray(this.pos + 1);
          this.pos = 0;
          this.eventEndCheck = true;
          continue;
        }
        this.pos++;
      }
      Q();
    }
    parseLine(A, B) {
      if (A.length === 0) {
        return;
      }
      let Q = A.indexOf(58);
      if (Q === 0) {
        return;
      }
      let Z = "";
      let G = "";
      if (Q !== -1) {
        Z = A.subarray(0, Q).toString("utf8");
        let Y = Q + 1;
        if (A[Y] === 32) {
          ++Y;
        }
        G = A.subarray(Y).toString("utf8");
      } else {
        Z = A.toString("utf8");
        G = "";
      }
      switch (Z) {
        case "data":
          if (B[Z] === undefined) {
            B[Z] = G;
          } else {
            B[Z] += `
${G}`;
          }
          break;
        case "retry":
          if (d02(G)) {
            B[Z] = G;
          }
          break;
        case "id":
          if (c02(G)) {
            B[Z] = G;
          }
          break;
        case "event":
          if (G.length > 0) {
            B[Z] = G;
          }
          break;
      }
    }
    processEvent(A) {
      if (A.retry && d02(A.retry)) {
        this.state.reconnectionTime = parseInt(A.retry, 10);
      }
      if (A.id && c02(A.id)) {
        this.state.lastEventId = A.id;
      }
      if (A.data !== undefined) {
        this.push({
          type: A.event || "message",
          options: {
            data: A.data,
            lastEventId: this.state.lastEventId,
            origin: this.state.origin
          }
        });
      }
    }
    clearEvent() {
      this.event = {
        data: undefined,
        event: undefined,
        id: undefined,
        retry: undefined
      };
    }
  }
  p02.exports = {
    EventSourceStream: l02
  };
}