(HV7, uwB) => {
  uwB.exports = rG1;
  var E85 = B$0();
  var $85 = Z$0();
  var Uw0 = $85("fs");
  function rG1(A, B, Q) {
    if (typeof B === "function") {
      Q = B;
      B = {};
    } else if (!B) {
      B = {};
    }
    if (!Q) {
      return E85(rG1, this, A, B);
    }
    if (!B.xhr && Uw0 && Uw0.readFile) {
      return Uw0.readFile(A, function Z(G, Y) {
        if (G && typeof XMLHttpRequest !== "undefined") {
          return rG1.xhr(A, B, Q);
        } else if (G) {
          return Q(G);
        } else {
          return Q(null, B.binary ? Y : Y.toString("utf8"));
        }
      });
    }
    return rG1.xhr(A, B, Q);
  }
  rG1.xhr = function A(B, Q, Z) {
    var G = new XMLHttpRequest();
    G.onreadystatechange = function Y() {
      if (G.readyState !== 4) {
        return;
      }
      if (G.status !== 0 && G.status !== 200) {
        return Z(Error("status " + G.status));
      }
      if (Q.binary) {
        var I = G.response;
        if (!I) {
          I = [];
          for (var W = 0; W < G.responseText.length; ++W) {
            I.push(G.responseText.charCodeAt(W) & 255);
          }
        }
        return Z(null, typeof Uint8Array !== "undefined" ? new Uint8Array(I) : I);
      }
      return Z(null, G.responseText);
    };
    if (Q.binary) {
      if ("overrideMimeType" in G) {
        G.overrideMimeType("text/plain; charset=x-user-defined");
      }
      G.responseType = "arraybuffer";
    }
    G.open("GET", B);
    G.send();
  };
}