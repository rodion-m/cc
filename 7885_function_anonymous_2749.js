() => {
    let {
      source: A
    } = ZV(false);
    return R2.createElement(k, {
      flexDirection: "row",
      marginTop: 1
    }, R2.createElement(O, {
      color: "warning"
    }, AA.warning), R2.createElement(O, {
      color: "warning"
    }, "Auth conflict: Using ", A, " instead of Anthropic Console key. Either unset ", A, ", or run `claude /logout`."));
  }