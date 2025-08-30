bb0 => {
  Object.defineProperty(bb0, "__esModule", {
    value: true
  });
  bb0.createMemoKey = bb0.MemoPrefix = undefined;
  bb0.MemoPrefix = {
    _gate: "g",
    _dynamicConfig: "c",
    _experiment: "e",
    _layer: "l",
    _paramStore: "p"
  };
  var A6Q = new Set([]);
  var B6Q = new Set(["userPersistedValues"]);
  function Q6Q(A, B, Q) {
    let Z = `${A}|${B}`;
    if (!Q) {
      return Z;
    }
    for (let G of Object.keys(Q)) {
      if (B6Q.has(G)) {
        return;
      }
      if (A6Q.has(G)) {
        Z += `|${G}=true`;
      } else {
        Z += `|${G}=${Q[G]}`;
      }
    }
    return Z;
  }
  bb0.createMemoKey = Q6Q;
}