function IT1() {
  let A = [];
  for (let B of cB6()) {
    if (!bW0(B)) {
      A.push({
        display: B,
        pastedContents: {}
      });
      continue;
    }
    if (B.pastedText) {
      let Z = YT1(B.pastedText);
      let G = /\[Pasted text \+([0-9]+) lines\]/g;
      let Y;
      let I = false;
      while ((Y = G.exec(B.display)) !== null) {
        if (Number(Y[1]) === Z) {
          let J = B.display.replace(Y[0], fW0(1, Z));
          A.push({
            display: J,
            pastedContents: {
              [1]: {
                id: 1,
                type: "text",
                content: B.pastedText
              }
            }
          });
          I = true;
          break;
        }
      }
      if (!I) {
        A.push({
          display: B.display,
          pastedContents: {}
        });
      }
      continue;
    }
    let Q = {};
    if (B.pastedContents) {
      Q = Object.fromEntries(Object.entries(B.pastedContents).map(([Z, G]) => [Number(Z), G]).filter(([Z]) => Z !== undefined && Number(Z) > 0));
    }
    A.push({
      display: B.display,
      pastedContents: Q
    });
  }
  return A;
}