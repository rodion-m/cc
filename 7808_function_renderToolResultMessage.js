renderToolResultMessage(A) {
    let {
      searchCount: B
    } = GL5(A.results);
    let Q = A.durationSeconds >= 1 ? `${Math.round(A.durationSeconds)}s` : `${Math.round(A.durationSeconds * 1000)}ms`;
    return VO.default.createElement(k, {
      justifyContent: "space-between",
      width: "100%"
    }, VO.default.createElement(jA, {
      height: 1
    }, VO.default.createElement(O, null, "Did ", B, " search", B !== 1 ? "es" : "", " in ", Q)));
  }