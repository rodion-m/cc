async function LpB() {
  J1("tengu_update_check", {});
  console.log(`Current version: ${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION}`);
  console.log("Checking for updates...");
  x1("update: Starting update check");
  x1("update: Running diagnostic");
  let A = await me();
  x1(`update: Installation type: ${A.installationType}`);
  x1(`update: Config install method: ${A.configInstallMethod}`);
  if (A.multipleInstallations.length > 1) {
    console.log("");
    console.log(o1.yellow("Warning: Multiple installations found"));
    for (let W of A.multipleInstallations) {
      let J = A.installationType === W.type ? " (currently running)" : "";
      console.log(`- ${W.type} at ${W.path}${J}`);
    }
  }
  if (A.warnings.length > 0) {
    nG(`
`);
    for (let W of A.warnings) {
      x1(`update: Warning detected: ${W.issue}`);
      x1(`update: Showing warning: ${W.issue}`);
      nG(o1.yellow(`Warning: ${W.issue}
`));
      nG(o1.bold(`Fix: ${W.fix}
`));
    }
  }
  let B = V0();
  if (!B.installMethod) {
    console.log("");
    console.log("Updating configuration to track installation method...");
    let W = "unknown";
    switch (A.installationType) {
      case "npm-local":
        W = "local";
        break;
      case "native":
        W = "native";
        break;
      case "npm-global":
        W = "global";
        break;
      default:
        W = "unknown";
    }
    PA({
      ...B,
      installMethod: W
    });
    console.log(`Installation method set to: ${W}`);
  }
  if (A.installationType === "development") {
    console.log("");
    console.log(o1.yellow("Warning: Cannot update development build"));
    await t9(1);
  }
  if (B.installMethod && A.configInstallMethod !== "not set") {
    let {
      installationType: W,
      configInstallMethod: J
    } = A;
    let F = {
      "npm-local": "local",
      "npm-global": "global",
      native: "native",
      development: "development",
      unknown: "unknown"
    }[W] || W;
    if (F !== J && J !== "unknown") {
      console.log("");
      console.log(o1.yellow("Warning: Configuration mismatch"));
      console.log(`Config expects: ${J} installation`);
      console.log(`Currently running: ${W}`);
      console.log(o1.yellow(`Updating the ${W} installation you are currently using`));
      PA({
        ...B,
        installMethod: F
      });
      console.log(`Config updated to reflect current installation method: ${F}`);
    }
  }
  if (A.installationType === "native") {
    x1("update: Detected native installation, using native updater");
    try {
      let W = await Md();
      if (W.lockFailed) {
        console.log(o1.yellow("Another process is currently updating Claude. Please try again in a moment."));
        await t9(0);
      }
      if (!W.latestVersion) {
        console.error("Failed to check for updates");
        await t9(1);
      }
      if (W.latestVersion === {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION) {
        console.log(o1.green(`Claude Code is up to date (${{
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.VERSION})`));
      } else if (W.wasUpdated) {
        console.log(o1.green(`Successfully updated from ${{
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.VERSION} to version ${W.latestVersion}`));
      } else {
        console.log(o1.green(`Claude Code is up to date (${{
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.VERSION})`));
      }
      await t9(0);
    } catch (W) {
      console.error("Error: Failed to install native update");
      console.error(String(W));
      console.error("Try running \"claude doctor\" for diagnostics");
      await t9(1);
    }
  }
  UI1();
  x1("update: Checking npm registry for latest version");
  x1(`update: Package URL: ${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.PACKAGE_URL}`);
  let Q = `npm view ${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.PACKAGE_URL}@latest version`;
  x1(`update: Running: ${Q}`);
  let Z = await T_1();
  x1(`update: Latest version from npm: ${Z || "FAILED"}`);
  if (!Z) {
    x1("update: Failed to get latest version from npm registry");
    console.error(o1.red("Failed to check for updates"));
    console.error("Unable to fetch latest version from npm registry");
    console.error("");
    console.error("Possible causes:");
    console.error("  • Network connectivity issues");
    console.error("  • npm registry is unreachable");
    console.error("  • Corporate proxy/firewall blocking npm");
    if ({
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.PACKAGE_URL && !{
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.PACKAGE_URL.startsWith("@anthropic")) {
      console.error("  • Internal/development build not published to npm");
    }
    console.error("");
    console.error("Try:");
    console.error("  • Check your internet connection");
    console.error("  • Run with --debug flag for more details");
    console.error(`  • Manually check: npm view ${{
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.PACKAGE_URL || "@anthropic-ai/claude-cli"} version`);
    console.error("  • Check if you need to login: npm whoami");
    await t9(1);
  }
  if (Z === {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION) {
    console.log(o1.green(`Claude Code is up to date (${{
      ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
      PACKAGE_URL: "@anthropic-ai/claude-code",
      README_URL: "https://docs.anthropic.com/s/claude-code",
      VERSION: "1.0.98"
    }.VERSION})`));
    await t9(0);
  }
  console.log(`New version available: ${Z} (current: ${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION})`);
  console.log("Installing update...");
  let G = false;
  let Y = "";
  switch (A.installationType) {
    case "npm-local":
      G = true;
      Y = "local";
      break;
    case "npm-global":
      G = false;
      Y = "global";
      break;
    case "unknown":
      {
        let W = E_();
        G = W;
        Y = W ? "local" : "global";
        console.log(o1.yellow("Warning: Could not determine installation type"));
        console.log(`Attempting ${Y} update based on file detection...`);
        break;
      }
    default:
      console.error(`Error: Cannot update ${A.installationType} installation`);
      await t9(1);
  }
  console.log(`Using ${Y} installation update method...`);
  x1(`update: Update method determined: ${Y}`);
  x1(`update: useLocalUpdate: ${G}`);
  let I;
  if (G) {
    x1("update: Calling installOrUpdateClaudePackage() for local update");
    I = await Yu();
  } else {
    x1("update: Calling installGlobalPackage() for global update");
    I = await IG1();
  }
  x1(`update: Installation status: ${I}`);
  switch (I) {
    case "success":
      console.log(o1.green(`Successfully updated from ${{
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION} to version ${Z}`));
      break;
    case "no_permissions":
      console.error("Error: Insufficient permissions to install update");
      if (G) {
        console.error("Try manually updating with:");
        console.error(`  cd ~/.claude/local && npm update ${{
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.PACKAGE_URL}`);
      } else {
        console.error("Try running with sudo or fix npm permissions");
        console.error("Or consider migrating to a local installation with:");
        console.error("  claude migrate-installer");
      }
      await t9(1);
      break;
    case "install_failed":
      console.error("Error: Failed to install update");
      if (G) {
        console.error("Try manually updating with:");
        console.error(`  cd ~/.claude/local && npm update ${{
          ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
          PACKAGE_URL: "@anthropic-ai/claude-code",
          README_URL: "https://docs.anthropic.com/s/claude-code",
          VERSION: "1.0.98"
        }.PACKAGE_URL}`);
      } else {
        console.error("Or consider migrating to a local installation with:");
        console.error("  claude migrate-installer");
      }
      await t9(1);
      break;
    case "in_progress":
      console.error("Error: Another instance is currently performing an update");
      console.error("Please wait and try again later");
      await t9(1);
      break;
  }
  await t9(0);
}