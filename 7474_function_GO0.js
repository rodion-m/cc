function GO0({
  server: A,
  onSelectTool: B,
  onBack: Q
}) {
  let Z = I2();
  let [G] = k9();
  let Y = xV.default.useMemo(() => {
    if (A.client.type !== "connected") {
      return [];
    }
    return cQ1(G.mcp.tools, A.name);
  }, [A, G.mcp.tools]);
  let I = Y.map((W, J) => {
    let X = Tz1(W.name, A.name);
    let F = W.userFacingName ? W.userFacingName({}) : X;
    let V = Pz1(F);
    let K = W.isReadOnly?.({}) ?? false;
    let H = W.isDestructive?.({}) ?? false;
    let z = W.isOpenWorld?.({}) ?? false;
    let D = [];
    if (K) {
      D.push("read-only");
    }
    if (H) {
      D.push("destructive");
    }
    if (z) {
      D.push("open-world");
    }
    return {
      label: V,
      value: J.toString(),
      description: D.length > 0 ? D.join(", ") : undefined,
      descriptionColor: H ? "error" : K ? "success" : undefined
    };
  });
  return xV.default.createElement(k, {
    flexDirection: "column"
  }, xV.default.createElement(k, {
    flexDirection: "column",
    paddingX: 1,
    borderStyle: "round"
  }, xV.default.createElement(k, {
    marginBottom: 1
  }, xV.default.createElement(O, {
    bold: true
  }, "Tools for ", A.name), xV.default.createElement(O, {
    color: "secondaryText"
  }, " (", Y.length, " tools)")), Y.length === 0 ? xV.default.createElement(O, {
    color: "secondaryText"
  }, "No tools available") : xV.default.createElement(SA, {
    options: I,
    onChange: W => {
      let J = parseInt(W);
      let X = Y[J];
      if (X) {
        B(X, J);
      }
    },
    onCancel: Q
  })), xV.default.createElement(k, {
    marginLeft: 3
  }, xV.default.createElement(O, {
    dimColor: true
  }, Z.pending ? xV.default.createElement(xV.default.Fragment, null, "Press ", Z.keyName, " again to exit") : xV.default.createElement(xV.default.Fragment, null, "Esc to go back"))));
}