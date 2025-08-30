async function* RM5(A, B, Q, Z) {
  let G = Z;
  for (let {
    isConcurrencySafe: Y,
    blocks: I
  } of TM5(A, G)) {
    if (Y) {
      let W = {};
      for await (let J of SM5(I, B, Q, G)) {
        if (J.contextModifier) {
          let {
            toolUseID: X,
            modifyContext: F
          } = J.contextModifier;
          if (!W[X]) {
            W[X] = [];
          }
          W[X].push(F);
        }
        yield {
          message: J.message,
          newContext: G
        };
      }
      for (let J of I) {
        let X = W[J.id];
        if (!X) {
          continue;
        }
        for (let F of X) {
          G = F(G);
        }
      }
      yield {
        newContext: G
      };
    } else {
      for await (let W of PM5(I, B, Q, G)) {
        if (W.newContext) {
          G = W.newContext;
        }
        yield {
          message: W.message,
          newContext: G
        };
      }
    }
  }
}