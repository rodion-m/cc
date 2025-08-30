class ao2 {
  defaults = KH0();
  options = this.setOptions;
  parse = this.parseMarkdown(true);
  parseInline = this.parseMarkdown(false);
  Parser = fU;
  Renderer = AZ1;
  TextRenderer = ij1;
  Lexer = UV;
  Tokenizer = e31;
  Hooks = t31;
  constructor(...A) {
    this.use(...A);
  }
  walkTokens(A, B) {
    let Q = [];
    for (let Z of A) {
      Q = Q.concat(B.call(this, Z));
      switch (Z.type) {
        case "table":
          {
            let G = Z;
            for (let Y of G.header) {
              Q = Q.concat(this.walkTokens(Y.tokens, B));
            }
            for (let Y of G.rows) {
              for (let I of Y) {
                Q = Q.concat(this.walkTokens(I.tokens, B));
              }
            }
            break;
          }
        case "list":
          {
            let G = Z;
            Q = Q.concat(this.walkTokens(G.items, B));
            break;
          }
        default:
          {
            let G = Z;
            if (this.defaults.extensions?.childTokens?.[G.type]) {
              this.defaults.extensions.childTokens[G.type].forEach(Y => {
                let I = G[Y].flat(Infinity);
                Q = Q.concat(this.walkTokens(I, B));
              });
            } else if (G.tokens) {
              Q = Q.concat(this.walkTokens(G.tokens, B));
            }
          }
      }
    }
    return Q;
  }
  use(...A) {
    let B = this.defaults.extensions || {
      renderers: {},
      childTokens: {}
    };
    A.forEach(Q => {
      let Z = {
        ...Q
      };
      Z.async = this.defaults.async || Z.async || false;
      if (Q.extensions) {
        Q.extensions.forEach(G => {
          if (!G.name) {
            throw new Error("extension name required");
          }
          if ("renderer" in G) {
            let Y = B.renderers[G.name];
            if (Y) {
              B.renderers[G.name] = function (...I) {
                let W = G.renderer.apply(this, I);
                if (W === false) {
                  W = Y.apply(this, I);
                }
                return W;
              };
            } else {
              B.renderers[G.name] = G.renderer;
            }
          }
          if ("tokenizer" in G) {
            if (!G.level || G.level !== "block" && G.level !== "inline") {
              throw new Error("extension level must be 'block' or 'inline'");
            }
            let Y = B[G.level];
            if (Y) {
              Y.unshift(G.tokenizer);
            } else {
              B[G.level] = [G.tokenizer];
            }
            if (G.start) {
              if (G.level === "block") {
                if (B.startBlock) {
                  B.startBlock.push(G.start);
                } else {
                  B.startBlock = [G.start];
                }
              } else if (G.level === "inline") {
                if (B.startInline) {
                  B.startInline.push(G.start);
                } else {
                  B.startInline = [G.start];
                }
              }
            }
          }
          if ("childTokens" in G && G.childTokens) {
            B.childTokens[G.name] = G.childTokens;
          }
        });
        Z.extensions = B;
      }
      if (Q.renderer) {
        let G = this.defaults.renderer || new AZ1(this.defaults);
        for (let Y in Q.renderer) {
          if (!(Y in G)) {
            throw new Error(`renderer '${Y}' does not exist`);
          }
          if (["options", "parser"].includes(Y)) {
            continue;
          }
          let I = Y;
          let W = Q.renderer[I];
          let J = G[I];
          G[I] = (...X) => {
            let F = W.apply(G, X);
            if (F === false) {
              F = J.apply(G, X);
            }
            return F || "";
          };
        }
        Z.renderer = G;
      }
      if (Q.tokenizer) {
        let G = this.defaults.tokenizer || new e31(this.defaults);
        for (let Y in Q.tokenizer) {
          if (!(Y in G)) {
            throw new Error(`tokenizer '${Y}' does not exist`);
          }
          if (["options", "rules", "lexer"].includes(Y)) {
            continue;
          }
          let I = Y;
          let W = Q.tokenizer[I];
          let J = G[I];
          G[I] = (...X) => {
            let F = W.apply(G, X);
            if (F === false) {
              F = J.apply(G, X);
            }
            return F;
          };
        }
        Z.tokenizer = G;
      }
      if (Q.hooks) {
        let G = this.defaults.hooks || new t31();
        for (let Y in Q.hooks) {
          if (!(Y in G)) {
            throw new Error(`hook '${Y}' does not exist`);
          }
          if (["options", "block"].includes(Y)) {
            continue;
          }
          let I = Y;
          let W = Q.hooks[I];
          let J = G[I];
          if (t31.passThroughHooks.has(Y)) {
            G[I] = X => {
              if (this.defaults.async) {
                return Promise.resolve(W.call(G, X)).then(V => {
                  return J.call(G, V);
                });
              }
              let F = W.call(G, X);
              return J.call(G, F);
            };
          } else {
            G[I] = (...X) => {
              let F = W.apply(G, X);
              if (F === false) {
                F = J.apply(G, X);
              }
              return F;
            };
          }
        }
        Z.hooks = G;
      }
      if (Q.walkTokens) {
        let G = this.defaults.walkTokens;
        let Y = Q.walkTokens;
        Z.walkTokens = function (I) {
          let W = [];
          W.push(Y.call(this, I));
          if (G) {
            W = W.concat(G.call(this, I));
          }
          return W;
        };
      }
      this.defaults = {
        ...this.defaults,
        ...Z
      };
    });
    return this;
  }
  setOptions(A) {
    this.defaults = {
      ...this.defaults,
      ...A
    };
    return this;
  }
  lexer(A, B) {
    return UV.lex(A, B ?? this.defaults);
  }
  parser(A, B) {
    return fU.parse(A, B ?? this.defaults);
  }
  parseMarkdown(A) {
    return (Q, Z) => {
      let G = {
        ...Z
      };
      let Y = {
        ...this.defaults,
        ...G
      };
      let I = this.onError(!!Y.silent, !!Y.async);
      if (this.defaults.async === true && G.async === false) {
        return I(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      }
      if (typeof Q === "undefined" || Q === null) {
        return I(new Error("marked(): input parameter is undefined or null"));
      }
      if (typeof Q !== "string") {
        return I(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(Q) + ", string expected"));
      }
      if (Y.hooks) {
        Y.hooks.options = Y;
        Y.hooks.block = A;
      }
      let W = Y.hooks ? Y.hooks.provideLexer() : A ? UV.lex : UV.lexInline;
      let J = Y.hooks ? Y.hooks.provideParser() : A ? fU.parse : fU.parseInline;
      if (Y.async) {
        return Promise.resolve(Y.hooks ? Y.hooks.preprocess(Q) : Q).then(X => W(X, Y)).then(X => Y.hooks ? Y.hooks.processAllTokens(X) : X).then(X => Y.walkTokens ? Promise.all(this.walkTokens(X, Y.walkTokens)).then(() => X) : X).then(X => J(X, Y)).then(X => Y.hooks ? Y.hooks.postprocess(X) : X).catch(I);
      }
      try {
        if (Y.hooks) {
          Q = Y.hooks.preprocess(Q);
        }
        let X = W(Q, Y);
        if (Y.hooks) {
          X = Y.hooks.processAllTokens(X);
        }
        if (Y.walkTokens) {
          this.walkTokens(X, Y.walkTokens);
        }
        let F = J(X, Y);
        if (Y.hooks) {
          F = Y.hooks.postprocess(F);
        }
        return F;
      } catch (X) {
        return I(X);
      }
    };
  }
  onError(A, B) {
    return Q => {
      Q.message += `
Please report this to https://github.com/markedjs/marked.`;
      if (A) {
        let Z = "<p>An error occurred:</p><pre>" + zM(Q.message + "", true) + "</pre>";
        if (B) {
          return Promise.resolve(Z);
        }
        return Z;
      }
      if (B) {
        return Promise.reject(Q);
      }
      throw Q;
    };
  }
}