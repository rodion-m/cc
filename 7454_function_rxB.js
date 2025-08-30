async function rxB(A, B, Q, Z, G = false, Y, I, W, J = false) {
  try {
    J1("tengu_setup_github_actions_started", {
      skip_workflow: G,
      has_api_key: !!B,
      using_default_secret_name: Q === "ANTHROPIC_API_KEY",
      selected_claude_workflow: Y.includes("claude"),
      selected_claude_review_workflow: Y.includes("claude-review"),
      ...W
    });
    let X = await Q2("gh", ["api", `repos/${A}`, "--jq", ".id"]);
    if (X.code !== 0) {
      J1("tengu_setup_github_actions_failed", {
        reason: "repo_not_found",
        exit_code: X.code,
        ...W
      });
      throw new Error(`Failed to access repository ${A}`);
    }
    let F = await Q2("gh", ["api", `repos/${A}`, "--jq", ".default_branch"]);
    if (F.code !== 0) {
      J1("tengu_setup_github_actions_failed", {
        reason: "failed_to_get_default_branch",
        exit_code: F.code,
        ...W
      });
      throw new Error(`Failed to get default branch: ${F.stderr}`);
    }
    let V = F.stdout.trim();
    let K = await Q2("gh", ["api", `repos/${A}/git/ref/heads/${V}`, "--jq", ".object.sha"]);
    if (K.code !== 0) {
      J1("tengu_setup_github_actions_failed", {
        reason: "failed_to_get_branch_sha",
        exit_code: K.code,
        ...W
      });
      throw new Error(`Failed to get branch SHA: ${K.stderr}`);
    }
    let H = K.stdout.trim();
    let z = null;
    if (!G) {
      Z();
      z = `add-claude-github-actions-${Date.now()}`;
      let D = await Q2("gh", ["api", "--method", "POST", `repos/${A}/git/refs`, "-f", `ref=refs/heads/${z}`, "-f", `sha=${H}`]);
      if (D.code !== 0) {
        J1("tengu_setup_github_actions_failed", {
          reason: "failed_to_create_branch",
          exit_code: D.code,
          ...W
        });
        throw new Error(`Failed to create branch: ${D.stderr}`);
      }
      Z();
      let C = [];
      if (Y.includes("claude")) {
        C.push({
          path: ".github/workflows/claude.yml",
          content: J ? gxB : bxB,
          message: "Claude PR Assistant workflow"
        });
      }
      if (Y.includes("claude-review")) {
        C.push({
          path: ".github/workflows/claude-code-review.yml",
          content: J ? uxB : hxB,
          message: "Claude Code Review workflow"
        });
      }
      for (let w of C) {
        await YU5(A, z, w.path, w.content, Q, w.message, W);
      }
    }
    Z();
    if (B) {
      let D = await Q2("gh", ["secret", "set", Q, "--body", B, "--repo", A]);
      if (D.code !== 0) {
        J1("tengu_setup_github_actions_failed", {
          reason: "failed_to_set_api_key_secret",
          exit_code: D.code,
          ...W
        });
        let C = `

Need help? Common issues:
• Permission denied → Run: gh auth refresh -h github.com -s repo
• Not authorized → Ensure you have admin access to the repository
• For manual setup → Visit: https://github.com/anthropics/claude-code-action`;
        throw new Error(`Failed to set API key secret: ${D.stderr || "Unknown error"}${C}`);
      }
    }
    if (!G && z) {
      Z();
      let D = `https://github.com/${A}/compare/${V}...${z}?quick_pull=1&title=${encodeURIComponent(vxB)}&body=${encodeURIComponent(fxB)}`;
      await pU(D);
    }
    J1("tengu_setup_github_actions_completed", {
      skip_workflow: G,
      has_api_key: !!B,
      auth_type: I,
      using_default_secret_name: Q === "ANTHROPIC_API_KEY",
      selected_claude_workflow: Y.includes("claude"),
      selected_claude_review_workflow: Y.includes("claude-review"),
      ...W
    });
    PA({
      ...V0(),
      githubActionSetupCount: (V0().githubActionSetupCount ?? 0) + 1
    });
  } catch (X) {
    if (!X || !(X instanceof Error) || !X.message.includes("Failed to")) {
      J1("tengu_setup_github_actions_failed", {
        reason: "unexpected_error",
        ...W
      });
    }
    if (X instanceof Error) {
      w1(X);
    }
    throw X;
  }
}