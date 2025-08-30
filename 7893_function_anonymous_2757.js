() => {
    if (s61() === "active") {
      return R2.createElement(k, {
        flexDirection: "column",
        marginTop: 1
      }, R2.createElement(O, {
        bold: true
      }, "Your default model is now Opus Plan Mode (Opus 4.1 in plan mode, else Sonnet 4) • Activate plan mode by pressing", " ", WV.displayText, " twice • /model to switch"));
    }
    return R2.createElement(k, {
      flexDirection: "column",
      marginTop: 1
    }, R2.createElement(O, {
      bold: true
    }, "Opus Plan Mode (Opus 4.1 in plan mode, else Sonnet 4) is now available in /model • Activate plan mode by pressing", " ", WV.displayText, " twice"));
  }