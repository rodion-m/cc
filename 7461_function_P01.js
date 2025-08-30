function P01() {
  let [A, B] = vB.useState("intro");
  let [Q, Z] = vB.useState("");
  let [G, Y] = vB.useState("");
  I2(() => {
    $_("canceled", "user_exit");
    C5(1);
  });
  vB.useEffect(() => {
    $_("start");
  }, []);
  vB.useEffect(() => {
    let I = async () => {
      try {
        if (!jY0()) {
          Z("Local package creation failed");
          B("error");
          $_("failure", "environement_setup");
        }
        switch (await Yu()) {
          case "success":
            {
              B("success");
              $_("success");
              break;
            }
          case "in_progress":
            Z("Update already in progress");
            B("error");
            $_("failure", "in_progress");
            break;
          case "install_failed":
            Z(`Install of ${{
              ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
              PACKAGE_URL: "@anthropic-ai/claude-code",
              README_URL: "https://docs.anthropic.com/s/claude-code",
              VERSION: "1.0.98"
            }.PACKAGE_URL} failed`);
            B("error");
            $_("failure", "other_failure");
            break;
        }
      } catch (X) {
        Z(String(X));
        B("error");
        $_("failure", "unexpected_error");
      }
    };
    let W = async () => {
      try {
        let X = await rN2();
        Y(X);
        B("setup");
      } catch (X) {
        Z(String(X));
        B("error");
      }
    };
    let J = async () => {
      try {
        if (await oN2()) {
          B("uninstall-success");
        } else {
          B("uninstall-failed");
        }
      } catch (X) {
        Z(String(X));
        B("uninstall-failed");
      }
    };
    switch (A) {
      case "installing":
        I();
        break;
      case "setup-alias":
        W();
        break;
      case "uninstall":
        J();
        break;
      default:
        break;
    }
  }, [A]);
  if (A === "intro") {
    return vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, {
      bold: true
    }, "Claude Code Local Installer"), vB.default.createElement(k, {
      flexDirection: "column"
    }, vB.default.createElement(O, {
      color: "secondaryText"
    }, "This will install Claude Code to ~/.claude/local"), vB.default.createElement(O, {
      color: "secondaryText"
    }, "instead of using a global npm installation.")), vB.default.createElement(T01, {
      onPress: () => B("installing")
    }));
  }
  if (A === "installing") {
    return vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, {
      bold: true
    }, "Installing Claude Code locally..."), vB.default.createElement(k, {
      marginY: 1
    }, vB.default.createElement(c6, null), vB.default.createElement(O, null, " Installing to ", Eo)));
  }
  if (A === "success") {
    return vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, {
      bold: true,
      color: "success"
    }, "✓ Local installation successful!"), vB.default.createElement(k, {
      marginY: 1
    }, vB.default.createElement(O, null, "Next, let's add an alias for `claude`")), vB.default.createElement(T01, {
      onPress: () => B("setup-alias")
    }));
  }
  if (A === "setup-alias") {
    return vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, {
      bold: true
    }, "Setting up alias for claude..."), vB.default.createElement(k, {
      marginY: 1
    }, vB.default.createElement(c6, null), vB.default.createElement(O, null, " Configuring shell environment")));
  }
  if (A === "setup") {
    return vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, {
      bold: true
    }, "Alias setup complete"), vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, null, G), vB.default.createElement(k, {
      marginY: 1
    }, vB.default.createElement(O, null, "Next, we'll remove the globally installed npm package"))), vB.default.createElement(T01, {
      onPress: () => B("uninstall")
    }));
  }
  if (A === "uninstall") {
    return vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, {
      bold: true
    }, "Uninstalling global Claude Code..."), vB.default.createElement(k, {
      marginY: 1
    }, vB.default.createElement(c6, null), vB.default.createElement(O, null, " Removing global npm installation")));
  }
  if (A === "uninstall-success") {
    return vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, {
      bold: true,
      color: "success"
    }, "✓ Global installation removed successfully!"), vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, null, "Claude Code is now installed locally."), vB.default.createElement(O, null, "Please restart your shell, then run", " ", vB.default.createElement(O, {
      color: "claude"
    }, o1.bold("claude")), "."), vB.default.createElement(k, {
      flexDirection: "row",
      marginY: 1
    }, vB.default.createElement(c6, null), vB.default.createElement(O, null, " Happy Clauding!"))), vB.default.createElement(T01, {
      onPress: () => C5(0)
    }));
  }
  if (A === "uninstall-failed") {
    return vB.default.createElement(k, {
      flexDirection: "column",
      marginY: 1
    }, vB.default.createElement(O, {
      bold: true,
      color: "warning"
    }, "! Could not remove global installation"), vB.default.createElement(k, {
      marginY: 1
    }, vB.default.createElement(O, null, "The local installation is installed, but we couldn't remove the global npm package automatically.")), vB.default.createElement(k, {
      marginY: 1
    }, vB.default.createElement(O, null, "You can remove it manually later with:", `
`, o1.bold(`npm uninstall -g --force ${{
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.PACKAGE_URL}`))), vB.default.createElement(T01, {
      onPress: () => C5(0)
    }));
  }
  return vB.default.createElement(k, {
    flexDirection: "column",
    marginY: 1
  }, vB.default.createElement(O, {
    bold: true,
    color: "error"
  }, "✗ Installation failed"), vB.default.createElement(k, {
    marginY: 1
  }, vB.default.createElement(O, null, Q || "An unexpected error occurred during installation.")), vB.default.createElement(T01, {
    onPress: () => C5(1)
  }));
}