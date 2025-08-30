pAQ => {
  /*!
  * mime-types
  * Copyright(c) 2014 Jonathan Ong
  * Copyright(c) 2015 Douglas Christopher Wilson
  * MIT Licensed
  */
  var XX1 = Fk0();
  var gAQ = X1("path").extname;
  var Vk0 = /^\s*([^;\s]*)(?:;|\s|$)/;
  var uAQ = /^text\//i;
  pAQ.charset = Kk0;
  pAQ.charsets = {
    lookup: Kk0
  };
  pAQ.contentType = mAQ;
  pAQ.extension = dAQ;
  pAQ.extensions = Object.create(null);
  pAQ.lookup = cAQ;
  pAQ.types = Object.create(null);
  lAQ(pAQ.extensions, pAQ.types);
  function Kk0(A) {
    if (!A || typeof A !== "string") {
      return false;
    }
    var B = Vk0.exec(A);
    var Q = B && XX1[B[1].toLowerCase()];
    if (Q && Q.charset) {
      return Q.charset;
    }
    if (B && uAQ.test(B[1])) {
      return "UTF-8";
    }
    return false;
  }
  function mAQ(A) {
    if (!A || typeof A !== "string") {
      return false;
    }
    var B = A.indexOf("/") === -1 ? pAQ.lookup(A) : A;
    if (!B) {
      return false;
    }
    if (B.indexOf("charset") === -1) {
      var Q = pAQ.charset(B);
      if (Q) {
        B += "; charset=" + Q.toLowerCase();
      }
    }
    return B;
  }
  function dAQ(A) {
    if (!A || typeof A !== "string") {
      return false;
    }
    var B = Vk0.exec(A);
    var Q = B && pAQ.extensions[B[1].toLowerCase()];
    if (!Q || !Q.length) {
      return false;
    }
    return Q[0];
  }
  function cAQ(A) {
    if (!A || typeof A !== "string") {
      return false;
    }
    var B = gAQ("x." + A).toLowerCase().substr(1);
    if (!B) {
      return false;
    }
    return pAQ.types[B] || false;
  }
  function lAQ(A, B) {
    var Q = ["nginx", "apache", undefined, "iana"];
    Object.keys(XX1).forEach(function Z(G) {
      var Y = XX1[G];
      var I = Y.extensions;
      if (!I || !I.length) {
        return;
      }
      A[G] = I;
      for (var W = 0; W < I.length; W++) {
        var J = I[W];
        if (B[J]) {
          var X = Q.indexOf(XX1[B[J]].source);
          var F = Q.indexOf(Y.source);
          if (B[J] !== "application/octet-stream" && (X > F || X === F && B[J].substr(0, 12) === "application/")) {
            continue;
          }
        }
        B[J] = G;
      }
    });
  }
}