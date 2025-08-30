table(A) {
    let B = "";
    let Q = "";
    for (let G = 0; G < A.header.length; G++) {
      Q += this.tablecell(A.header[G]);
    }
    B += this.tablerow({
      text: Q
    });
    let Z = "";
    for (let G = 0; G < A.rows.length; G++) {
      let Y = A.rows[G];
      Q = "";
      for (let I = 0; I < Y.length; I++) {
        Q += this.tablecell(Y[I]);
      }
      Z += this.tablerow({
        text: Q
      });
    }
    if (Z) {
      Z = `<tbody>${Z}</tbody>`;
    }
    return `<table>
<thead>
${B}</thead>
${Z}</table>
`;
  }