function zY9(A) {
  let B = [];
  function Q(G) {
    return G.replace(/\$\{([^}]+)\}/g, (Y, I) => {
      let [W, J] = I.split(":-");
      let X = process.env[W];
      if (X !== undefined) {
        return X;
      }
      if (J !== undefined) {
        return J;
      }
      B.push(W);
      return Y;
    });
  }
  let Z;
  switch (A.type) {
    case undefined:
    case "stdio":
      {
        let G = A;
        Z = {
          ...G,
          command: Q(G.command),
          args: G.args.map(Q),
          env: G.env ? Sj(G.env, Q) : undefined
        };
        break;
      }
    case "sse":
    case "http":
      {
        let G = A;
        Z = {
          ...G,
          url: Q(G.url),
          headers: G.headers ? Sj(G.headers, Q) : undefined
        };
        break;
      }
    case "sse-ide":
    case "ws-ide":
      Z = A;
      break;
    case "sdk":
      Z = A;
      break;
  }
  return {
    expanded: Z,
    missingVars: [...new Set(B)]
  };
}