class e31 {
  options;
  rules;
  lexer;
  constructor(A) {
    this.options = A || lu;
  }
  space(A) {
    let B = this.rules.block.newline.exec(A);
    if (B && B[0].length > 0) {
      return {
        type: "space",
        raw: B[0]
      };
    }
  }
  code(A) {
    let B = this.rules.block.code.exec(A);
    if (B) {
      let Q = B[0].replace(this.rules.other.codeRemoveIndent, "");
      return {
        type: "code",
        raw: B[0],
        codeBlockStyle: "indented",
        text: !this.options.pedantic ? r31(Q, `
`) : Q
      };
    }
  }
  fences(A) {
    let B = this.rules.block.fences.exec(A);
    if (B) {
      let Q = B[0];
      let Z = aL6(Q, B[3] || "", this.rules);
      return {
        type: "code",
        raw: Q,
        lang: B[2] ? B[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : B[2],
        text: Z
      };
    }
  }
  heading(A) {
    let B = this.rules.block.heading.exec(A);
    if (B) {
      let Q = B[2].trim();
      if (this.rules.other.endingHash.test(Q)) {
        let Z = r31(Q, "#");
        if (this.options.pedantic) {
          Q = Z.trim();
        } else if (!Z || this.rules.other.endingSpaceChar.test(Z)) {
          Q = Z.trim();
        }
      }
      return {
        type: "heading",
        raw: B[0],
        depth: B[1].length,
        text: Q,
        tokens: this.lexer.inline(Q)
      };
    }
  }
  hr(A) {
    let B = this.rules.block.hr.exec(A);
    if (B) {
      return {
        type: "hr",
        raw: r31(B[0], `
`)
      };
    }
  }
  blockquote(A) {
    let B = this.rules.block.blockquote.exec(A);
    if (B) {
      let Q = r31(B[0], `
`).split(`
`);
      let Z = "";
      let G = "";
      let Y = [];
      while (Q.length > 0) {
        let I = false;
        let W = [];
        let J;
        for (J = 0; J < Q.length; J++) {
          if (this.rules.other.blockquoteStart.test(Q[J])) {
            W.push(Q[J]);
            I = true;
          } else if (!I) {
            W.push(Q[J]);
          } else {
            break;
          }
        }
        Q = Q.slice(J);
        let X = W.join(`
`);
        let F = X.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        Z = Z ? `${Z}
${X}` : X;
        G = G ? `${G}
${F}` : F;
        let V = this.lexer.state.top;
        this.lexer.state.top = true;
        this.lexer.blockTokens(F, Y, true);
        this.lexer.state.top = V;
        if (Q.length === 0) {
          break;
        }
        let K = Y.at(-1);
        if (K?.type === "code") {
          break;
        } else if (K?.type === "blockquote") {
          let H = K;
          let z = `${H.raw}
${Q.join(`
`)}`;
          let D = this.blockquote(z);
          Y[Y.length - 1] = D;
          Z = Z.substring(0, Z.length - H.raw.length) + D.raw;
          G = G.substring(0, G.length - H.text.length) + D.text;
          break;
        } else if (K?.type === "list") {
          let H = K;
          let z = `${H.raw}
${Q.join(`
`)}`;
          let D = this.list(z);
          Y[Y.length - 1] = D;
          Z = Z.substring(0, Z.length - K.raw.length) + D.raw;
          G = G.substring(0, G.length - H.raw.length) + D.raw;
          Q = z.substring(Y.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: Z,
        tokens: Y,
        text: G
      };
    }
  }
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
  html(A) {
    let B = this.rules.block.html.exec(A);
    if (B) {
      return {
        type: "html",
        block: true,
        raw: B[0],
        pre: B[1] === "pre" || B[1] === "script" || B[1] === "style",
        text: B[0]
      };
    }
  }
  def(A) {
    let B = this.rules.block.def.exec(A);
    if (B) {
      let Q = B[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " ");
      let Z = B[2] ? B[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "";
      let G = B[3] ? B[3].substring(1, B[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : B[3];
      return {
        type: "def",
        tag: Q,
        raw: B[0],
        href: Z,
        title: G
      };
    }
  }
  table(A) {
    let B = this.rules.block.table.exec(A);
    if (!B) {
      return;
    }
    if (!this.rules.other.tableDelimiter.test(B[2])) {
      return;
    }
    let Q = vo2(B[1]);
    let Z = B[2].replace(this.rules.other.tableAlignChars, "").split("|");
    let G = B[3]?.trim() ? B[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [];
    let Y = {
      type: "table",
      raw: B[0],
      header: [],
      align: [],
      rows: []
    };
    if (Q.length !== Z.length) {
      return;
    }
    for (let I of Z) {
      if (this.rules.other.tableAlignRight.test(I)) {
        Y.align.push("right");
      } else if (this.rules.other.tableAlignCenter.test(I)) {
        Y.align.push("center");
      } else if (this.rules.other.tableAlignLeft.test(I)) {
        Y.align.push("left");
      } else {
        Y.align.push(null);
      }
    }
    for (let I = 0; I < Q.length; I++) {
      Y.header.push({
        text: Q[I],
        tokens: this.lexer.inline(Q[I]),
        header: true,
        align: Y.align[I]
      });
    }
    for (let I of G) {
      Y.rows.push(vo2(I, Y.header.length).map((W, J) => {
        return {
          text: W,
          tokens: this.lexer.inline(W),
          header: false,
          align: Y.align[J]
        };
      }));
    }
    return Y;
  }
  lheading(A) {
    let B = this.rules.block.lheading.exec(A);
    if (B) {
      return {
        type: "heading",
        raw: B[0],
        depth: B[2].charAt(0) === "=" ? 1 : 2,
        text: B[1],
        tokens: this.lexer.inline(B[1])
      };
    }
  }
  paragraph(A) {
    let B = this.rules.block.paragraph.exec(A);
    if (B) {
      let Q = B[1].charAt(B[1].length - 1) === `
` ? B[1].slice(0, -1) : B[1];
      return {
        type: "paragraph",
        raw: B[0],
        text: Q,
        tokens: this.lexer.inline(Q)
      };
    }
  }
  text(A) {
    let B = this.rules.block.text.exec(A);
    if (B) {
      return {
        type: "text",
        raw: B[0],
        text: B[0],
        tokens: this.lexer.inline(B[0])
      };
    }
  }
  escape(A) {
    let B = this.rules.inline.escape.exec(A);
    if (B) {
      return {
        type: "escape",
        raw: B[0],
        text: B[1]
      };
    }
  }
  tag(A) {
    let B = this.rules.inline.tag.exec(A);
    if (B) {
      if (!this.lexer.state.inLink && this.rules.other.startATag.test(B[0])) {
        this.lexer.state.inLink = true;
      } else if (this.lexer.state.inLink && this.rules.other.endATag.test(B[0])) {
        this.lexer.state.inLink = false;
      }
      if (!this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(B[0])) {
        this.lexer.state.inRawBlock = true;
      } else if (this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(B[0])) {
        this.lexer.state.inRawBlock = false;
      }
      return {
        type: "html",
        raw: B[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: false,
        text: B[0]
      };
    }
  }
  link(A) {
    let B = this.rules.inline.link.exec(A);
    if (B) {
      let Q = B[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(Q)) {
        if (!this.rules.other.endAngleBracket.test(Q)) {
          return;
        }
        let Y = r31(Q.slice(0, -1), "\\");
        if ((Q.length - Y.length) % 2 === 0) {
          return;
        }
      } else {
        let Y = nL6(B[2], "()");
        if (Y > -1) {
          let W = (B[0].indexOf("!") === 0 ? 5 : 4) + B[1].length + Y;
          B[2] = B[2].substring(0, Y);
          B[0] = B[0].substring(0, W).trim();
          B[3] = "";
        }
      }
      let Z = B[2];
      let G = "";
      if (this.options.pedantic) {
        let Y = this.rules.other.pedanticHrefTitle.exec(Z);
        if (Y) {
          Z = Y[1];
          G = Y[3];
        }
      } else {
        G = B[3] ? B[3].slice(1, -1) : "";
      }
      Z = Z.trim();
      if (this.rules.other.startAngleBracket.test(Z)) {
        if (this.options.pedantic && !this.rules.other.endAngleBracket.test(Q)) {
          Z = Z.slice(1);
        } else {
          Z = Z.slice(1, -1);
        }
      }
      return bo2(B, {
        href: Z ? Z.replace(this.rules.inline.anyPunctuation, "$1") : Z,
        title: G ? G.replace(this.rules.inline.anyPunctuation, "$1") : G
      }, B[0], this.lexer, this.rules);
    }
  }
  reflink(A, B) {
    let Q;
    if ((Q = this.rules.inline.reflink.exec(A)) || (Q = this.rules.inline.nolink.exec(A))) {
      let Z = (Q[2] || Q[1]).replace(this.rules.other.multipleSpaceGlobal, " ");
      let G = B[Z.toLowerCase()];
      if (!G) {
        let Y = Q[0].charAt(0);
        return {
          type: "text",
          raw: Y,
          text: Y
        };
      }
      return bo2(Q, G, Q[0], this.lexer, this.rules);
    }
  }
  emStrong(A, B, Q = "") {
    let Z = this.rules.inline.emStrongLDelim.exec(A);
    if (!Z) {
      return;
    }
    if (Z[3] && Q.match(this.rules.other.unicodeAlphaNumeric)) {
      return;
    }
    if (!Z[1] && !Z[2] || !Q || this.rules.inline.punctuation.exec(Q)) {
      let Y = [...Z[0]].length - 1;
      let I;
      let W;
      let J = Y;
      let X = 0;
      let F = Z[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      F.lastIndex = 0;
      B = B.slice(A.length * -1 + Y);
      while ((Z = F.exec(B)) != null) {
        I = Z[1] || Z[2] || Z[3] || Z[4] || Z[5] || Z[6];
        if (!I) {
          continue;
        }
        W = [...I].length;
        if (Z[3] || Z[4]) {
          J += W;
          continue;
        } else if (Z[5] || Z[6]) {
          if (Y % 3 && !((Y + W) % 3)) {
            X += W;
            continue;
          }
        }
        J -= W;
        if (J > 0) {
          continue;
        }
        W = Math.min(W, W + J + X);
        let V = [...Z[0]][0].length;
        let K = A.slice(0, Y + Z.index + V + W);
        if (Math.min(Y, W) % 2) {
          let z = K.slice(1, -1);
          return {
            type: "em",
            raw: K,
            text: z,
            tokens: this.lexer.inlineTokens(z)
          };
        }
        let H = K.slice(2, -2);
        return {
          type: "strong",
          raw: K,
          text: H,
          tokens: this.lexer.inlineTokens(H)
        };
      }
    }
  }
  codespan(A) {
    let B = this.rules.inline.code.exec(A);
    if (B) {
      let Q = B[2].replace(this.rules.other.newLineCharGlobal, " ");
      let Z = this.rules.other.nonSpaceChar.test(Q);
      let G = this.rules.other.startingSpaceChar.test(Q) && this.rules.other.endingSpaceChar.test(Q);
      if (Z && G) {
        Q = Q.substring(1, Q.length - 1);
      }
      return {
        type: "codespan",
        raw: B[0],
        text: Q
      };
    }
  }
  br(A) {
    let B = this.rules.inline.br.exec(A);
    if (B) {
      return {
        type: "br",
        raw: B[0]
      };
    }
  }
  del(A) {
    let B = this.rules.inline.del.exec(A);
    if (B) {
      return {
        type: "del",
        raw: B[0],
        text: B[2],
        tokens: this.lexer.inlineTokens(B[2])
      };
    }
  }
  autolink(A) {
    let B = this.rules.inline.autolink.exec(A);
    if (B) {
      let Q;
      let Z;
      if (B[2] === "@") {
        Q = B[1];
        Z = "mailto:" + Q;
      } else {
        Q = B[1];
        Z = Q;
      }
      return {
        type: "link",
        raw: B[0],
        text: Q,
        href: Z,
        tokens: [{
          type: "text",
          raw: Q,
          text: Q
        }]
      };
    }
  }
  url(A) {
    let B;
    if (B = this.rules.inline.url.exec(A)) {
      let Q;
      let Z;
      if (B[2] === "@") {
        Q = B[0];
        Z = "mailto:" + Q;
      } else {
        let G;
        do {
          G = B[0];
          B[0] = this.rules.inline._backpedal.exec(B[0])?.[0] ?? "";
        } while (G !== B[0]);
        Q = B[0];
        if (B[1] === "www.") {
          Z = "http://" + B[0];
        } else {
          Z = B[0];
        }
      }
      return {
        type: "link",
        raw: B[0],
        text: Q,
        href: Z,
        tokens: [{
          type: "text",
          raw: Q,
          text: Q
        }]
      };
    }
  }
  inlineText(A) {
    let B = this.rules.inline.text.exec(A);
    if (B) {
      let Q = this.lexer.state.inRawBlock;
      return {
        type: "text",
        raw: B[0],
        text: B[0],
        escaped: Q
      };
    }
  }
}