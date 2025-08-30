renderToolResultMessage({
    plan: A
  }, B, {
    theme: Q
  }) {
    return MV.createElement(k, {
      flexDirection: "column",
      marginTop: 1
    }, MV.createElement(k, {
      flexDirection: "row"
    }, MV.createElement(O, {
      color: uQ1("plan")
    }, qM), MV.createElement(O, null, "User approved Claude's plan:")), MV.createElement(jA, null, MV.createElement(O, {
      color: "secondaryText"
    }, YX(A, Q))));
  }