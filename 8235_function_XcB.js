function XcB({
  isUpdating: A,
  onChangeIsUpdating: B,
  onAutoUpdaterResult: Q,
  autoUpdaterResult: Z,
  showSuccessMessage: G,
  verbose: Y
}) {
  let [I, W] = Rg1.useState({});
  let J = Mg1(Z?.version);
  let X = QW.useRef(false);
  let F = QW.useCallback(async () => {
    if (A || Vo()) {
      return;
    }
    B(true);
    try {
      let V = await Md();
      let K = {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION;
      if (V.lockFailed) {
        return;
      }
      W({
        current: K,
        latest: V.latestVersion
      });
      if (V.wasUpdated) {
        J1("tengu_native_auto_updater_success", {});
        Q({
          version: V.latestVersion,
          status: "success"
        });
      }
    } catch (V) {
      w1(V instanceof Error ? V : new Error(String(V)));
      J1("tengu_native_auto_updater_fail", {});
      Q({
        version: null,
        status: "install_failed"
      });
    } finally {
      B(false);
    }
  }, [A, B, Q]);
  Rg1.useEffect(() => {
    if (!X.current) {
      X.current = true;
      F();
    }
  });
  XF(F, 1800000);
  if (!Z?.version && (!I.current || !I.latest)) {
    return null;
  }
  if (!Z?.version && !A) {
    return null;
  }
  return QW.createElement(k, {
    flexDirection: "row",
    gap: 1
  }, Y && QW.createElement(O, {
    dimColor: true
  }, "current: ", I.current, " · latest: ", I.latest), A ? QW.createElement(k, null, QW.createElement(O, {
    color: "secondaryText",
    dimColor: true,
    wrap: "end"
  }, "Checking for updates")) : Z?.status === "success" && G && J && QW.createElement(O, {
    color: "success"
  }, "✓ Update installed · Restart to update"), Z?.status === "install_failed" && QW.createElement(O, {
    color: "error"
  }, "✗ Auto-update failed · Try ", QW.createElement(O, {
    bold: true
  }, "/status")));
}