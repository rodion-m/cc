function MO5({
  suggestions: A,
  width: B
}) {
  if (!A || A.length === 0) {
    return B9.default.createElement(k, {
      flexDirection: "row"
    }, B9.default.createElement(k, {
      justifyContent: "flex-end",
      minWidth: B
    }, B9.default.createElement(O, {
      dimColor: true
    }, "Suggestions ")), B9.default.createElement(O, null, "None"));
  }
  let Q = hi(A);
  let Z = NO5(A);
  let G = LO5(A);
  if (Q.length === 0 && Z.length === 0 && !G) {
    return B9.default.createElement(k, {
      flexDirection: "row"
    }, B9.default.createElement(k, {
      justifyContent: "flex-end",
      minWidth: B
    }, B9.default.createElement(O, {
      dimColor: true
    }, "Suggestion ")), B9.default.createElement(O, null, "None"));
  }
  return B9.default.createElement(k, {
    flexDirection: "column"
  }, B9.default.createElement(k, {
    flexDirection: "row"
  }, B9.default.createElement(k, {
    justifyContent: "flex-end",
    minWidth: B
  }, B9.default.createElement(O, {
    dimColor: true
  }, "Suggestions ")), B9.default.createElement(O, null, " ")), Q.length > 0 && B9.default.createElement(k, {
    flexDirection: "row"
  }, B9.default.createElement(k, {
    justifyContent: "flex-end",
    minWidth: B
  }, B9.default.createElement(O, {
    dimColor: true
  }, " Rules ")), B9.default.createElement(k, {
    flexDirection: "column"
  }, Q.map((Y, I) => B9.default.createElement(O, {
    key: I
  }, AA.bullet, " ", r6(Y))))), Z.length > 0 && B9.default.createElement(k, {
    flexDirection: "row"
  }, B9.default.createElement(k, {
    justifyContent: "flex-end",
    minWidth: B
  }, B9.default.createElement(O, {
    dimColor: true
  }, " Directories ")), B9.default.createElement(k, {
    flexDirection: "column"
  }, Z.map((Y, I) => B9.default.createElement(O, {
    key: I
  }, AA.bullet, " ", Y)))), G && B9.default.createElement(k, {
    flexDirection: "row"
  }, B9.default.createElement(k, {
    justifyContent: "flex-end",
    minWidth: B
  }, B9.default.createElement(O, {
    dimColor: true
  }, " Mode ")), B9.default.createElement(O, null, Ih(G))));
}