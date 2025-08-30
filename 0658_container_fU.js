class fU {
  options;
  renderer;
  textRenderer;
  constructor(A) {
    this.options = A || lu;
    this.options.renderer = this.options.renderer || new AZ1();
    this.renderer = this.options.renderer;
    this.renderer.options = this.options;
    this.renderer.parser = this;
    this.textRenderer = new ij1();
  }
  static parse(A, B) {
    return new fU(B).parse(A);
  }
  static parseInline(A, B) {
    return new fU(B).parseInline(A);
  }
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
  parseInline(A, B = this.renderer) {
    let Q = "";
    for (let Z = 0; Z < A.length; Z++) {
      let G = A[Z];
      if (this.options.extensions?.renderers?.[G.type]) {
        let I = this.options.extensions.renderers[G.type].call({
          parser: this
        }, G);
        if (I !== false || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(G.type)) {
          Q += I || "";
          continue;
        }
      }
      let Y = G;
      switch (Y.type) {
        case "escape":
          {
            Q += B.text(Y);
            break;
          }
        case "html":
          {
            Q += B.html(Y);
            break;
          }
        case "link":
          {
            Q += B.link(Y);
            break;
          }
        case "image":
          {
            Q += B.image(Y);
            break;
          }
        case "strong":
          {
            Q += B.strong(Y);
            break;
          }
        case "em":
          {
            Q += B.em(Y);
            break;
          }
        case "codespan":
          {
            Q += B.codespan(Y);
            break;
          }
        case "br":
          {
            Q += B.br(Y);
            break;
          }
        case "del":
          {
            Q += B.del(Y);
            break;
          }
        case "text":
          {
            Q += B.text(Y);
            break;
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
}