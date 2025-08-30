A => {
    let B = [];
    let Q = new Set(["-newer", "-anewer", "-cnewer", "-mnewer", "-samefile", "-path", "-wholename", "-ilname", "-lname", "-ipath", "-iwholename"]);
    let Z = /^-newer[acmBt][acmtB]$/;
    let G = false;
    for (let Y = 0; Y < A.length; Y++) {
      let I = A[Y];
      if (!I) {
        continue;
      }
      if (I.startsWith("-")) {
        if (["-H", "-L", "-P"].includes(I)) {
          continue;
        }
        G = true;
        if (Q.has(I) || Z.test(I)) {
          let W = A[Y + 1];
          if (W) {
            B.push(W);
            Y++;
          }
        }
        continue;
      }
      if (!G) {
        B.push(I);
      }
    }
    if (B.length > 0) {
      return B;
    } else {
      return ["."];
    }
  }