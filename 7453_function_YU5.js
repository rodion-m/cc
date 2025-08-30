async function YU5(A, B, Q, Z, G, Y, I) {
  let W = await Q2("gh", ["api", `repos/${A}/contents/${Q}`, "--jq", ".sha"]);
  let J = null;
  if (W.code === 0) {
    J = W.stdout.trim();
  }
  let X = Z;
  if (G === "CLAUDE_CODE_OAUTH_TOKEN") {
    X = Z.replace(/anthropic_api_key: \$\{\{ secrets\.ANTHROPIC_API_KEY \}\}/g, "claude_code_oauth_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}");
  } else if (G !== "ANTHROPIC_API_KEY") {
    X = Z.replace(/anthropic_api_key: \$\{\{ secrets\.ANTHROPIC_API_KEY \}\}/g, `anthropic_api_key: \${{ secrets.${G} }}`);
  }
  let F = Buffer.from(X).toString("base64");
  let V = ["api", "--method", "PUT", `repos/${A}/contents/${Q}`, "-f", `message=${J ? `"Update ${Y}"` : `"${Y}"`}`, "-f", `content=${F}`, "-f", `branch=${B}`];
  if (J) {
    V.push("-f", `sha=${J}`);
  }
  let K = await Q2("gh", V);
  if (K.code !== 0) {
    if (K.stderr.includes("422") && K.stderr.includes("sha")) {
      J1("tengu_setup_github_actions_failed", {
        reason: "failed_to_create_workflow_file",
        exit_code: K.code,
        ...I
      });
      throw new Error(`Failed to create workflow file ${Q}: A Claude workflow file already exists in this repository. Please remove it first or update it manually.`);
    }
    J1("tengu_setup_github_actions_failed", {
      reason: "failed_to_create_workflow_file",
      exit_code: K.code,
      ...I
    });
    let H = `

Need help? Common issues:
• Permission denied → Run: gh auth refresh -h github.com -s repo,workflow
• Not authorized → Ensure you have admin access to the repository
• For manual setup → Visit: https://github.com/anthropics/claude-code-action`;
    throw new Error(`Failed to create workflow file ${Q}: ${K.stderr}${H}`);
  }
}