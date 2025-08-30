function RlB({
  servers: A,
  scope: B,
  onDone: Q
}) {
  let Z = Object.keys(A);
  let G = NX.useMemo(() => qN(), []);
  let Y = Z.filter(F => G[F] !== undefined);
  function I(F) {
    let V = 0;
    for (let K of F) {
      let H = A[K];
      if (H) {
        let z = K;
        if (G[z] !== undefined) {
          let D = 1;
          while (G[`${K}_${D}`] !== undefined) {
            D++;
          }
          z = `${K}_${D}`;
        }
        Kh(z, H, B);
        V++;
      }
    }
    X(V);
  }
  let W = I2();
  s0((F, V) => {
    if (V.escape) {
      X(0);
      return;
    }
  });
  let [J] = pB();
  function X(F) {
    if (F > 0) {
      nG(`
${eB("success", J)(`Successfully imported ${F} MCP server${F !== 1 ? "s" : ""} to ${B} config.`)}
`);
    } else {
      console.log(`
No servers were imported.`);
    }
    Q();
    t9();
  }
  return NX.default.createElement(NX.default.Fragment, null, NX.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "success"
  }, NX.default.createElement(O, {
    bold: true,
    color: "success"
  }, "Import MCP Servers from Claude Desktop"), NX.default.createElement(O, null, "Found ", Z.length, " MCP server", Z.length !== 1 ? "s" : "", " in Claude Desktop."), Y.length > 0 && NX.default.createElement(O, {
    color: "warning"
  }, "Note: Some servers already exist with the same name. If selected, they will be imported with a numbered suffix."), NX.default.createElement(O, null, "Please select the servers you want to import:"), NX.default.createElement(kg1, {
    options: Z.map(F => ({
      label: `${F}${Y.includes(F) ? " (already exists)" : ""}`,
      value: F
    })),
    defaultValue: Z.filter(F => !Y.includes(F)),
    onSubmit: I
  })), NX.default.createElement(k, {
    marginLeft: 3
  }, NX.default.createElement(O, {
    dimColor: true
  }, W.pending ? NX.default.createElement(NX.default.Fragment, null, "Press ", W.keyName, " again to exit") : NX.default.createElement(NX.default.Fragment, null, "Space to select · Enter to confirm · Esc to cancel"))));
}