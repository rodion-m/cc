list(A) {
    let B = this.rules.block.list.exec(A);
    if (B) {
      let Q = B[1].trim();
      let Z = Q.length > 1;
      let G = {
        type: "list",
        raw: "",
        ordered: Z,
        start: Z ? +Q.slice(0, -1) : "",
        loose: false,
        items: []
      };
      Q = Z ? `\\d{1,9}\\${Q.slice(-1)}` : `\\${Q}`;
      if (this.options.pedantic) {
        Q = Z ? Q : "[*+-]";
      }
      let Y = this.rules.other.listItemRegex(Q);
      let I = false;
      while (A) {
        let J = false;
        let X = "";
        let F = "";
        if (!(B = Y.exec(A))) {
          break;
        }
        if (this.rules.block.hr.test(A)) {
          break;
        }
        X = B[0];
        A = A.substring(X.length);
        let V = B[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, w => " ".repeat(w.length * 3));
        let K = A.split(`
`, 1)[0];
        let H = !V.trim();
        let z = 0;
        if (this.options.pedantic) {
          z = 2;
          F = V.trimStart();
        } else if (H) {
          z = B[1].length + 1;
        } else {
          z = B[2].search(this.rules.other.nonSpaceChar);
          z = z > 4 ? 1 : z;
          F = V.slice(z);
          z += B[1].length;
        }
        if (H && this.rules.other.blankLine.test(K)) {
          X += `${K}
`;
          A = A.substring(K.length + 1);
          J = true;
        }
        if (!J) {
          let w = this.rules.other.nextBulletRegex(z);
          let L = this.rules.other.hrRegex(z);
          let N = this.rules.other.fencesBeginRegex(z);
          let T = this.rules.other.headingBeginRegex(z);
          let M = this.rules.other.htmlBeginRegex(z);
          while (A) {
            let P = A.split(`
`, 1)[0];
            let _;
            K = P;
            if (this.options.pedantic) {
              K = K.replace(this.rules.other.listReplaceNesting, "  ");
              _ = K;
            } else {
              _ = K.replace(this.rules.other.tabCharGlobal, "    ");
            }
            if (N.test(K)) {
              break;
            }
            if (T.test(K)) {
              break;
            }
            if (M.test(K)) {
              break;
            }
            if (w.test(K)) {
              break;
            }
            if (L.test(K)) {
              break;
            }
            if (_.search(this.rules.other.nonSpaceChar) >= z || !K.trim()) {
              F += `
${_.slice(z)}`;
            } else {
              if (H) {
                break;
              }
              if (V.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4) {
                break;
              }
              if (N.test(V)) {
                break;
              }
              if (T.test(V)) {
                break;
              }
              if (L.test(V)) {
                break;
              }
              F += `
${K}`;
            }
            if (!H && !K.trim()) {
              H = true;
            }
            X += `${P}
`;
            A = A.substring(P.length + 1);
            V = _.slice(z);
          }
        }
        if (!G.loose) {
          if (I) {
            G.loose = true;
          } else if (this.rules.other.doubleBlankLine.test(X)) {
            I = true;
          }
        }
        let D = null;
        let C;
        if (this.options.gfm) {
          D = this.rules.other.listIsTask.exec(F);
          if (D) {
            C = D[0] !== "[ ] ";
            F = F.replace(this.rules.other.listReplaceTask, "");
          }
        }
        G.items.push({
          type: "list_item",
          raw: X,
          task: !!D,
          checked: C,
          loose: false,
          text: F,
          tokens: []
        });
        G.raw += X;
      }
      let W = G.items.at(-1);
      if (W) {
        W.raw = W.raw.trimEnd();
        W.text = W.text.trimEnd();
      } else {
        return;
      }
      G.raw = G.raw.trimEnd();
      for (let J = 0; J < G.items.length; J++) {
        this.lexer.state.top = false;
        G.items[J].tokens = this.lexer.blockTokens(G.items[J].text, []);
        if (!G.loose) {
          let X = G.items[J].tokens.filter(V => V.type === "space");
          let F = X.length > 0 && X.some(V => this.rules.other.anyLine.test(V.raw));
          G.loose = F;
        }
      }
      if (G.loose) {
        for (let J = 0; J < G.items.length; J++) {
          G.items[J].loose = true;
        }
      }
      return G;
    }
  }