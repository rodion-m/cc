(Yf7, OhB) => {
  OhB.exports = MhB;
  var NhB = Eh1();
  var LhB = wh1();
  var Uq5 = Th1();
  var Ph1 = vG();
  var Eq5 = Zh1();
  function MhB(A) {
    this.contextObject = A;
  }
  var $q5 = {
    xml: {
      "": true,
      "1.0": true,
      "2.0": true
    },
    core: {
      "": true,
      "2.0": true
    },
    html: {
      "": true,
      "1.0": true,
      "2.0": true
    },
    xhtml: {
      "": true,
      "1.0": true,
      "2.0": true
    }
  };
  MhB.prototype = {
    hasFeature: function A(B, Q) {
      var Z = $q5[(B || "").toLowerCase()];
      return Z && Z[Q || ""] || false;
    },
    createDocumentType: function A(B, Q, Z) {
      if (!Eq5.isValidQName(B)) {
        Ph1.InvalidCharacterError();
      }
      return new LhB(this.contextObject, B, Q, Z);
    },
    createDocument: function A(B, Q, Z) {
      var G = new NhB(false, null);
      var Y;
      if (Q) {
        Y = G.createElementNS(B, Q);
      } else {
        Y = null;
      }
      if (Z) {
        G.appendChild(Z);
      }
      if (Y) {
        G.appendChild(Y);
      }
      if (B === Ph1.NAMESPACE.HTML) {
        G._contentType = "application/xhtml+xml";
      } else if (B === Ph1.NAMESPACE.SVG) {
        G._contentType = "image/svg+xml";
      } else {
        G._contentType = "application/xml";
      }
      return G;
    },
    createHTMLDocument: function A(B) {
      var Q = new NhB(true, null);
      Q.appendChild(new LhB(Q, "html"));
      var Z = Q.createElement("html");
      Q.appendChild(Z);
      var G = Q.createElement("head");
      Z.appendChild(G);
      if (B !== undefined) {
        var Y = Q.createElement("title");
        G.appendChild(Y);
        Y.appendChild(Q.createTextNode(B));
      }
      Z.appendChild(Q.createElement("body"));
      Q.modclock = 1;
      return Q;
    },
    mozSetOutputMutationHandler: function (A, B) {
      A.mutationHandler = B;
    },
    mozGetInputMutationHandler: function (A) {
      Ph1.nyi();
    },
    mozHTMLParser: Uq5
  };
}