(Zf7, tfB) => {
  tfB.exports = $h1;
  var aw5 = CX();
  var ofB = oO0();
  var sw5 = Jh1();
  function $h1(A, B, Q, Z) {
    ofB.call(this);
    this.nodeType = aw5.DOCUMENT_TYPE_NODE;
    this.ownerDocument = A || null;
    this.name = B;
    this.publicId = Q || "";
    this.systemId = Z || "";
  }
  $h1.prototype = Object.create(ofB.prototype, {
    nodeName: {
      get: function () {
        return this.name;
      }
    },
    nodeValue: {
      get: function () {
        return null;
      },
      set: function () {}
    },
    clone: {
      value: function A() {
        return new $h1(this.ownerDocument, this.name, this.publicId, this.systemId);
      }
    },
    isEqual: {
      value: function A(B) {
        return this.name === B.name && this.publicId === B.publicId && this.systemId === B.systemId;
      }
    }
  });
  Object.defineProperties($h1.prototype, sw5);
}