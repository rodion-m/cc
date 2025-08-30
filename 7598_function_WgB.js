function WgB({
  onExit: A,
  getToolPermissionContext: B,
  onRequestAddDirectory: Q,
  onRequestRemoveDirectory: Z
}) {
  let G = B();
  let Y = PH.useMemo(() => {
    return Array.from(G.additionalWorkingDirectories.keys()).map(J => ({
      path: J,
      isCurrent: false,
      isDeletable: true
    }));
  }, [G.additionalWorkingDirectories]);
  let I = IgB.useCallback(J => {
    if (J === "add-directory") {
      Q();
      return;
    }
    let X = Y.find(F => F.path === J);
    if (X && X.isDeletable) {
      Z(X.path);
    }
  }, [Y, Q, Z]);
  let W = PH.useMemo(() => {
    let J = Y.map(X => ({
      label: X.path,
      value: X.path
    }));
    J.push({
      label: `Add directory${AA.ellipsis}`,
      value: "add-directory"
    });
    return J;
  }, [Y]);
  return PH.createElement(k, {
    flexDirection: "column",
    marginBottom: 1
  }, PH.createElement(k, {
    flexDirection: "row",
    marginTop: 1,
    marginLeft: 2,
    gap: 1
  }, PH.createElement(O, null, `-  ${KQ()}`), PH.createElement(O, {
    dimColor: true
  }, "(Original working directory)")), PH.createElement(SA, {
    options: W,
    onChange: I,
    onCancel: () => A(),
    visibleOptionCount: Math.min(10, W.length)
  }));
}