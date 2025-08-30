function bR5(A) {
  let B = new Set();
  A.forEach(Q => {
    let G = WJ.dirname(Q);
    while (G !== "." && G !== WJ.parse(G).root) {
      B.add(G);
      G = WJ.dirname(G);
    }
  });
  return [...B].map(Q => Q + WJ.sep);
}