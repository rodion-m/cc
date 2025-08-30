write(A, B, Q, Z, G, Y) {
    let I = [A + "=" + encodeURIComponent(B)];
    if (P0.isNumber(Q)) {
      I.push("expires=" + new Date(Q).toGMTString());
    }
    if (P0.isString(Z)) {
      I.push("path=" + Z);
    }
    if (P0.isString(G)) {
      I.push("domain=" + G);
    }
    if (Y === true) {
      I.push("secure");
    }
    document.cookie = I.join("; ");
  }