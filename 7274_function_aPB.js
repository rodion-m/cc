function aPB({
  messages: A,
  onDone: B
}) {
  let [Q, Z] = KE.useState("userInput");
  let [G, Y] = KE.useState(0);
  let [I, W] = KE.useState("");
  let [J, X] = KE.useState(null);
  let [F, V] = KE.useState(null);
  let [K, H] = KE.useState({
    isGit: false,
    gitState: null
  });
  let [z, D] = KE.useState(null);
  let C = CQ().columns - 4;
  KE.useEffect(() => {
    async function N() {
      let T = await wN();
      let M = null;
      if (T) {
        M = await lXA();
      }
      H({
        isGit: T,
        gitState: M
      });
    }
    N();
  }, []);
  let w = I2();
  let L = KE.useCallback(async () => {
    Z("submitting");
    V(null);
    X(null);
    let N = iPB();
    let T = {
      message_count: A.length,
      datetime: new Date().toISOString(),
      description: I,
      platform: dA.platform,
      gitRepo: K.isGit,
      terminal: dA.terminal,
      version: {
        ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
        PACKAGE_URL: "@anthropic-ai/claude-code",
        README_URL: "https://docs.anthropic.com/s/claude-code",
        VERSION: "1.0.98"
      }.VERSION,
      transcript: lI(A),
      errors: N,
      lastApiRequest: kt0()
    };
    let [M, P] = await Promise.all([oF5(T), rF5(I)]);
    D(P);
    if (M.success) {
      if (M.feedbackId) {
        X(M.feedbackId);
        J1("tengu_bug_report_submitted", {
          feedback_id: M.feedbackId
        });
      }
      Z("done");
    } else {
      if (M.isZdrOrg) {
        V("Feedback collection is not available for organizations with custom data retention policies.");
      } else {
        V("Could not submit feedback. Please try again later.");
      }
      Z("done");
    }
  }, [I, K.isGit, A]);
  s0((N, T) => {
    if (Q === "done") {
      if (T.return && z) {
        let M = sF5(J ?? "", z, I, iPB());
        pU(M);
      }
      if (F) {
        B("Error submitting bug report");
      } else {
        B("Bug report submitted");
      }
      return;
    }
    if (F) {
      B("Error submitting bug report");
      return;
    }
    if (T.escape) {
      B("Bug report cancelled");
      return;
    }
    if (Q === "consent" && (T.return || N === " ")) {
      L();
    }
  });
  return H2.createElement(H2.Fragment, null, H2.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    borderColor: "permission",
    paddingX: 1,
    paddingBottom: 1,
    gap: 1
  }, H2.createElement(O, {
    bold: true,
    color: "permission"
  }, "Submit Bug Report"), Q === "userInput" && H2.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, H2.createElement(O, null, "Describe the issue below:"), H2.createElement(g6, {
    value: I,
    onChange: W,
    columns: C,
    onSubmit: () => Z("consent"),
    onExitMessage: () => B("Bug report cancelled"),
    cursorOffset: G,
    onChangeCursorOffset: Y
  }), F && H2.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, H2.createElement(O, {
    color: "error"
  }, F), H2.createElement(O, {
    dimColor: true
  }, "Press any key to close"))), Q === "consent" && H2.createElement(k, {
    flexDirection: "column"
  }, H2.createElement(O, null, "This report will include:"), H2.createElement(k, {
    marginLeft: 2,
    flexDirection: "column"
  }, H2.createElement(O, null, "- Your bug description: ", H2.createElement(O, {
    dimColor: true
  }, I)), H2.createElement(O, null, "- Environment info:", " ", H2.createElement(O, {
    dimColor: true
  }, dA.platform, ", ", dA.terminal, ", v", {
    ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
    PACKAGE_URL: "@anthropic-ai/claude-code",
    README_URL: "https://docs.anthropic.com/s/claude-code",
    VERSION: "1.0.98"
  }.VERSION)), K.gitState && H2.createElement(O, null, "- Git repo metadata:", " ", H2.createElement(O, {
    dimColor: true
  }, K.gitState.branchName, K.gitState.commitHash ? `, ${K.gitState.commitHash.slice(0, 7)}` : "", K.gitState.remoteUrl ? ` @ ${K.gitState.remoteUrl}` : "", !K.gitState.isHeadOnRemote && ", not synced", !K.gitState.isClean && ", has local changes")), H2.createElement(O, null, "- Current session transcript")), H2.createElement(k, {
    marginTop: 1
  }, H2.createElement(O, {
    wrap: "wrap",
    dimColor: true
  }, "We will use your feedback to debug related issues or to improve", " ", "Claude Code's functionality (eg. to reduce the risk of bugs occurring in the future). Anthropic will not train generative models using feedback from Claude Code.")), H2.createElement(k, {
    marginTop: 1
  }, H2.createElement(O, null, "Press ", H2.createElement(O, {
    bold: true
  }, "Enter"), " to confirm and submit."))), Q === "submitting" && H2.createElement(k, {
    flexDirection: "row",
    gap: 1
  }, H2.createElement(O, null, "Submitting report…")), Q === "done" && H2.createElement(k, {
    flexDirection: "column"
  }, F ? H2.createElement(O, {
    color: "error"
  }, F) : H2.createElement(O, {
    color: "success"
  }, "Thank you for your report!"), J && H2.createElement(O, {
    dimColor: true
  }, "Feedback ID: ", J), H2.createElement(k, {
    marginTop: 1
  }, H2.createElement(O, null, "Press "), H2.createElement(O, {
    bold: true
  }, "Enter "), H2.createElement(O, null, "to also create a GitHub issue, or any other key to close.")))), H2.createElement(k, {
    marginLeft: 1
  }, H2.createElement(O, {
    dimColor: true
  }, w.pending ? H2.createElement(H2.Fragment, null, "Press ", w.keyName, " again to exit") : Q === "userInput" ? H2.createElement(H2.Fragment, null, "Enter to continue · Esc to cancel") : Q === "consent" ? H2.createElement(H2.Fragment, null, "Enter to submit · Esc to cancel") : null)));
}