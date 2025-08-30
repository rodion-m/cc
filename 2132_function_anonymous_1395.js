(d_8, ZT2) => {
  var m_8 = XR1();
  var {
    Duplex: pe4
  } = X1("stream");
  function BT2(A) {
    A.emit("close");
  }
  function ie4() {
    if (!this.destroyed && this._writableState.finished) {
      this.destroy();
    }
  }
  function QT2(A) {
    this.removeListener("error", QT2);
    this.destroy();
    if (this.listenerCount("error") === 0) {
      this.emit("error", A);
    }
  }
  function ne4(A, B) {
    let Q = true;
    let Z = new pe4({
      ...B,
      autoDestroy: false,
      emitClose: false,
      objectMode: false,
      writableObjectMode: false
    });
    A.on("message", function G(Y, I) {
      let W = !I && Z._readableState.objectMode ? Y.toString() : Y;
      if (!Z.push(W)) {
        A.pause();
      }
    });
    A.once("error", function G(Y) {
      if (Z.destroyed) {
        return;
      }
      Q = false;
      Z.destroy(Y);
    });
    A.once("close", function G() {
      if (Z.destroyed) {
        return;
      }
      Z.push(null);
    });
    Z._destroy = function (G, Y) {
      if (A.readyState === A.CLOSED) {
        Y(G);
        process.nextTick(BT2, Z);
        return;
      }
      let I = false;
      A.once("error", function W(J) {
        I = true;
        Y(J);
      });
      A.once("close", function W() {
        if (!I) {
          Y(G);
        }
        process.nextTick(BT2, Z);
      });
      if (Q) {
        A.terminate();
      }
    };
    Z._final = function (G) {
      if (A.readyState === A.CONNECTING) {
        A.once("open", function Y() {
          Z._final(G);
        });
        return;
      }
      if (A._socket === null) {
        return;
      }
      if (A._socket._writableState.finished) {
        G();
        if (Z._readableState.endEmitted) {
          Z.destroy();
        }
      } else {
        A._socket.once("finish", function Y() {
          G();
        });
        A.close();
      }
    };
    Z._read = function () {
      if (A.isPaused) {
        A.resume();
      }
    };
    Z._write = function (G, Y, I) {
      if (A.readyState === A.CONNECTING) {
        A.once("open", function W() {
          Z._write(G, Y, I);
        });
        return;
      }
      A.send(G, I);
    };
    Z.on("end", ie4);
    Z.on("error", QT2);
    return Z;
  }
  ZT2.exports = ne4;
}