function udB(A, B) {
  if (!KA1(A)) {
    return [];
  }
  if (LR5(A)) {
    return [];
  }
  let Q = A.slice(1).toLowerCase();
  if (Q.trim() === "") {
    let W = B.filter(H => !H.isHidden);
    let J = [];
    let X = [];
    let F = [];
    let V = [];
    W.forEach(H => {
      if (H.type === "prompt" && H.source === "localSettings") {
        J.push(H);
      } else if (H.type === "prompt" && H.source === "projectSettings") {
        X.push(H);
      } else if (H.type === "prompt" && H.source === "policySettings") {
        F.push(H);
      } else {
        V.push(H);
      }
    });
    let K = (H, z) => H.userFacingName().localeCompare(z.userFacingName());
    J.sort(K);
    X.sort(K);
    F.sort(K);
    V.sort(K);
    return [...J, ...X, ...F, ...V].map(gdB);
  }
  let Z = B.filter(W => !W.isHidden).flatMap(W => {
    let J = W.userFacingName();
    let X = [];
    X.push({
      nameKey: J,
      commandName: W.userFacingName(),
      command: W
    });
    J.split(NR5).filter(Boolean).forEach(V => {
      X.push({
        partKey: V,
        commandName: W.userFacingName(),
        command: W
      });
    });
    if (W.aliases) {
      W.aliases.forEach(V => {
        X.push({
          aliasKey: V,
          commandName: W.userFacingName(),
          command: W
        });
      });
    }
    W.description.split(" ").forEach(V => {
      let K = V.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (K) {
        X.push({
          descriptionKey: K,
          commandName: W.userFacingName(),
          command: W
        });
      }
    });
    return X;
  });
  let Y = new yE(Z, {
    includeScore: true,
    threshold: 0.3,
    location: 0,
    distance: 100,
    keys: [{
      name: "nameKey",
      weight: 2
    }, {
      name: "partKey",
      weight: 2
    }, {
      name: "aliasKey",
      weight: 2
    }, {
      name: "descriptionKey",
      weight: 0.5
    }]
  }).search(Q);
  let I = new Map();
  Y.forEach(W => {
    let {
      commandName: J,
      command: X
    } = W.item;
    if (!I.has(J)) {
      I.set(J, X);
    }
  });
  return Array.from(I.entries()).map(([W, J]) => gdB(J));
}