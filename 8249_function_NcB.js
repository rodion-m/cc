function NcB({
  apiKeyStatus: A,
  autoUpdaterResult: B,
  debug: Q,
  isAutoUpdating: Z,
  verbose: G,
  tokenUsage: Y,
  onAutoUpdaterResult: I,
  onChangeIsUpdating: W,
  ideSelection: J,
  ideInstallationStatus: X,
  checkpointingState: F,
  mcpClients: V,
  isInputWrapped: K = false
}) {
  let H = HcB(Y);
  let z = Tg1(V);
  let [{
    mainLoopModel: D
  }] = k9();
  let C = he();
  let {
    status: w,
    unifiedRateLimitFallbackAvailable: L
  } = C;
  let T = z !== "connected" || !J?.filePath && (!J?.text || !(J.lineCount > 0)) || Z || B?.status !== "success";
  let M = i40(C);
  let P = C.isUsingOverage;
  let _ = GI();
  let b = _ === "team" || _ === "enterprise";
  let j = K && !H && false;
  qcB.useEffect(() => {
    if (j) {
      J1("tengu_external_editor_hint_shown", {});
    }
  }, [j]);
  return kQ.createElement(iT0, null, kQ.createElement(k, {
    flexDirection: "column",
    alignItems: "flex-end"
  }, kQ.createElement(CcB, {
    ideSelection: J,
    mcpClients: V,
    ideInstallationStatus: X
  }), kQ.createElement(wcB, {
    mcpClients: V
  }), kQ.createElement(tR5, {
    checkpointingState: F
  }), P && !b && kQ.createElement(k, null, kQ.createElement(O, {
    dimColor: true
  }, "Extra usage")), M && kQ.createElement(k, null, kQ.createElement(O, {
    color: "warning"
  }, M)), !M && L && D === "opus" && w !== "allowed_warning" && kQ.createElement(k, null, kQ.createElement(O, {
    color: "warning"
  }, "Approaching Opus usage limit · /model to use best available model")), A === "invalid" && kQ.createElement(k, null, kQ.createElement(O, {
    color: "error"
  }, "Invalid API key · Run /login")), A === "missing" && kQ.createElement(k, null, kQ.createElement(O, {
    color: "error"
  }, "Missing API key · Run /login")), Q && kQ.createElement(k, null, kQ.createElement(O, {
    color: "warning"
  }, "Debug mode")), A !== "invalid" && A !== "missing" && G && kQ.createElement(k, null, kQ.createElement(O, {
    dimColor: true
  }, Y, " tokens")), kQ.createElement(KcB, {
    tokenUsage: Y
  }), T && kQ.createElement(FcB, {
    verbose: G,
    onAutoUpdaterResult: I,
    autoUpdaterResult: B,
    isUpdating: Z,
    onChangeIsUpdating: W,
    showSuccessMessage: !H
  }), j && kQ.createElement(k, null, kQ.createElement(O, {
    dimColor: true
  }, "ctrl-g to edit prompt in", " ", (() => {
    let u = process.env.EDITOR.trim().split(" ")[0];
    if (u) {
      return oR5(u);
    } else {
      return "editor";
    }
  })())), kQ.createElement($cB, null)));
}