() => {
    let A = Zd();
    return R2.createElement(R2.Fragment, null, A.map(B => {
      let Q = B.path.startsWith(BA()) ? uL5(BA(), B.path) : B.path;
      return R2.createElement(k, {
        key: B.path,
        flexDirection: "row"
      }, R2.createElement(O, {
        color: "warning"
      }, AA.warning), R2.createElement(O, {
        color: "warning"
      }, "Large ", R2.createElement(O, {
        bold: true
      }, Q), " will impact performance (", lZ(B.content.length), " chars >", " ", lZ(GS), ")", R2.createElement(O, {
        color: "secondaryText",
        dimColor: true
      }, " ", "• /memory to edit")));
    }));
  }