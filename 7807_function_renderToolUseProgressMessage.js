renderToolUseProgressMessage(A) {
    if (A.length === 0) {
      return null;
    }
    let B = A[A.length - 1];
    if (!B?.data) {
      return null;
    }
    let Q = B.data;
    switch (Q.type) {
      case "query_update":
        return VO.default.createElement(jA, null, VO.default.createElement(O, {
          dimColor: true
        }, "Searching: ", Q.query));
      case "search_results_received":
        return VO.default.createElement(jA, null, VO.default.createElement(O, {
          dimColor: true
        }, "Found ", Q.resultCount, " results for \"", Q.query, "\""));
      default:
        return null;
    }
  }