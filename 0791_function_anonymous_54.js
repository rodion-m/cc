nBQ => {
  var dBQ = X1("url").parse;
  var cBQ = {
    ftp: 21,
    gopher: 70,
    http: 80,
    https: 443,
    ws: 80,
    wss: 443
  };
  var lBQ = String.prototype.endsWith || function (A) {
    return A.length <= this.length && this.indexOf(A, this.length - A.length) !== -1;
  };
  function pBQ(A) {
    var B = typeof A === "string" ? dBQ(A) : A || {};
    var Q = B.protocol;
    var Z = B.host;
    var G = B.port;
    if (typeof Z !== "string" || !Z || typeof Q !== "string") {
      return "";
    }
    Q = Q.split(":", 1)[0];
    Z = Z.replace(/:\d*$/, "");
    G = parseInt(G) || cBQ[Q] || 0;
    if (!iBQ(Z, G)) {
      return "";
    }
    var Y = Ql("npm_config_" + Q + "_proxy") || Ql(Q + "_proxy") || Ql("npm_config_proxy") || Ql("all_proxy");
    if (Y && Y.indexOf("://") === -1) {
      Y = Q + "://" + Y;
    }
    return Y;
  }
  function iBQ(A, B) {
    var Q = (Ql("npm_config_no_proxy") || Ql("no_proxy")).toLowerCase();
    if (!Q) {
      return true;
    }
    if (Q === "*") {
      return false;
    }
    return Q.split(/[,\s]/).every(function (Z) {
      if (!Z) {
        return true;
      }
      var G = Z.match(/^(.+):(\d+)$/);
      var Y = G ? G[1] : Z;
      var I = G ? parseInt(G[2]) : 0;
      if (I && I !== B) {
        return true;
      }
      if (!/^[.*]/.test(Y)) {
        return A !== Y;
      }
      if (Y.charAt(0) === "*") {
        Y = Y.slice(1);
      }
      return !lBQ.call(A, Y);
    });
  }
  function Ql(A) {
    return process.env[A.toLowerCase()] || process.env[A.toUpperCase()] || "";
  }
  nBQ.getProxyForUrl = pBQ;
}