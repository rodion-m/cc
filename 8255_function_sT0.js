function sT0({
  suggestions: A,
  selectedSuggestion: B
}) {
  let {
    rows: Q
  } = CQ();
  let Z = Math.min(10, Math.max(1, Q - 3));
  let G = X => {
    return Math.max(...X.map(F => F.displayText.length)) + 5;
  };
  if (A.length === 0) {
    return null;
  }
  let Y = Math.max(0, Math.min(B - Math.floor(Z / 2), A.length - Z));
  let I = Math.min(Y + Z, A.length);
  let W = A.slice(Y, I);
  let J = G(W);
  return mV.createElement(k, {
    flexDirection: "column"
  }, W.map(X => mV.createElement(AT5, {
    key: X.id,
    item: X,
    maxColumnWidth: J,
    isSelected: X.id === A[B]?.id
  })));
}