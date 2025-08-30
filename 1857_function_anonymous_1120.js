(Uw8, j02) => {
  var {
    WebsocketFrameSend: pW4
  } = Qq1();
  var {
    opcodes: R02,
    sendHints: $s
  } = zg();
  var iW4 = w90();
  var T02 = Buffer[Symbol.species];
  class S02 {
    #A = new iW4();
    #B = false;
    #Q;
    constructor(A) {
      this.#Q = A;
    }
    add(A, B, Q) {
      if (Q !== $s.blob) {
        let G = P02(A, Q);
        if (!this.#B) {
          this.#Q.write(G, B);
        } else {
          let Y = {
            promise: null,
            callback: B,
            frame: G
          };
          this.#A.push(Y);
        }
        return;
      }
      let Z = {
        promise: A.arrayBuffer().then(G => {
          Z.promise = null;
          Z.frame = P02(G, Q);
        }),
        callback: B,
        frame: null
      };
      this.#A.push(Z);
      if (!this.#B) {
        this.#Z();
      }
    }
    async #Z() {
      this.#B = true;
      let A = this.#A;
      while (!A.isEmpty()) {
        let B = A.shift();
        if (B.promise !== null) {
          await B.promise;
        }
        this.#Q.write(B.frame, B.callback);
        B.callback = B.frame = null;
      }
      this.#B = false;
    }
  }
  function P02(A, B) {
    return new pW4(nW4(A, B)).createFrame(B === $s.string ? R02.TEXT : R02.BINARY);
  }
  function nW4(A, B) {
    switch (B) {
      case $s.string:
        return Buffer.from(A);
      case $s.arrayBuffer:
      case $s.blob:
        return new T02(A);
      case $s.typedArray:
        return new T02(A.buffer, A.byteOffset, A.byteLength);
    }
  }
  j02.exports = {
    SendQueue: S02
  };
}