function ZuB({
  content: A
}) {
  let B = T4(A, "local-command-stdout");
  let Q = T4(A, "local-command-stderr");
  if (!B && !Q) {
    return KD.createElement(jA, null, KD.createElement(O, {
      color: "secondaryText"
    }, XH));
  }
  let Z = [];
  if (B?.trim()) {
    Z.push(KD.createElement(jA, {
      key: "stdout"
    }, KD.createElement(O, {
      color: "text"
    }, B.trim())));
  }
  if (Q?.trim()) {
    Z.push(KD.createElement(jA, {
      key: "stderr"
    }, KD.createElement(O, {
      color: "error"
    }, Q.trim())));
  }
  return Z;
}