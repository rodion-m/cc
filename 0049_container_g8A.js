class g8A {
    constructor(A) {
      this._ignoreCase = A;
      this._rules = [];
    }
    _add(A) {
      if (A && A[b8A]) {
        this._rules = this._rules.concat(A._rules._rules);
        this._added = true;
        return;
      }
      if (rH1(A)) {
        A = {
          pattern: A
        };
      }
      if (L99(A.pattern)) {
        let B = O99(A, this._ignoreCase);
        this._added = true;
        this._rules.push(B);
      }
    }
    add(A) {
      this._added = false;
      x8A(rH1(A) ? M99(A) : A).forEach(this._add, this);
      return this._added;
    }
    test(A, B, Q) {
      let Z = false;
      let G = false;
      let Y;
      this._rules.forEach(W => {
        let {
          negative: J
        } = W;
        if (G === J && Z !== G || J && !Z && !G && !B) {
          return;
        }
        if (!W[Q].test(A)) {
          return;
        }
        Z = !J;
        G = J;
        Y = J ? J99 : W;
      });
      let I = {
        ignored: Z,
        unignored: G
      };
      if (Y) {
        I.rule = Y;
      }
      return I;
    }
  }