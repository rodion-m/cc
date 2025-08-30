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