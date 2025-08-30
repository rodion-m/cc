() => {
    let A = Gd();
    if (!A) {
      return null;
    }
    let B = A.content.length;
    return R2.createElement(k, {
      flexDirection: "row",
      gap: 1
    }, R2.createElement(O, {
      color: "warning"
    }, AA.warning), R2.createElement(O, {
      color: "warning"
    }, "CLAUDE.md entries marked as IMPORTANT exceed", " ", u11, " chars (", B, " chars)", R2.createElement(O, {
      color: "secondaryText",
      dimColor: true
    }, " ", "• /memory to edit")));
  }