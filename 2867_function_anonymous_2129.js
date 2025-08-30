lD5 => {
  function dD5(A, B, Q = Array.prototype) {
    if (A && typeof Q.find === "function") {
      return Q.find.call(A, B);
    }
    for (var Z = 0; Z < A.length; Z++) {
      if (Object.prototype.hasOwnProperty.call(A, Z)) {
        var G = A[Z];
        if (B.call(undefined, G, Z, A)) {
          return G;
        }
      }
    }
  }
  function SM0(A, B = Object) {
    if (B && typeof B.freeze === "function") {
      return B.freeze(A);
    } else {
      return A;
    }
  }
  function cD5(A, B) {
    if (A === null || typeof A !== "object") {
      throw new TypeError("target is not an object");
    }
    for (var Q in B) {
      if (Object.prototype.hasOwnProperty.call(B, Q)) {
        A[Q] = B[Q];
      }
    }
    return A;
  }
  var IkB = SM0({
    HTML: "text/html",
    isHTML: function (A) {
      return A === IkB.HTML;
    },
    XML_APPLICATION: "application/xml",
    XML_TEXT: "text/xml",
    XML_XHTML_APPLICATION: "application/xhtml+xml",
    XML_SVG_IMAGE: "image/svg+xml"
  });
  var WkB = SM0({
    HTML: "http://www.w3.org/1999/xhtml",
    isHTML: function (A) {
      return A === WkB.HTML;
    },
    SVG: "http://www.w3.org/2000/svg",
    XML: "http://www.w3.org/XML/1998/namespace",
    XMLNS: "http://www.w3.org/2000/xmlns/"
  });
  lD5.assign = cD5;
  lD5.find = dD5;
  lD5.freeze = SM0;
  lD5.MIME_TYPE = IkB;
  lD5.NAMESPACE = WkB;
}