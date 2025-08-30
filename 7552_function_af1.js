function af1({
  onDone: A
}) {
  let {
    shells: B,
    killShell: Q
  } = _01();
  let [Z, G] = $I1.useState(null);
  let [Y, I] = $I1.useState(null);
  $I1.useEffect(() => {
    if (Z && !B.some(K => K.id === Z)) {
      G(null);
    }
  }, [Z, B]);
  let W = K => {
    G(K);
  };
  let J = K => {
    Q(K);
  };
  s0((K, H) => {
    if (!Z && H.escape) {
      A();
    }
    if (!Z && K === "k" && Y) {
      J(Y);
    }
  });
  let X = I2();
  if (Z) {
    let K = B.find(H => H.id === Z);
    if (!K) {
      return null;
    }
    return zX.default.createElement(LvB, {
      shell: K,
      onDone: A,
      onKillShell: () => J(K.id),
      key: `shell-${K.id}`
    });
  }
  let V = B.sort((K, H) => {
    if (K.status === "running" && H.status !== "running") {
      return -1;
    }
    if (K.status !== "running" && H.status === "running") {
      return 1;
    }
    return 0;
  }).map(K => ({
    label: `${K.command.length > 40 ? K.command.substring(0, 37) + "..." : K.command} (${K.status})`,
    value: K.id
  }));
  return zX.default.createElement(k, {
    width: "100%",
    flexDirection: "column"
  }, zX.default.createElement(k, {
    borderStyle: "round",
    borderColor: "permission",
    flexDirection: "column",
    marginTop: 1,
    paddingLeft: 1,
    paddingRight: 1,
    width: "100%"
  }, zX.default.createElement(k, null, zX.default.createElement(O, {
    color: "permission",
    bold: true
  }, "Background Bash Shells")), B.length === 0 ? zX.default.createElement(k, {
    marginY: 1
  }, zX.default.createElement(O, null, "No background shells currently running")) : zX.default.createElement(zX.default.Fragment, null, zX.default.createElement(k, null, zX.default.createElement(O, {
    dimColor: true
  }, "Select a shell to view details")), zX.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1,
    marginBottom: 1
  }, zX.default.createElement(SA, {
    options: V,
    onChange: W,
    onFocus: I,
    onCancel: A
  })))), zX.default.createElement(k, {
    marginLeft: 2
  }, X.pending ? zX.default.createElement(O, {
    dimColor: true
  }, "Press ", X.keyName, " again to exit") : zX.default.createElement(O, {
    dimColor: true
  }, "↑/↓ to select · Enter to view · k to kill · Esc to close")));
}