async () => {
  if (!(await wN())) {
    return null;
  }
  try {
    let [A, B, Q, Z] = await Promise.all([Q2("git", ["branch", "--show-current"], {
      preserveOutputOnError: false
    }).then(({
      stdout: Y
    }) => Y.trim()), Q2("git", ["rev-parse", "--abbrev-ref", "origin/HEAD"], {
      preserveOutputOnError: false
    }).then(({
      stdout: Y
    }) => Y.replace("origin/", "").trim()), Q2("git", ["status", "--short"], {
      preserveOutputOnError: false
    }).then(({
      stdout: Y
    }) => Y.trim()), Q2("git", ["log", "--oneline", "-n", "5"], {
      preserveOutputOnError: false
    }).then(({
      stdout: Y
    }) => Y.trim())]);
    let G = Q.length > rPB ? `${Q.substring(0, rPB)}
... (truncated because it exceeds 40k characters. If you need more information, run "git status" using BashTool)` : Q;
    return `This is the git status at the start of the conversation. Note that this status is a snapshot in time, and will not update during the conversation.
Current branch: ${A}

Main branch (you will usually use this for PRs): ${B}

Status:
${G || "(clean)"}

Recent commits:
${Z}`;
  } catch (A) {
    w1(A instanceof Error ? A : new Error(String(A)));
    return null;
  }
}