function ZH({
  code: A,
  language: B
}) {
  let Q = Hy1.useMemo(() => {
    let Z = ri(A);
    try {
      if (He.supportsLanguage(B)) {
        return He.highlight(Z, {
          language: B
        });
      } else {
        w1(new Error(`Language not supported while highlighting code, falling back to markdown: ${B}`));
        return He.highlight(Z, {
          language: "markdown"
        });
      }
    } catch (G) {
      if (G instanceof Error && G.message.includes("Unknown language")) {
        w1(new Error(`Language not supported while highlighting code, falling back to markdown: ${G}`));
        return He.highlight(Z, {
          language: "markdown"
        });
      }
    }
  }, [A, B]);
  return Hy1.default.createElement(O, null, Q);
}