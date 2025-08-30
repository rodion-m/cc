parse(A, B = true) {
    let Q = "";
    for (let Z = 0; Z < A.length; Z++) {
      let G = A[Z];
      if (this.options.extensions?.renderers?.[G.type]) {
        let I = G;
        let W = this.options.extensions.renderers[I.type].call({
          parser: this
        }, I);
        if (W !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(I.type)) {
          Q += W || "";
          continue;
        }
      }
      let Y = G;
      switch (Y.type) {
        case "space":
          {
            Q += this.renderer.space(Y);
            continue;
          }
        case "hr":
          {
            Q += this.renderer.hr(Y);
            continue;
          }
        case "heading":
          {
            Q += this.renderer.heading(Y);
            continue;
          }
        case "code":
          {
            Q += this.renderer.code(Y);
            continue;
          }
        case "table":
          {
            Q += this.renderer.table(Y);
            continue;
          }
        case "blockquote":
          {
            Q += this.renderer.blockquote(Y);
            continue;
          }
        case "list":
          {
            Q += this.renderer.list(Y);
            continue;
          }
        case "html":
          {
            Q += this.renderer.html(Y);
            continue;
          }
        case "paragraph":
          {
            Q += this.renderer.paragraph(Y);
            continue;
          }
        case "text":
          {
            let I = Y;
            let W = this.renderer.text(I);
            while (Z + 1 < A.length && A[Z + 1].type === "text") {
              I = A[++Z];
              W += `
${this.renderer.text(I)}`;
            }
            if (B) {
              Q += this.renderer.paragraph({
                type: "paragraph",
                raw: W,
                text: W,
                tokens: [{
                  type: "text",
                  raw: W,
                  text: W,
                  escaped: true
                }]
              });
            } else {
              Q += W;
            }
            continue;
          }
        default:
          {
            let I = "Token with \"" + Y.type + "\" type was not found.";
            if (this.options.silent) {
              console.error(I);
              return "";
            } else {
              throw new Error(I);
            }
          }
      }
    }
    return Q;
  }