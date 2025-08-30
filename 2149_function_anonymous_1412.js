(wf8, bP2) => {
  var vP2 = X1("fs");
  var g06 = A => vP2.readFileSync(A, "utf-8");
  var u06 = A => new Promise((B, Q) => {
    vP2.readFile(A, "utf-8", (Z, G) => {
      if (Z) {
        Q(Z);
      } else {
        B(G);
      }
    });
  });
  bP2.exports = {
    LDD_PATH: "/usr/bin/ldd",
    readFileSync: g06,
    readFile: u06
  };
}