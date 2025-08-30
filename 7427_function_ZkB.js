function ZkB({
  onSuccess: A
}) {
  let [B, Q] = AJ.useState(null);
  let [Z, G] = AJ.useState(true);
  let Y = D01(1000) && Z;
  AJ.useEffect(() => {
    async function I() {
      let W = await mD5();
      Q(W);
      G(false);
    }
    I();
  }, []);
  AJ.useEffect(() => {
    if (B?.success) {
      A();
    } else if (B && !B.success) {
      let I = setTimeout(() => process.exit(1), 100);
      return () => clearTimeout(I);
    }
  }, [B, A]);
  return AJ.default.createElement(k, {
    flexDirection: "column",
    gap: 1,
    paddingLeft: 1
  }, Z && Y ? AJ.default.createElement(k, {
    paddingLeft: 1
  }, AJ.default.createElement(c6, null), AJ.default.createElement(O, null, "Checking connectivity...")) : !B?.success && !Z && AJ.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, AJ.default.createElement(O, {
    color: "error"
  }, "Unable to connect to Anthropic services"), AJ.default.createElement(O, {
    color: "error"
  }, B?.error), AJ.default.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, AJ.default.createElement(O, null, "Please check your internet connection and network settings."), AJ.default.createElement(O, null, "Note: Claude Code might not be available in your country. Check supported countries at", " ", AJ.default.createElement(O, {
    color: "suggestion"
  }, "https://anthropic.com/supported-countries")))));
}