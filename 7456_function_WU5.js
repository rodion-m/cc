function WU5(A) {
  let [B] = l3.useState(() => vI(false));
  let [Q, Z] = l3.useState({
    ...IU5,
    useExistingKey: !!B,
    selectedApiKeyOption: B ? "existing" : EU() ? "oauth" : "new"
  });
  let G = pN2("tengu_gha_v1", false);
  I2();
  l3.default.useEffect(() => {
    J1("tengu_install_github_app_started", {});
  }, []);
  let Y = l3.useCallback(async () => {
    let _ = [];
    try {
      ff1("gh --version", {
        stdio: "ignore"
      });
    } catch {
      _.push({
        title: "GitHub CLI not found",
        message: "GitHub CLI (gh) does not appear to be installed or accessible.",
        instructions: ["Install GitHub CLI from https://cli.github.com/", "macOS: brew install gh", "Windows: winget install --id GitHub.cli", "Linux: See installation instructions at https://github.com/cli/cli#installation"]
      });
    }
    try {
      let l = ff1("gh auth status -a", {
        encoding: "utf8"
      }).match(/Token scopes:.*$/m);
      if (l) {
        let u = l[0];
        let o = [];
        if (!u.includes("repo")) {
          o.push("repo");
        }
        if (!u.includes("workflow")) {
          o.push("workflow");
        }
        if (o.length > 0) {
          Z(m => ({
            ...m,
            step: "error",
            error: `GitHub CLI is missing required permissions: ${o.join(", ")}.`,
            errorReason: "Missing required scopes",
            errorInstructions: [`Your GitHub CLI authentication is missing the "${o.join("\" and \"")}" scope${o.length > 1 ? "s" : ""} needed to manage GitHub Actions and secrets.`, "", "To fix this, run:", "  gh auth refresh -h github.com -s repo,workflow", "", "This will add the necessary permissions to manage workflows and secrets."]
          }));
          return;
        }
      }
    } catch {
      _.push({
        title: "GitHub CLI not authenticated",
        message: "GitHub CLI does not appear to be authenticated.",
        instructions: ["Run: gh auth login", "Follow the prompts to authenticate with GitHub", "Or set up authentication using environment variables or other methods"]
      });
    }
    let b = "";
    try {
      ff1("git rev-parse --is-inside-work-tree", {
        stdio: "ignore"
      });
      let l = ff1("git remote get-url origin", {
        encoding: "utf8"
      }).trim().match(/github\.com[:/]([^/]+\/[^/]+)(\.git)?$/);
      if (l) {
        b = l[1]?.replace(/\.git$/, "") || "";
      }
    } catch {}
    Z(j => ({
      ...j,
      warnings: _,
      currentRepo: b,
      selectedRepoName: b,
      step: _.length > 0 ? "warnings" : "choose-repo"
    }));
  }, []);
  l3.default.useEffect(() => {
    if (Q.step === "check-gh") {
      Y();
    }
  }, [Q.step, Y]);
  let I = l3.useCallback(async (_, b) => {
    Z(j => ({
      ...j,
      step: "creating",
      currentWorkflowInstallStep: 0
    }));
    try {
      await rxB(Q.selectedRepoName, _, b, () => {
        Z(j => ({
          ...j,
          currentWorkflowInstallStep: j.currentWorkflowInstallStep + 1
        }));
      }, Q.workflowAction === "skip", Q.selectedWorkflows, Q.authType, {
        useCurrentRepo: Q.useCurrentRepo,
        workflowExists: Q.workflowExists,
        secretExists: Q.secretExists
      }, G);
      Z(j => ({
        ...j,
        step: "success"
      }));
    } catch (j) {
      let l = j instanceof Error ? j.message : "Failed to set up GitHub Actions";
      if (l.includes("workflow file already exists")) {
        J1("tengu_install_github_app_error", {
          reason: "workflow_file_exists"
        });
        Z(u => ({
          ...u,
          step: "error",
          error: "A Claude workflow file already exists in this repository.",
          errorReason: "Workflow file conflict",
          errorInstructions: ["The file .github/workflows/claude.yml already exists", "You can either:", "  1. Delete the existing file and run this command again", "  2. Update the existing file manually using the template from:", `     ${GO}`]
        }));
      } else {
        J1("tengu_install_github_app_error", {
          reason: "setup_github_actions_failed"
        });
        Z(u => ({
          ...u,
          step: "error",
          error: l,
          errorReason: "GitHub Actions setup failed",
          errorInstructions: []
        }));
      }
    }
  }, [Q.selectedRepoName, Q.workflowAction, Q.selectedWorkflows, Q.useCurrentRepo, Q.workflowExists, Q.secretExists, Q.authType, G]);
  async function W() {
    await pU("https://github.com/apps/claude");
  }
  async function J(_) {
    try {
      let b = await Q2("gh", ["api", `repos/${_}`, "--jq", ".permissions.admin"]);
      if (b.code === 0) {
        return {
          hasAccess: b.stdout.trim() === "true"
        };
      }
      if (b.stderr.includes("404") || b.stderr.includes("Not Found")) {
        return {
          hasAccess: false,
          error: "repository_not_found"
        };
      }
      return {
        hasAccess: false
      };
    } catch {
      return {
        hasAccess: false
      };
    }
  }
  async function X(_) {
    return (await Q2("gh", ["api", `repos/${_}/contents/.github/workflows/claude.yml`, "--jq", ".sha"])).code === 0;
  }
  async function F() {
    let _ = await Q2("gh", ["secret", "list", "--app", "actions", "--repo", Q.selectedRepoName]);
    if (_.code === 0) {
      if (_.stdout.split(`
`).some(l => {
        return /^ANTHROPIC_API_KEY\s+/.test(l);
      })) {
        Z(l => ({
          ...l,
          secretExists: true,
          step: "check-existing-secret"
        }));
      } else if (B) {
        Z(l => ({
          ...l,
          apiKeyOrOAuthToken: B,
          useExistingKey: true
        }));
        await I(B, Q.secretName);
      } else {
        Z(l => ({
          ...l,
          step: "api-key"
        }));
      }
    } else if (B) {
      Z(b => ({
        ...b,
        apiKeyOrOAuthToken: B,
        useExistingKey: true
      }));
      await I(B, Q.secretName);
    } else {
      Z(b => ({
        ...b,
        step: "api-key"
      }));
    }
  }
  let V = async () => {
    if (Q.step === "warnings") {
      Z(_ => ({
        ..._,
        step: "install-app"
      }));
      setTimeout(() => {
        W();
      }, 0);
    } else if (Q.step === "choose-repo") {
      let _ = Q.useCurrentRepo ? Q.currentRepo : Q.selectedRepoName;
      if (!_.trim()) {
        return;
      }
      let b = [];
      if (_.includes("github.com")) {
        let u = _.match(/github\.com[:/]([^/]+\/[^/]+)(\.git)?$/);
        if (!u) {
          b.push({
            title: "Invalid GitHub URL format",
            message: "The repository URL format appears to be invalid.",
            instructions: ["Use format: owner/repo or https://github.com/owner/repo", "Example: anthropics/claude-cli"]
          });
        } else {
          _ = u[1]?.replace(/\.git$/, "") || "";
        }
      }
      if (!_.includes("/")) {
        b.push({
          title: "Repository format warning",
          message: "Repository should be in format \"owner/repo\"",
          instructions: ["Use format: owner/repo", "Example: anthropics/claude-cli"]
        });
      }
      let j = await J(_);
      if (j.error === "repository_not_found") {
        b.push({
          title: "Repository not found",
          message: `Repository ${_} was not found or you don't have access.`,
          instructions: [`Check that the repository name is correct: ${_}`, "Ensure you have access to this repository", "For private repositories, make sure your GitHub token has the \"repo\" scope", "You can add the repo scope with: gh auth refresh -h github.com -s repo,workflow"]
        });
      } else if (!j.hasAccess) {
        b.push({
          title: "Admin permissions required",
          message: `You might need admin permissions on ${_} to set up GitHub Actions.`,
          instructions: ["Repository admins can install GitHub Apps and set secrets", "Ask a repository admin to run this command if setup fails", "Alternatively, you can use the manual setup instructions"]
        });
      }
      let l = await X(_);
      if (b.length > 0) {
        let u = [...Q.warnings, ...b];
        Z(o => ({
          ...o,
          selectedRepoName: _,
          workflowExists: l,
          warnings: u,
          step: "warnings"
        }));
      } else {
        Z(u => ({
          ...u,
          selectedRepoName: _,
          workflowExists: l,
          step: "install-app"
        }));
        setTimeout(() => {
          W();
        }, 0);
      }
    } else if (Q.step === "install-app") {
      if (Q.workflowExists) {
        Z(_ => ({
          ..._,
          step: "check-existing-workflow"
        }));
      } else {
        Z(_ => ({
          ..._,
          step: "select-workflows"
        }));
      }
    } else if (Q.step === "check-existing-workflow") {
      return;
    } else if (Q.step === "select-workflows") {
      return;
    } else if (Q.step === "check-existing-secret") {
      if (Q.useExistingSecret) {
        await I(null, Q.secretName);
      } else {
        await I(Q.apiKeyOrOAuthToken, Q.secretName);
      }
    } else if (Q.step === "api-key") {
      if (Q.selectedApiKeyOption === "oauth") {
        return;
      }
      let _ = Q.selectedApiKeyOption === "existing" ? B : Q.apiKeyOrOAuthToken;
      if (!_) {
        J1("tengu_install_github_app_error", {
          reason: "api_key_missing"
        });
        Z(j => ({
          ...j,
          step: "error",
          error: "API key is required"
        }));
        return;
      }
      Z(j => ({
        ...j,
        apiKeyOrOAuthToken: _,
        useExistingKey: Q.selectedApiKeyOption === "existing"
      }));
      let b = await Q2("gh", ["secret", "list", "--app", "actions", "--repo", Q.selectedRepoName]);
      if (b.code === 0) {
        if (b.stdout.split(`
`).some(u => {
          return /^ANTHROPIC_API_KEY\s+/.test(u);
        })) {
          Z(u => ({
            ...u,
            secretExists: true,
            step: "check-existing-secret"
          }));
        } else {
          await I(_, Q.secretName);
        }
      } else {
        await I(_, Q.secretName);
      }
    }
  };
  let K = _ => {
    Z(b => ({
      ...b,
      selectedRepoName: _
    }));
  };
  let H = _ => {
    Z(b => ({
      ...b,
      apiKeyOrOAuthToken: _
    }));
  };
  let z = _ => {
    Z(b => ({
      ...b,
      selectedApiKeyOption: _
    }));
  };
  let D = l3.useCallback(() => {
    Z(_ => ({
      ..._,
      step: "oauth-flow"
    }));
  }, []);
  let C = l3.useCallback(_ => {
    Z(b => ({
      ...b,
      apiKeyOrOAuthToken: _,
      useExistingKey: false,
      secretName: "CLAUDE_CODE_OAUTH_TOKEN",
      authType: "oauth_token"
    }));
    I(_, "CLAUDE_CODE_OAUTH_TOKEN");
  }, [I]);
  let w = l3.useCallback(() => {
    Z(_ => ({
      ..._,
      step: "api-key"
    }));
  }, []);
  let L = _ => {
    if (_ && !/^[a-zA-Z0-9_]+$/.test(_)) {
      return;
    }
    Z(b => ({
      ...b,
      secretName: _
    }));
  };
  let N = _ => {
    Z(b => ({
      ...b,
      useCurrentRepo: _,
      selectedRepoName: _ ? b.currentRepo : ""
    }));
  };
  let T = _ => {
    Z(b => ({
      ...b,
      useExistingKey: _
    }));
  };
  let M = _ => {
    Z(b => ({
      ...b,
      useExistingSecret: _,
      secretName: _ ? "ANTHROPIC_API_KEY" : ""
    }));
  };
  let P = async _ => {
    if (_ === "exit") {
      A.onDone("Installation cancelled by user");
      return;
    }
    Z(b => ({
      ...b,
      workflowAction: _
    }));
    if (_ === "skip" || _ === "update") {
      if (B) {
        await F();
      } else {
        Z(b => ({
          ...b,
          step: "api-key"
        }));
      }
    }
  };
  s0(() => {
    if (Q.step === "success" || Q.step === "error") {
      if (Q.step === "success") {
        J1("tengu_install_github_app_completed", {});
      }
      A.onDone(Q.step === "success" ? "GitHub Actions setup complete!" : Q.error ? `Couldn't install GitHub App: ${Q.error}
For manual setup instructions, see: ${GO}` : `GitHub App installation failed
For manual setup instructions, see: ${GO}`);
    }
  });
  switch (Q.step) {
    case "check-gh":
      return l3.default.createElement(_xB, null);
    case "warnings":
      return l3.default.createElement(axB, {
        warnings: Q.warnings,
        onContinue: V
      });
    case "choose-repo":
      return l3.default.createElement(xxB, {
        currentRepo: Q.currentRepo,
        useCurrentRepo: Q.useCurrentRepo,
        repoUrl: Q.selectedRepoName,
        onRepoUrlChange: K,
        onToggleUseCurrentRepo: N,
        onSubmit: V
      });
    case "install-app":
      return l3.default.createElement(mxB, {
        repoUrl: Q.selectedRepoName,
        onSubmit: V
      });
    case "check-existing-workflow":
      return l3.default.createElement(nxB, {
        repoName: Q.selectedRepoName,
        onSelectAction: P
      });
    case "check-existing-secret":
      return l3.default.createElement(dxB, {
        useExistingSecret: Q.useExistingSecret,
        secretName: Q.secretName,
        onToggleUseExistingSecret: M,
        onSecretNameChange: L,
        onSubmit: V
      });
    case "api-key":
      return l3.default.createElement(cxB, {
        existingApiKey: B,
        useExistingKey: Q.useExistingKey,
        apiKeyOrOAuthToken: Q.apiKeyOrOAuthToken,
        onApiKeyChange: H,
        onToggleUseExistingKey: T,
        onSubmit: V,
        onCreateOAuthToken: EU() ? D : undefined,
        selectedOption: Q.selectedApiKeyOption,
        onSelectOption: z
      });
    case "creating":
      return l3.default.createElement(lxB, {
        currentWorkflowInstallStep: Q.currentWorkflowInstallStep,
        secretExists: Q.secretExists,
        useExistingSecret: Q.useExistingSecret,
        secretName: Q.secretName,
        skipWorkflow: Q.workflowAction === "skip",
        selectedWorkflows: Q.selectedWorkflows
      });
    case "success":
      return l3.default.createElement(pxB, {
        secretExists: Q.secretExists,
        useExistingSecret: Q.useExistingSecret,
        secretName: Q.secretName,
        skipWorkflow: Q.workflowAction === "skip"
      });
    case "error":
      return l3.default.createElement(ixB, {
        error: Q.error,
        errorReason: Q.errorReason,
        errorInstructions: Q.errorInstructions
      });
    case "select-workflows":
      return l3.default.createElement(sxB, {
        defaultSelections: Q.selectedWorkflows,
        onSubmit: _ => {
          Z(b => ({
            ...b,
            selectedWorkflows: _
          }));
          if (B) {
            F();
          } else {
            Z(b => ({
              ...b,
              step: "api-key"
            }));
          }
        }
      });
    case "oauth-flow":
      return l3.default.createElement(txB, {
        onSuccess: C,
        onCancel: w
      });
  }
}