async elicitInput(A, B) {
    let Q = await this.request({
      method: "elicitation/create",
      params: A
    }, bz0, B);
    if (Q.action === "accept" && Q.content) {
      try {
        let Z = new blB.default();
        let G = Z.compile(A.requestedSchema);
        if (!G(Q.content)) {
          throw new qV(wV.InvalidParams, `Elicitation response content does not match requested schema: ${Z.errorsText(G.errors)}`);
        }
      } catch (Z) {
        if (Z instanceof qV) {
          throw Z;
        }
        throw new qV(wV.InternalError, `Error validating elicitation response: ${Z}`);
      }
    }
    return Q;
  }