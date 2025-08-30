() => {
    let A = tT();
    return R2.createElement(k, {
      flexDirection: "row",
      marginTop: 1
    }, R2.createElement(O, {
      color: "warning"
    }, AA.warning), R2.createElement(O, {
      color: "warning"
    }, "Auth conflict: Using ", A.source, " instead of Claude account subscription token. Either unset ", A.source, ", or run `claude /logout`."));
  }