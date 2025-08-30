async call(A, B) {
    let Q = i2();
    let Z = ZS(Q);
    if (Z.length === 0) {
      return "No todos currently tracked";
    }
    let G = Od.default.createElement(k, {
      flexDirection: "column"
    }, Od.default.createElement(O, null, Od.default.createElement(O, {
      bold: true
    }, Z.length, " ", Z.length === 1 ? "todo" : "todos"), Od.default.createElement(O, null, ":")), Od.default.createElement(k, {
      marginTop: 1
    }, Od.default.createElement(Pb1, {
      todos: Z
    })));
    return Jd(G);
  }