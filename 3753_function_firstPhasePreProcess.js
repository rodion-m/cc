firstPhasePreProcess(A) {
    let B = false;
    do {
      B = false;
      for (let Q of A) {
        let Z = -1;
        while ((Z = Q.indexOf("**", Z + 1)) !== -1) {
          let Y = Z;
          while (Q[Y + 1] === "**") {
            Y++;
          }
          if (Y > Z) {
            Q.splice(Z + 1, Y - Z);
          }
          let I = Q[Z + 1];
          let W = Q[Z + 2];
          let J = Q[Z + 3];
          if (I !== "..") {
            continue;
          }
          if (!W || W === "." || W === ".." || !J || J === "." || J === "..") {
            continue;
          }
          B = true;
          Q.splice(Z, 1);
          let X = Q.slice(0);
          X[Z] = "**";
          A.push(X);
          Z--;
        }
        if (!this.preserveMultipleSlashes) {
          for (let Y = 1; Y < Q.length - 1; Y++) {
            let I = Q[Y];
            if (Y === 1 && I === "" && Q[0] === "") {
              continue;
            }
            if (I === "." || I === "") {
              B = true;
              Q.splice(Y, 1);
              Y--;
            }
          }
          if (Q[0] === "." && Q.length === 2 && (Q[1] === "." || Q[1] === "")) {
            B = true;
            Q.pop();
          }
        }
        let G = 0;
        while ((G = Q.indexOf("..", G + 1)) !== -1) {
          let Y = Q[G - 1];
          if (Y && Y !== "." && Y !== ".." && Y !== "**") {
            B = true;
            let W = G === 1 && Q[G + 1] === "**" ? ["."] : [];
            Q.splice(G - 1, 2, ...W);
            if (Q.length === 0) {
              Q.push("");
            }
            G -= 2;
          }
        }
      }
    } while (B);
    return A;
  }