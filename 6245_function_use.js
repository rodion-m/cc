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