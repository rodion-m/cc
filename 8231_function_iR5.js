function iR5({
  mode: A,
  toolPermissionContext: B,
  showHint: Q,
  shellsSelected: Z = false
}) {
  let {
    shells: G
  } = _01();
  let Y = G.filter(X => X.status === "running").length;
  if (A === "memory") {
    return nQ.createElement(O, {
      color: "remember"
    }, "# to memorize");
  }
  if (A === "bash") {
    return nQ.createElement(O, {
      color: "bashBorder"
    }, "! for bash mode");
  }
  let I = B?.mode;
  let W = !br1(I);
  let J = Y > 0;
  if (W && J) {
    let X = V0().hasSeenTasksHint;
    return nQ.createElement(k, {
      gap: 1
    }, I && nQ.createElement(O, {
      color: uQ1(I),
      key: "mode-indicator"
    }, fr1(I), " ", $XA(I).toLowerCase()), nQ.createElement(O, {
      dimColor: true
    }, "·"), nQ.createElement(ZcB, {
      runningShellCount: Y,
      shellsSelected: Z,
      showHint: Q,
      hasSeenShellsHint: X
    }));
  }
  if (I && !br1(I)) {
    return nQ.createElement(O, {
      color: uQ1(I),
      key: "mode-active"
    }, fr1(I), " ", Ih(I).toLowerCase(), " on", nQ.createElement(O, {
      color: "secondaryText",
      dimColor: true
    }, " ", "(", WV.displayText, " to cycle)"));
  }
  if (J) {
    let X = V0().hasSeenTasksHint;
    return nQ.createElement(k, {
      gap: 1
    }, nQ.createElement(ZcB, {
      runningShellCount: Y,
      shellsSelected: Z,
      showHint: Q,
      hasSeenShellsHint: X
    }));
  }
  if (!Q) {
    return null;
  }
  return nQ.createElement(O, {
    dimColor: true
  }, "? for shortcuts");
}