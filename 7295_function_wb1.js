function wb1({
  onDone: A
}) {
  EF.default.useEffect(() => {
    J1("tengu_claude_md_includes_dialog_shown", {});
  }, []);
  function B(Z) {
    let G = D9();
    if (Z === "no") {
      J1("tengu_claude_md_external_includes_dialog_declined", {});
      u8({
        ...G,
        hasClaudeMdExternalIncludesApproved: false,
        hasClaudeMdExternalIncludesWarningShown: true
      });
    } else {
      J1("tengu_claude_md_external_includes_dialog_accepted", {});
      u8({
        ...G,
        hasClaudeMdExternalIncludesApproved: true,
        hasClaudeMdExternalIncludesWarningShown: true
      });
    }
    A();
  }
  let Q = I2();
  s0((Z, G) => {
    if (G.escape) {
      B("no");
      return;
    }
  });
  return EF.default.createElement(EF.default.Fragment, null, EF.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    padding: 1,
    borderStyle: "round",
    borderColor: "warning"
  }, EF.default.createElement(O, {
    bold: true,
    color: "warning"
  }, "Allow external CLAUDE.md file imports?"), EF.default.createElement(O, null, "This project's CLAUDE.md imports files outside the current working directory. Never allow this for third-party repositories."), EF.default.createElement(O, {
    dimColor: true
  }, "Important: Only use Claude Code with files you trust. Accessing untrusted files may pose security risks", " ", EF.default.createElement(D5, {
    url: "https://docs.anthropic.com/s/claude-code-security"
  }), " "), EF.default.createElement(SA, {
    options: [{
      label: "Yes, allow external imports",
      value: "yes"
    }, {
      label: "No, disable external imports",
      value: "no"
    }],
    onChange: Z => B(Z),
    onCancel: () => B("no")
  })), EF.default.createElement(k, {
    marginLeft: 3
  }, EF.default.createElement(O, {
    dimColor: true
  }, Q.pending ? EF.default.createElement(EF.default.Fragment, null, "Press ", Q.keyName, " again to exit") : EF.default.createElement(EF.default.Fragment, null, "Enter to confirm · Esc to disable external includes"))));
}