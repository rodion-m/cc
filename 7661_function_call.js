async *call({
    pattern: A,
    path: B,
    glob: Q,
    type: Z,
    output_mode: G = "files_with_matches",
    "-B": Y,
    "-A": I,
    "-C": W,
    "-n": J = false,
    "-i": X = false,
    head_limit: F,
    multiline: V = false
  }, {
    abortController: K,
    getToolPermissionContext: H
  }) {
    let z = Eh(B) || BA();
    let D = ["--hidden"];
    if (V) {
      D.push("-U", "--multiline-dotall");
    }
    if (X) {
      D.push("-i");
    }
    if (G === "files_with_matches") {
      D.push("-l");
    } else if (G === "count") {
      D.push("-c");
    }
    if (J && G === "content") {
      D.push("-n");
    }
    if (W !== undefined && G === "content") {
      D.push("-C", W.toString());
    } else if (G === "content") {
      if (Y !== undefined) {
        D.push("-B", Y.toString());
      }
      if (I !== undefined) {
        D.push("-A", I.toString());
      }
    }
    if (A.startsWith("-")) {
      D.push("-e", A);
    } else {
      D.push(A);
    }
    if (Z) {
      D.push("--type", Z);
    }
    if (Q) {
      let P = [];
      let _ = Q.split(/\s+/);
      for (let b of _) {
        if (b.includes("{") && b.includes("}")) {
          P.push(b);
        } else {
          P.push(...b.split(",").filter(Boolean));
        }
      }
      for (let b of P.filter(Boolean)) {
        D.push("--glob", b);
      }
    }
    let C = nz1(az1(H()), BA());
    for (let P of C) {
      let _ = P.startsWith("/") ? `!${P}` : `!**/${P}`;
      D.push("--glob", _);
    }
    let w = await Ly(D, z, K.signal);
    if (G === "content") {
      let P = iR0(w, F);
      yield {
        type: "result",
        data: {
          mode: "content",
          numFiles: 0,
          filenames: [],
          content: P.join(`
`),
          numLines: P.length
        }
      };
      return;
    }
    if (G === "count") {
      let P = iR0(w, F);
      let _ = 0;
      let b = 0;
      for (let l of P) {
        let u = l.lastIndexOf(":");
        if (u > 0) {
          let o = l.substring(u + 1);
          let m = parseInt(o, 10);
          if (!isNaN(m)) {
            _ += m;
            b += 1;
          }
        }
      }
      yield {
        type: "result",
        data: {
          mode: "count",
          numFiles: b,
          filenames: [],
          content: P.join(`
`),
          numMatches: _
        }
      };
      return;
    }
    let L = await Promise.all(w.map(P => M1().stat(P)));
    let N = w.map((P, _) => [P, L[_]]).sort((P, _) => {
      let b = (_[1].mtimeMs ?? 0) - (P[1].mtimeMs ?? 0);
      if (b === 0) {
        return P[0].localeCompare(_[0]);
      }
      return b;
    }).map(P => P[0]);
    let T = iR0(N, F);
    yield {
      type: "result",
      data: {
        mode: "files_with_matches",
        filenames: T,
        numFiles: T.length
      }
    };
  }