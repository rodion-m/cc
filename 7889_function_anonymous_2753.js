A => {
    let {
      releaseNotes: B
    } = cf1(A.config.lastReleaseNotesSeen);
    return R2.createElement(k, {
      flexDirection: "column",
      marginTop: 1
    }, R2.createElement(O, {
      color: "secondaryText"
    }, "What's new:"), R2.createElement(k, {
      flexDirection: "column",
      marginLeft: 1
    }, B.map((Q, Z) => R2.createElement(O, {
      key: Z,
      color: "secondaryText"
    }, "• ", Q))));
  }