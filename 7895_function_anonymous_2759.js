A => {
    let B = bY1(A.agentDefinitions);
    return R2.createElement(k, {
      flexDirection: "row"
    }, R2.createElement(O, {
      color: "warning"
    }, AA.warning), R2.createElement(O, {
      color: "warning"
    }, "Large cumulative agent descriptions will impact performance (~", lZ(B), " tokens >", " ", lZ(Xd), ")", R2.createElement(O, {
      color: "secondaryText",
      dimColor: true
    }, " ", "• /agents to manage")));
  }