function D0B(A) {
  return A.map(B => {
    let Q = [];
    let Z = [];
    let G = [];
    for (let Y of B.lines) {
      if (Y.startsWith(" ")) {
        Q.push(Y.slice(1));
        Z.push(Y.slice(1));
        G.push(Y.slice(1));
      } else if (Y.startsWith("-")) {
        Z.push(Y.slice(1));
      } else if (Y.startsWith("+")) {
        G.push(Y.slice(1));
      }
    }
    return {
      old_string: Z.join(`
`),
      new_string: G.join(`
`),
      replace_all: false
    };
  });
}