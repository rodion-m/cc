(mb7, JfB) => {
  JfB.exports = WfB;
  var zw5 = CX();
  var UX = kI1();
  var ZfB = JR0();
  var IfB = vG();
  var XR0 = {
    first: "firstChild",
    last: "lastChild",
    next: "firstChild",
    previous: "lastChild"
  };
  var FR0 = {
    first: "nextSibling",
    last: "previousSibling",
    next: "nextSibling",
    previous: "previousSibling"
  };
  function GfB(A, B) {
    var Q;
    var Z;
    var G;
    var Y;
    var I;
    Z = A._currentNode[XR0[B]];
    while (Z !== null) {
      Y = A._internalFilter(Z);
      if (Y === UX.FILTER_ACCEPT) {
        A._currentNode = Z;
        return Z;
      }
      if (Y === UX.FILTER_SKIP) {
        Q = Z[XR0[B]];
        if (Q !== null) {
          Z = Q;
          continue;
        }
      }
      while (Z !== null) {
        I = Z[FR0[B]];
        if (I !== null) {
          Z = I;
          break;
        }
        G = Z.parentNode;
        if (G === null || G === A.root || G === A._currentNode) {
          return null;
        } else {
          Z = G;
        }
      }
    }
    return null;
  }
  function YfB(A, B) {
    var Q;
    var Z;
    var G;
    Q = A._currentNode;
    if (Q === A.root) {
      return null;
    }
    while (true) {
      G = Q[FR0[B]];
      while (G !== null) {
        Q = G;
        Z = A._internalFilter(Q);
        if (Z === UX.FILTER_ACCEPT) {
          A._currentNode = Q;
          return Q;
        }
        G = Q[XR0[B]];
        if (Z === UX.FILTER_REJECT || G === null) {
          G = Q[FR0[B]];
        }
      }
      Q = Q.parentNode;
      if (Q === null || Q === A.root) {
        return null;
      }
      if (A._internalFilter(Q) === UX.FILTER_ACCEPT) {
        return null;
      }
    }
  }
  function WfB(A, B, Q) {
    if (!A || !A.nodeType) {
      IfB.NotSupportedError();
    }
    this._root = A;
    this._whatToShow = Number(B) || 0;
    this._filter = Q || null;
    this._active = false;
    this._currentNode = A;
  }
  Object.defineProperties(WfB.prototype, {
    root: {
      get: function () {
        return this._root;
      }
    },
    whatToShow: {
      get: function () {
        return this._whatToShow;
      }
    },
    filter: {
      get: function () {
        return this._filter;
      }
    },
    currentNode: {
      get: function A() {
        return this._currentNode;
      },
      set: function A(B) {
        if (!(B instanceof zw5)) {
          throw new TypeError("Not a Node");
        }
        this._currentNode = B;
      }
    },
    _internalFilter: {
      value: function A(B) {
        var Q;
        var Z;
        if (this._active) {
          IfB.InvalidStateError();
        }
        if (!(1 << B.nodeType - 1 & this._whatToShow)) {
          return UX.FILTER_SKIP;
        }
        Z = this._filter;
        if (Z === null) {
          Q = UX.FILTER_ACCEPT;
        } else {
          this._active = true;
          try {
            if (typeof Z === "function") {
              Q = Z(B);
            } else {
              Q = Z.acceptNode(B);
            }
          } finally {
            this._active = false;
          }
        }
        return +Q;
      }
    },
    parentNode: {
      value: function A() {
        var B = this._currentNode;
        while (B !== this.root) {
          B = B.parentNode;
          if (B === null) {
            return null;
          }
          if (this._internalFilter(B) === UX.FILTER_ACCEPT) {
            this._currentNode = B;
            return B;
          }
        }
        return null;
      }
    },
    firstChild: {
      value: function A() {
        return GfB(this, "first");
      }
    },
    lastChild: {
      value: function A() {
        return GfB(this, "last");
      }
    },
    previousSibling: {
      value: function A() {
        return YfB(this, "previous");
      }
    },
    nextSibling: {
      value: function A() {
        return YfB(this, "next");
      }
    },
    previousNode: {
      value: function A() {
        var B;
        var Q;
        var Z;
        var G;
        B = this._currentNode;
        while (B !== this._root) {
          for (Z = B.previousSibling; Z; Z = B.previousSibling) {
            B = Z;
            Q = this._internalFilter(B);
            if (Q === UX.FILTER_REJECT) {
              continue;
            }
            for (G = B.lastChild; G; G = B.lastChild) {
              B = G;
              Q = this._internalFilter(B);
              if (Q === UX.FILTER_REJECT) {
                break;
              }
            }
            if (Q === UX.FILTER_ACCEPT) {
              this._currentNode = B;
              return B;
            }
          }
          if (B === this.root || B.parentNode === null) {
            return null;
          }
          B = B.parentNode;
          if (this._internalFilter(B) === UX.FILTER_ACCEPT) {
            this._currentNode = B;
            return B;
          }
        }
        return null;
      }
    },
    nextNode: {
      value: function A() {
        var B;
        var Q;
        var Z;
        var G;
        B = this._currentNode;
        Q = UX.FILTER_ACCEPT;
        A: while (true) {
          for (Z = B.firstChild; Z; Z = B.firstChild) {
            B = Z;
            Q = this._internalFilter(B);
            if (Q === UX.FILTER_ACCEPT) {
              this._currentNode = B;
              return B;
            } else if (Q === UX.FILTER_REJECT) {
              break;
            }
          }
          for (G = ZfB.nextSkippingChildren(B, this.root); G; G = ZfB.nextSkippingChildren(B, this.root)) {
            B = G;
            Q = this._internalFilter(B);
            if (Q === UX.FILTER_ACCEPT) {
              this._currentNode = B;
              return B;
            } else if (Q === UX.FILTER_SKIP) {
              continue A;
            }
          }
          return null;
        }
      }
    },
    toString: {
      value: function A() {
        return "[object TreeWalker]";
      }
    }
  });
}