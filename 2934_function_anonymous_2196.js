(xb7, ibB) => {
  ibB.exports = tO0;
  var cbB = vG();
  var lbB = CX();
  var pbB = PI1();
  function tO0(A, B) {
    pbB.call(this);
    this.nodeType = lbB.TEXT_NODE;
    this.ownerDocument = A;
    this._data = B;
    this._index = undefined;
  }
  var SI1 = {
    get: function () {
      return this._data;
    },
    set: function (A) {
      if (A === null || A === undefined) {
        A = "";
      } else {
        A = String(A);
      }
      if (A === this._data) {
        return;
      }
      this._data = A;
      if (this.rooted) {
        this.ownerDocument.mutateValue(this);
      }
      if (this.parentNode && this.parentNode._textchangehook) {
        this.parentNode._textchangehook(this);
      }
    }
  };
  tO0.prototype = Object.create(pbB.prototype, {
    nodeName: {
      value: "#text"
    },
    nodeValue: SI1,
    textContent: SI1,
    innerText: SI1,
    data: {
      get: SI1.get,
      set: function (A) {
        SI1.set.call(this, A === null ? "" : String(A));
      }
    },
    splitText: {
      value: function A(B) {
        if (B > this._data.length || B < 0) {
          cbB.IndexSizeError();
        }
        var Q = this._data.substring(B);
        var Z = this.ownerDocument.createTextNode(Q);
        this.data = this.data.substring(0, B);
        var G = this.parentNode;
        if (G !== null) {
          G.insertBefore(Z, this.nextSibling);
        }
        return Z;
      }
    },
    wholeText: {
      get: function A() {
        var B = this.textContent;
        for (var Q = this.nextSibling; Q; Q = Q.nextSibling) {
          if (Q.nodeType !== lbB.TEXT_NODE) {
            break;
          }
          B += Q.textContent;
        }
        return B;
      }
    },
    replaceWholeText: {
      value: cbB.nyi
    },
    clone: {
      value: function A() {
        return new tO0(this.ownerDocument, this._data);
      }
    }
  });
}