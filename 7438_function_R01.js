function R01({
  model: A
}) {
  let B = I9(process.env.IS_DEMO) ? 29 : Math.max(GU5, BA().length + 12);
  let Q = vI(false);
  let {
    columns: Z
  } = CQ();
  let G = Z < B;
  let Y = Boolean(process.env.ANTHROPIC_API_KEY && CN2(process.env.ANTHROPIC_API_KEY));
  let I = I9(process.env.DISABLE_PROMPT_CACHING);
  let W = qA2(A);
  let J = null;
  let X = Boolean(Y || I || process.env.API_TIMEOUT_MS || process.env.MAX_THINKING_TOKENS || process.env.ANTHROPIC_BASE_URL);
  return T9.createElement(k, {
    flexDirection: "column"
  }, T9.createElement(k, {
    ...(G ? {} : {
      borderColor: "claude",
      borderStyle: "round"
    }),
    flexDirection: "column",
    gap: 1,
    paddingLeft: 1,
    width: B
  }, T9.createElement(O, null, T9.createElement(O, {
    color: "claude"
  }, "✻"), " Welcome to ", T9.createElement(O, {
    bold: true
  }, "Claude Code"), "!"), process.env.IS_DEMO ? null : T9.createElement(T9.Fragment, null, T9.createElement(k, {
    paddingLeft: 2,
    flexDirection: "column",
    gap: 1
  }, T9.createElement(O, {
    color: "secondaryText",
    italic: true
  }, "/help for help, /status for your current setup"), T9.createElement(O, {
    color: "secondaryText"
  }, "cwd: ", BA()), false, false), X && T9.createElement(k, {
    borderColor: "secondaryBorder",
    borderStyle: "single",
    borderBottom: false,
    borderLeft: false,
    borderRight: false,
    borderTop: true,
    flexDirection: "column",
    marginLeft: 2,
    marginRight: 1,
    paddingTop: 1
  }, T9.createElement(k, {
    marginBottom: 1
  }, T9.createElement(O, {
    color: "secondaryText"
  }, "Overrides (via env):")), Y && Q ? T9.createElement(O, {
    color: "secondaryText"
  }, "• API Key:", " ", T9.createElement(O, {
    bold: true
  }, Q.length < 25 ? `${Q.slice(0, 3)}…` : `sk-ant-…${Q.slice(-B + 25)}`)) : null, I ? T9.createElement(O, {
    color: "secondaryText"
  }, "• Prompt caching:", " ", T9.createElement(O, {
    color: "error",
    bold: true
  }, "off")) : null, process.env.API_TIMEOUT_MS ? T9.createElement(O, {
    color: "secondaryText"
  }, "• API timeout:", " ", T9.createElement(O, {
    bold: true
  }, process.env.API_TIMEOUT_MS, "ms")) : null, process.env.MAX_THINKING_TOKENS ? T9.createElement(O, {
    color: "secondaryText"
  }, "• Max thinking tokens:", " ", T9.createElement(O, {
    bold: true
  }, process.env.MAX_THINKING_TOKENS)) : null, process.env.ANTHROPIC_BASE_URL ? T9.createElement(O, {
    color: "secondaryText"
  }, "• API Base URL:", " ", T9.createElement(O, {
    bold: true
  }, process.env.ANTHROPIC_BASE_URL)) : null))));
}