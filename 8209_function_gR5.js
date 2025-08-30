function gR5(A, B) {
  if (!B) {
    let I = new Set();
    for (let W of A) {
      let J = W.split(WJ.sep)[0];
      if (J) {
        I.add(J);
        if (I.size >= qg1) {
          break;
        }
      }
    }
    return [...I].sort().map(mT0);
  }
  let Q = A.map(I => {
    return {
      path: I,
      filename: WJ.basename(I),
      testPenalty: I.includes("test") ? 1 : 0
    };
  });
  let Z = B.lastIndexOf(WJ.sep);
  if (Z > 2) {
    Q = Q.filter(I => {
      return I.path.substring(0, Z).startsWith(B.substring(0, Z));
    });
  }
  let Y = new yE(Q, {
    includeScore: true,
    threshold: 0.5,
    keys: [{
      name: "path",
      weight: 1
    }, {
      name: "filename",
      weight: 2
    }]
  }).search(B, {
    limit: qg1
  });
  Y = Y.sort((I, W) => {
    if (I.score === undefined || W.score === undefined) {
      return 0;
    }
    if (Math.abs(I.score - W.score) > 0.05) {
      return I.score - W.score;
    }
    return I.item.testPenalty - W.item.testPenalty;
  });
  return Y.map(I => I.item.path).slice(0, qg1).map(mT0);
}