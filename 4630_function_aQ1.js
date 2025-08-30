async function aQ1(A, B = BA()) {
  try {
    if (!(await mXA(B))) {
      return;
    }
    let Q = `**/${A}`;
    if (await AY9(A, B)) {
      return;
    }
    let Z = BY9();
    let G = M1();
    let Y = pXA(iXA(), ".config", "git");
    if (!G.existsSync(Y)) {
      G.mkdirSync(Y);
    }
    if (G.existsSync(Z)) {
      G.appendFileSync(Z, `
${Q}
`);
    } else {
      G.appendFileSync(Z, `${Q}
`);
    }
  } catch (Q) {
    w1(Q instanceof Error ? Q : new Error(String(Q)));
  }
}