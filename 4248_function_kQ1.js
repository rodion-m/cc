A => {
  let {
    data: B,
    path: Q,
    errorMaps: Z,
    issueData: G
  } = A;
  let Y = [...Q, ...(G.path || [])];
  let I = {
    ...G,
    path: Y
  };
  if (G.message !== undefined) {
    return {
      ...G,
      path: Y,
      message: G.message
    };
  }
  let W = "";
  let J = Z.filter(X => !!X).slice().reverse();
  for (let X of J) {
    W = X(I, {
      data: B,
      defaultError: W
    }).message;
  }
  return {
    ...G,
    path: Y,
    message: W
  };
}