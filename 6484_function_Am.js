function Am(A, B) {
  let Q = 0;
  let Z = 0;
  if (A.length === 0 && B) {
    Q = B.split(/\r?\n/).length;
  } else {
    Q = A.reduce((G, Y) => G + Y.lines.filter(I => I.startsWith("+")).length, 0);
    Z = A.reduce((G, Y) => G + Y.lines.filter(I => I.startsWith("-")).length, 0);
  }
  Ui1(Q, Z);
  wi1()?.add(Q, {
    type: "added"
  });
  wi1()?.add(Z, {
    type: "removed"
  });
  J1("tengu_file_changed", {
    lines_added: Q,
    lines_removed: Z
  });
}