class wn0 {
    constructor() {
      let {
        Session: A
      } = X1("inspector");
      this._session = new A();
    }
    configureAndConnect(A, B) {
      this._session.connect();
      this._session.on("Debugger.paused", Q => {
        A(Q, () => {
          this._session.post("Debugger.resume");
        });
      });
      this._session.post("Debugger.enable");
      this._session.post("Debugger.setPauseOnExceptions", {
        state: B ? "all" : "uncaught"
      });
    }
    setPauseOnExceptions(A) {
      this._session.post("Debugger.setPauseOnExceptions", {
        state: A ? "all" : "uncaught"
      });
    }
    getLocalVariables(A, B) {
      this._getProperties(A, Q => {
        let {
          add: Z,
          next: G
        } = Ep1(B);
        for (let Y of Q) {
          if (UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.objectId]) && UG([Y, "optionalAccess", I => I.value, "access", I => I.className]) === "Array") {
            let I = Y.value.objectId;
            Z(W => this._unrollArray(I, Y.name, W, G));
          } else if (UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.objectId]) && UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.className]) === "Object") {
            let I = Y.value.objectId;
            Z(W => this._unrollObject(I, Y.name, W, G));
          } else if (UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.value]) != null || UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.description]) != null) {
            Z(I => this._unrollOther(Y, I, G));
          }
        }
        G({});
      });
    }
    _getProperties(A, B) {
      this._session.post("Runtime.getProperties", {
        objectId: A,
        ownProperties: true
      }, (Q, Z) => {
        if (Q) {
          B([]);
        } else {
          B(Z.result);
        }
      });
    }
    _unrollArray(A, B, Q, Z) {
      this._getProperties(A, G => {
        Q[B] = G.filter(Y => Y.name !== "length" && !isNaN(parseInt(Y.name, 10))).sort((Y, I) => parseInt(Y.name, 10) - parseInt(I.name, 10)).map(Y => UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.value]));
        Z(Q);
      });
    }
    _unrollObject(A, B, Q, Z) {
      this._getProperties(A, G => {
        Q[B] = G.map(Y => [Y.name, UG([Y, "optionalAccess", I => I.value, "optionalAccess", I => I.value])]).reduce((Y, [I, W]) => {
          Y[I] = W;
          return Y;
        }, {});
        Z(Q);
      });
    }
    _unrollOther(A, B, Q) {
      if (UG([A, "optionalAccess", Z => Z.value, "optionalAccess", Z => Z.value]) != null) {
        B[A.name] = A.value.value;
      } else if (UG([A, "optionalAccess", Z => Z.value, "optionalAccess", Z => Z.description]) != null && UG([A, "optionalAccess", Z => Z.value, "optionalAccess", Z => Z.type]) !== "function") {
        B[A.name] = `<${A.value.description}>`;
      }
      Q(B);
    }
  }