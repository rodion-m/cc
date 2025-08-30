async function FS5(A, B, Q, Z, G, Y) {
  if (Q) {
    Z.enqueue({
      type: "control_response",
      response: {
        subtype: "error",
        error: "Already initialized",
        request_id: B
      }
    });
    return;
  }
  let W = g2()?.outputStyle || bW;
  let J = await Ru();
  if (A.hooks) {
    let X = {};
    for (let [F, V] of Object.entries(A.hooks)) {
      X[F] = V.map(K => {
        let H = K.hookCallbackIds.map(z => {
          return Y.createHookCallback(z);
        });
        return {
          matcher: K.matcher,
          hooks: H
        };
      });
    }
    L_1(X);
  }
  Z.enqueue({
    type: "control_response",
    response: {
      subtype: "success",
      request_id: B,
      response: {
        commands: G.map(X => ({
          name: X.userFacingName(),
          description: X.description,
          argumentHint: X.argumentHint || ""
        })),
        output_style: W,
        available_output_styles: Object.keys(J)
      }
    }
  });
}