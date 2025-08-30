async request(A, B) {
    try {
      return await this._request(A, B);
    } catch (Q) {
      if (Q instanceof Error) {
        let Z = {};
        if (Error.captureStackTrace) {
          Error.captureStackTrace(Z);
        } else {
          Z = new Error();
        }
        let G = Z.stack ? Z.stack.replace(/^.+\n/, "") : "";
        try {
          if (!Q.stack) {
            Q.stack = G;
          } else if (G && !String(Q.stack).endsWith(G.replace(/^.+\n.+\n/, ""))) {
            Q.stack += `
${G}`;
          }
        } catch (Y) {}
      }
      throw Q;
    }
  }