function CcB({
  ideSelection: A,
  mcpClients: B,
  ideInstallationStatus: Q
}) {
  let Z = Tg1(B);
  let [G, Y] = Bb.useState(true);
  let [I, W] = Bb.useState(undefined);
  Bb.useEffect(() => {
    if (Z === "connected") {
      let D = setTimeout(() => {
        Y(false);
      }, 1000);
      return () => clearTimeout(D);
    } else if (Z === "disconnected") {
      Y(true);
    }
  }, [Z]);
  let [J, X] = Bb.useState(false);
  let F = Q ? lU(Q?.ideType) : false;
  Bb.useEffect(() => {
    if (Q?.error || F) {
      X(true);
      let D = setTimeout(() => {
        X(false);
      }, 5000);
      return () => clearTimeout(D);
    }
  }, [Q?.error, F]);
  let V = Z === "connected" && (A?.filePath || A?.text && A.lineCount > 0);
  let K = Z === "connected" && !V;
  let H = J && !F && !K && !V;
  let z = J && F && !K && !V;
  Bb.useEffect(() => {
    if (!sI() && Z === null && !DcB) {
      let D;
      uZ1(true).then(C => {
        if (C.length > 0) {
          let w = C[0]?.name;
          W(aR5(w));
          D = setTimeout(() => {
            W(undefined);
          }, 3000);
          DcB = true;
        }
      });
      return () => D && clearTimeout(D);
    }
  }, [Z]);
  if (Z !== null) {
    return N7.createElement(N7.Fragment, null, !H && Z === "disconnected" && N7.createElement(O, {
      color: "error",
      key: "ide-status"
    }, AA.circle, " IDE disconnected"), K && N7.createElement(O, {
      color: "ide",
      key: "ide-status"
    }, AA.circle, G && " IDE connected"), H && N7.createElement(O, {
      color: "error"
    }, "IDE extension install failed (see /status for info)"), z && N7.createElement(O, {
      color: "secondaryText"
    }, "IDE plugin not connected (see /status for info)"), V && A?.text && A.lineCount > 0 ? N7.createElement(O, {
      color: "ide",
      key: "selection-indicator"
    }, "⧉ ", A.lineCount, " ", A.lineCount === 1 ? "line" : "lines", " selected") : V && A?.filePath ? N7.createElement(O, {
      color: "ide",
      key: "selection-indicator"
    }, "⧉ In ", nR5(A.filePath)) : null);
  } else {
    return N7.createElement(N7.Fragment, null, I && !z && N7.createElement(O, {
      color: "text",
      key: "ide-command-hint"
    }, AA.circle, " /ide for ", N7.createElement(O, {
      color: "ide"
    }, I)), z && N7.createElement(O, {
      color: "secondaryText"
    }, "IDE plugin not connected (see /status for info)"));
  }
}