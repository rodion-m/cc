Dk2 => {
  Object.defineProperty(Dk2, "__esModule", {
    value: true
  });
  Dk2.toUtf8 = Dk2.fromUtf8 = undefined;
  var J96 = A => {
    let B = [];
    for (let Q = 0, Z = A.length; Q < Z; Q++) {
      let G = A.charCodeAt(Q);
      if (G < 128) {
        B.push(G);
      } else if (G < 2048) {
        B.push(G >> 6 | 192, G & 63 | 128);
      } else if (Q + 1 < A.length && (G & 64512) === 55296 && (A.charCodeAt(Q + 1) & 64512) === 56320) {
        let Y = 65536 + ((G & 1023) << 10) + (A.charCodeAt(++Q) & 1023);
        B.push(Y >> 18 | 240, Y >> 12 & 63 | 128, Y >> 6 & 63 | 128, Y & 63 | 128);
      } else {
        B.push(G >> 12 | 224, G >> 6 & 63 | 128, G & 63 | 128);
      }
    }
    return Uint8Array.from(B);
  };
  Dk2.fromUtf8 = J96;
  var X96 = A => {
    let B = "";
    for (let Q = 0, Z = A.length; Q < Z; Q++) {
      let G = A[Q];
      if (G < 128) {
        B += String.fromCharCode(G);
      } else if (G >= 192 && G < 224) {
        let Y = A[++Q];
        B += String.fromCharCode((G & 31) << 6 | Y & 63);
      } else if (G >= 240 && G < 365) {
        let I = "%" + [G, A[++Q], A[++Q], A[++Q]].map(W => W.toString(16)).join("%");
        B += decodeURIComponent(I);
      } else {
        B += String.fromCharCode((G & 15) << 12 | (A[++Q] & 63) << 6 | A[++Q] & 63);
      }
    }
    return B;
  };
  Dk2.toUtf8 = X96;
}