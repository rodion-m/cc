(A, B) => {
  if (A) {
    return setImmediate;
  }
  if (B) {
    return ((Q, Z) => {
      ob.addEventListener("message", ({
        source: G,
        data: Y
      }) => {
        if (G === ob && Y === Q) {
          if (Z.length) {
            Z.shift()();
          }
        }
      }, false);
      return G => {
        Z.push(G);
        ob.postMessage(Q, "*");
      };
    })(`axios@${Math.random()}`, []);
  } else {
    return Q => setTimeout(Q);
  }
}