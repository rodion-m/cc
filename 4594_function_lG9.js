function lG9(A, B) {
  return Fh(A).filter(G => G.ruleValue.toolName === B).map(G => {
    if (G.ruleValue.ruleContent) {
      return G.ruleValue.ruleContent;
    }
    return B;
  });
}