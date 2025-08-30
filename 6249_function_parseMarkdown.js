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