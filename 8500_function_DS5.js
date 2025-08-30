function DS5({
  onDone: A,
  force: B,
  target: Q
}) {
  let [Z, G] = z4.useState({
    type: "checking"
  });
  z4.useEffect(() => {
    async function Y() {
      try {
        x1(`Install: Starting installation process (force=${B}, target=${Q})`);
        G({
          type: "cleaning-npm"
        });
        let {
          removed: I,
          errors: W
        } = await HS5();
        if (I > 0) {
          x1(`Cleaned up ${I} npm installation(s)`);
        }
        if (W.length > 0) {
          x1(`Cleanup warnings: ${W.join(", ")}`);
        }
        let J = zO0();
        if (J.length > 0) {
          x1(`Shell alias cleanup: ${J.join("; ")}`);
        }
        G({
          type: "installing",
          version: Q || "stable"
        });
        x1(`Install: Calling installLatest(force=true, target=${Q}, forceReinstall=${B})`);
        let F = await Md(true, Q, B);
        x1(`Install: installLatest returned version=${F.latestVersion}, wasUpdated=${F.wasUpdated}, lockFailed=${F.lockFailed}`);
        if (F.lockFailed) {
          throw new Error("Could not install - another process is currently installing Claude. Please try again in a moment.");
        }
        if (!F.latestVersion) {
          zA("Install: Failed to retrieve version information during install");
        }
        if (!F.wasUpdated) {
          x1("Install: Already up to date");
        }
        G({
          type: "setting-up"
        });
        let V = await Ld(true);
        x1(`Install: Setup launcher completed with ${V.length} messages`);
        if (V.length > 0) {
          V.forEach(K => x1(`Install: Setup message: ${K}`));
        }
        J1("tengu_claude_install_command", {
          has_version: F.latestVersion ? 1 : 0,
          forced: B ? 1 : 0
        });
        if (V.length > 0) {
          G({
            type: "set-up",
            messages: V
          });
          setTimeout(() => {
            G({
              type: "success",
              version: F.latestVersion || "current",
              setupMessages: V
            });
          }, 2000);
        } else {
          x1("Install: Shell PATH already configured");
          G({
            type: "success",
            version: F.latestVersion || "current"
          });
        }
      } catch (I) {
        zA(`Install command failed: ${I}`);
        G({
          type: "error",
          message: I instanceof Error ? I.message : String(I)
        });
      }
    }
    Y();
  }, [B, Q]);
  z4.useEffect(() => {
    if (Z.type === "success") {
      setTimeout(() => {
        A();
      }, 2000);
    } else if (Z.type === "error") {
      setTimeout(() => {
        A();
      }, 3000);
    }
  }, [Z, A]);
  return z4.default.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, Z.type === "checking" && z4.default.createElement(O, {
    color: "claude"
  }, "Checking installation status..."), Z.type === "cleaning-npm" && z4.default.createElement(O, {
    color: "warning"
  }, "Cleaning up old npm installations..."), Z.type === "installing" && z4.default.createElement(O, {
    color: "claude"
  }, "Installing Claude Code native build ", Z.version, "..."), Z.type === "setting-up" && z4.default.createElement(O, {
    color: "claude"
  }, "Setting up launcher and shell integration..."), Z.type === "set-up" && z4.default.createElement(MpB, {
    messages: Z.messages
  }), Z.type === "success" && z4.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, Z.setupMessages && z4.default.createElement(MpB, {
    messages: Z.setupMessages
  }), z4.default.createElement(k, null, z4.default.createElement(O, {
    color: "success"
  }, AA.tick, " "), z4.default.createElement(O, {
    color: "success",
    bold: true
  }, "Claude Code successfully installed!")), z4.default.createElement(k, {
    marginLeft: 2,
    flexDirection: "column",
    gap: 1
  }, Z.version !== "current" && z4.default.createElement(k, null, z4.default.createElement(O, {
    color: "secondaryText"
  }, "Version: "), z4.default.createElement(O, {
    color: "claude"
  }, Z.version)), z4.default.createElement(k, null, z4.default.createElement(O, {
    color: "secondaryText"
  }, "Location: "), z4.default.createElement(O, {
    color: "text"
  }, KS5()))), z4.default.createElement(k, {
    marginLeft: 2,
    flexDirection: "column",
    gap: 1
  }, z4.default.createElement(k, {
    marginTop: 1
  }, z4.default.createElement(O, {
    color: "secondaryText"
  }, "Next: Run "), z4.default.createElement(O, {
    color: "claude",
    bold: true
  }, "claude --help"), z4.default.createElement(O, {
    color: "secondaryText"
  }, " to get started")))), Z.type === "error" && z4.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, z4.default.createElement(k, null, z4.default.createElement(O, {
    color: "error"
  }, AA.cross, " "), z4.default.createElement(O, {
    color: "error"
  }, "Installation failed")), z4.default.createElement(O, {
    color: "error"
  }, Z.message), z4.default.createElement(k, {
    marginTop: 1
  }, z4.default.createElement(O, {
    color: "secondaryText"
  }, "Try running with --force to override checks"))));
}