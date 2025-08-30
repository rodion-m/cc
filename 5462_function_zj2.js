function zj2({
  children: A
}) {
  let {
    marker: B
  } = sK.useContext(Hj2);
  let Q = 0;
  for (let G of sK.default.Children.toArray(A)) {
    if (!sK.isValidElement(G) || G.type !== eR1) {
      continue;
    }
    Q++;
  }
  let Z = String(Q).length;
  return sK.default.createElement(k, {
    flexDirection: "column"
  }, sK.default.Children.map(A, (G, Y) => {
    if (!sK.isValidElement(G) || G.type !== eR1) {
      return G;
    }
    let I = `${String(Y + 1).padStart(Z)}.`;
    let W = `${B}${I}`;
    return sK.default.createElement(Hj2.Provider, {
      value: {
        marker: W
      }
    }, sK.default.createElement(OB6.Provider, {
      value: {
        marker: W
      }
    }, G));
  }));
}