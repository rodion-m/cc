function wP5() {
  let A = dlB();
  let B = {
    messages: 0,
    errors: 0
  };
  let Q = I91();
  let Z = M1();
  try {
    if (!Z.existsSync(Q)) {
      return B;
    }
    let Y = Z.readdirSync(Q).filter(I => I.isDirectory()).map(I => $A1(Q, I.name));
    for (let I of Y) {
      try {
        let W = mlB(I, A, ".jsonl", Z);
        B.messages += W.messages;
        B.errors += W.errors;
        let J = $A1(I, "bash-outputs");
        if (Z.existsSync(J)) {
          try {
            let X = Z.readdirSync(J);
            for (let F of X) {
              if (F.isDirectory()) {
                let V = $A1(J, F.name);
                let K = mlB(V, A, ".txt", Z);
                B.messages += K.messages;
                B.errors += K.errors;
              }
            }
            if (Z.isDirEmptySync(J)) {
              Z.rmdirSync(J);
            }
          } catch {
            B.errors++;
          }
        }
        try {
          if (Z.isDirEmptySync(I)) {
            Z.rmdirSync(I);
          }
        } catch {}
      } catch {
        B.errors++;
        continue;
      }
    }
  } catch {
    B.errors++;
  }
  return B;
}