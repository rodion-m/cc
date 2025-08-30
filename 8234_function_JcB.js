function JcB({
  isUpdating: A,
  onChangeIsUpdating: B,
  onAutoUpdaterResult: Q,
  autoUpdaterResult: Z,
  showSuccessMessage: G,
  verbose: Y
}) {
  let [I, W] = Og1.useState({});
  let J = Mg1(Z?.version);
  let X = L5.useCallback(async () => {
    let F = V0();
    if (A) {
      return;
    }
    let V = {
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.VERSION;
    let K = await T_1();
    let H = Vo();
    W({
      global: V,
      latest: K
    });
    if (!H && V && K && !WcB.gte(V, K, {
      loose: true
    })) {
      let z = Date.now();
      B(true);
      UI1();
      let D = Cm();
      x1(`AutoUpdater: Detected installation type: ${D}`);
      if (D === "development") {
        x1("AutoUpdater: Cannot auto-update development build");
        B(false);
        return;
      }
      let C;
      let w;
      if (D === "npm-local") {
        x1("AutoUpdater: Using local update method");
        w = "local";
        C = await Yu();
      } else if (D === "npm-global") {
        x1("AutoUpdater: Using global update method");
        w = "global";
        C = await IG1();
      } else if (D === "native") {
        x1("AutoUpdater: Unexpected native installation in non-native updater");
        B(false);
        return;
      } else {
        x1("AutoUpdater: Unknown installation type, falling back to config");
        let L = F.installMethod === "local";
        w = L ? "local" : "global";
        if (L) {
          C = await Yu();
        } else {
          C = await IG1();
        }
      }
      B(false);
      if (C === "success") {
        J1("tengu_auto_updater_success", {
          fromVersion: V,
          toVersion: K,
          durationMs: Date.now() - z,
          wasMigrated: w === "local",
          installationType: D
        });
      } else {
        J1("tengu_auto_updater_fail", {
          fromVersion: V,
          attemptedVersion: K,
          status: C,
          durationMs: Date.now() - z,
          wasMigrated: w === "local",
          installationType: D
        });
      }
      Q({
        version: K,
        status: C
      });
    }
  }, [Q]);
  Og1.useEffect(() => {
    X();
  }, [X]);
  XF(X, 1800000);
  if (!Z?.version && (!I.global || !I.latest)) {
    return null;
  }
  if (!Z?.version && !A) {
    return null;
  }
  return L5.createElement(k, {
    flexDirection: "row",
    gap: 1
  }, Y && L5.createElement(O, {
    dimColor: true
  }, "globalVersion: ", I.global, " · latestVersion:", " ", I.latest), A ? L5.createElement(L5.Fragment, null, L5.createElement(k, null, L5.createElement(O, {
    color: "text",
    dimColor: true,
    wrap: "end"
  }, "Auto-updating…"))) : Z?.status === "success" && G && J && L5.createElement(O, {
    color: "success"
  }, "✓ Update installed · Restart to apply"), (Z?.status === "install_failed" || Z?.status === "no_permissions") && L5.createElement(O, {
    color: "error"
  }, "✗ Auto-update failed · Try ", L5.createElement(O, {
    bold: true
  }, "claude doctor"), !E_() && L5.createElement(L5.Fragment, null, " ", "or ", L5.createElement(O, {
    bold: true
  }, "npm i -g ", {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.PACKAGE_URL)), E_() && L5.createElement(L5.Fragment, null, " ", "or", " ", L5.createElement(O, {
    bold: true
  }, "cd ~/.claude/local && npm update ", {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.PACKAGE_URL))));
}