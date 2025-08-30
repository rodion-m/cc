function dyB({
  commands: A,
  onClose: B
}) {
  let Q = `Learn more at: ${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.README_URL}`;
  let Z = A.filter(W => !W.isHidden).sort((W, J) => W.name.localeCompare(J.name));
  let [G, Y] = b2.useState(0);
  b2.useEffect(() => {
    let W = setTimeout(() => {
      if (G < 3) {
        Y(G + 1);
      }
    }, 250);
    return () => clearTimeout(W);
  }, [G]);
  s0((W, J) => {
    if (J.return || J.escape) {
      B();
    }
  });
  let I = I2(B);
  return b2.createElement(k, {
    flexDirection: "column",
    padding: 1
  }, b2.createElement(O, {
    bold: true,
    color: "claude"
  }, `Claude Code v${{
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION}`), b2.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, b2.createElement(O, null, "Always review Claude's responses, especially when running code. Claude has read access to files in the current directory and can run commands and edit files with your permission.")), G >= 1 && b2.createElement(k, {
    flexDirection: "column",
    marginTop: 1
  }, b2.createElement(O, {
    bold: true
  }, "Usage Modes:"), b2.createElement(O, null, "• REPL: ", b2.createElement(O, {
    bold: true
  }, "claude"), " (interactive session)"), b2.createElement(O, null, "• Non-interactive: ", b2.createElement(O, {
    bold: true
  }, "claude -p \"question\"")), b2.createElement(k, {
    marginTop: 1
  }, b2.createElement(O, null, "Run ", b2.createElement(O, {
    bold: true
  }, "claude -h"), " for all command line options"))), G >= 2 && b2.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, b2.createElement(O, {
    bold: true
  }, "Common Tasks:"), b2.createElement(O, null, "• Ask questions about your codebase", " ", b2.createElement(O, {
    color: "secondaryText"
  }, "> How does foo.py work?")), b2.createElement(O, null, "• Edit files", " ", b2.createElement(O, {
    color: "secondaryText"
  }, "> Update bar.ts to...")), b2.createElement(O, null, "• Fix errors ", b2.createElement(O, {
    color: "secondaryText"
  }, "> cargo build")), b2.createElement(O, null, "• Run commands ", b2.createElement(O, {
    color: "secondaryText"
  }, "> /help")), b2.createElement(O, null, "• Run bash commands ", b2.createElement(O, {
    color: "secondaryText"
  }, "> !ls"))), G >= 3 && b2.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, b2.createElement(O, {
    bold: true
  }, "Interactive Mode Commands:"), b2.createElement(k, {
    flexDirection: "column"
  }, Z.map((W, J) => b2.createElement(k, {
    key: J,
    marginLeft: 1
  }, b2.createElement(O, null, b2.createElement(O, {
    bold: true
  }, `/${W.name}`), ` - ${W.description}`))))), b2.createElement(k, {
    marginTop: 1
  }, b2.createElement(O, {
    color: "secondaryText"
  }, Q)), b2.createElement(k, {
    marginTop: 2
  }, I.pending ? b2.createElement(O, {
    dimColor: true
  }, "Press ", I.keyName, " again to exit") : b2.createElement(qv, null)));
}