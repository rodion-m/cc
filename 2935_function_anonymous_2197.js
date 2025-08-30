(vb7, abB) => {
  abB.exports = AR0;
  var Iw5 = CX();
  var nbB = PI1();
  function AR0(A, B) {
    nbB.call(this);
    this.nodeType = Iw5.COMMENT_NODE;
    this.ownerDocument = A;
    this._data = B;
  }
  var jI1 = {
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
  AR0.prototype = Object.create(nbB.prototype, {
    nodeName: {
      value: "#comment"
    },
    nodeValue: jI1,
    textContent: jI1,
    innerText: jI1,
    data: {
      get: jI1.get,
      set: function (A) {
        jI1.set.call(this, A === null ? "" : String(A));
      }
    },
    clone: {
      value: function A() {
        return new AR0(this.ownerDocument, this._data);
      }
    }
  });
}