() => {
  if (process.env.CLAUDE_CODE_GIT_BASH_PATH) {
    if (yr1(process.env.CLAUDE_CODE_GIT_BASH_PATH)) {
      return process.env.CLAUDE_CODE_GIT_BASH_PATH;
    }
    console.error(`Claude Code was unable to find CLAUDE_CODE_GIT_BASH_PATH path "${process.env.CLAUDE_CODE_GIT_BASH_PATH}"`);
    process.exit(1);
  }
  let A = LZ9("git");
  if (A) {
    let B = YXA.join(A, "..", "..", "bin", "bash.exe");
    if (yr1(B)) {
      return B;
    }
  }
  console.error("Claude Code on Windows requires git-bash (https://git-scm.com/downloads/win). If installed but not in PATH, set environment variable pointing to your bash.exe, similar to: CLAUDE_CODE_GIT_BASH_PATH=C:\\Program Files\\Git\\bin\\bash.exe");
  process.exit(1);
}