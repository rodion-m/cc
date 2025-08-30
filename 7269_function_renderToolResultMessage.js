renderToolResultMessage({
    cell_id: A,
    new_source: B,
    language: Q,
    error: Z
  }) {
    if (Z) {
      return u3.createElement(jA, null, u3.createElement(O, {
        color: "error"
      }, Z));
    }
    return u3.createElement(jA, null, u3.createElement(k, {
      flexDirection: "column"
    }, u3.createElement(O, null, "Updated cell ", u3.createElement(O, {
      bold: true
    }, A), ":"), u3.createElement(k, {
      marginLeft: 2
    }, u3.createElement(ZH, {
      code: B,
      language: Q
    }))));
  }