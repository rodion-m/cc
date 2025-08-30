async function cO5(A) {
  if (dA.platform === "win32") {
    return [];
  }
  if (!(await wN())) {
    return [];
  }
  try {
    let B = "";
    let {
      stdout: Q
    } = await EdB("git log -n 1000 --pretty=format: --name-only --diff-filter=M --author=$(git config user.email) | sort | uniq -c | sort -nr | head -n 20", {
      cwd: BA(),
      encoding: "utf8"
    });
    B = `Files modified by user:
${Q}`;
    if (Q.split(`
`).length < 10) {
      let {
        stdout: I
      } = await EdB("git log -n 1000 --pretty=format: --name-only --diff-filter=M | sort | uniq -c | sort -nr | head -n 20", {
        cwd: BA(),
        encoding: "utf8"
      });
      B += `

Files modified by other users:
${I}`;
    }
    let G = (await mW({
      systemPrompt: ["You are an expert at analyzing git history. Given a list of files and their modification counts, return exactly five filenames that are frequently modified and represent core application logic (not auto-generated files, dependencies, or configuration). Make sure filenames are diverse, not all in the same folder, and are a mix of user and other users. Return only the filenames' basenames (without the path) separated by newlines with no explanation."],
      userPrompt: B,
      isNonInteractiveSession: A,
      promptCategory: "frequently_modified"
    })).message.content[0];
    if (!G || G.type !== "text") {
      return [];
    }
    let Y = G.text.trim().split(`
`);
    if (Y.length < 5) {
      return [];
    }
    return Y;
  } catch (B) {
    w1(B);
    return [];
  }
}