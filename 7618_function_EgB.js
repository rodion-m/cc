async function EgB(A, B, Q = "", Z = "userSettings") {
  let Y = ($G(Z) ?? {}).hooks ?? {};
  let I = Y[A] ?? [];
  let W = I.findIndex(V => V.matcher === Q);
  let J;
  if (W >= 0) {
    J = [...I];
    let V = J[W];
    J[W] = {
      matcher: V.matcher,
      hooks: [...V.hooks, B]
    };
  } else {
    J = [...I, {
      matcher: Q,
      hooks: [B]
    }];
  }
  let X = {
    ...Y,
    [A]: J
  };
  let {
    error: F
  } = y4(Z, {
    hooks: X
  });
  if (F) {
    throw new Error(F.message);
  }
  ZG1();
}