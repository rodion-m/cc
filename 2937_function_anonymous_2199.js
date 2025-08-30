(fb7, ebB) => {
  ebB.exports = GR0;
  var Fw5 = CX();
  var tbB = PI1();
  function GR0(A, B, Q) {
    tbB.call(this);
    this.nodeType = Fw5.PROCESSING_INSTRUCTION_NODE;
    this.ownerDocument = A;
    this.target = B;
    this._data = Q;
  }
  var yI1 = {
    get: function () {
      return this._data;
    },
    set: function (A) {
      if (A === null || A === undefined) {
        A = "";
      } else {
        A = String(A);
      }
      this._data = A;
      if (this.rooted) {
        this.ownerDocument.mutateValue(this);
      }
    }
  };
  GR0.prototype = Object.create(tbB.prototype, {
    nodeName: {
      get: function () {
        return this.target;
      }
    },
    nodeValue: yI1,
    textContent: yI1,
    innerText: yI1,
    data: {
      get: yI1.get,
      set: function (A) {
        yI1.set.call(this, A === null ? "" : String(A));
      }
    },
    clone: {
      value: function A() {
        return new GR0(this.ownerDocument, this.target, this._data);
      }
    },
    isEqual: {
      value: function A(B) {
        return this.target === B.target && this._data === B._data;
      }
    }
  });
}