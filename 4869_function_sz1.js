function sz1(A, B, Q) {
  let Z = !j$(A, Q);
  if (B === "read" && Z) {
    let G = Oy(A);
    let Y = Oz1(G);
    if (Y) {
      return [Y];
    } else {
      return [];
    }
  }
  if (B === "write" || B === "create") {
    let G = [{
      type: "setMode",
      mode: "acceptEdits",
      destination: "session"
    }];
    if (Z) {
      let Y = Oy(A);
      G.push({
        type: "addDirectories",
        directories: [Y],
        destination: "session"
      });
    }
    return G;
  }
  return [{
    type: "setMode",
    mode: "acceptEdits",
    destination: "session"
  }];
}