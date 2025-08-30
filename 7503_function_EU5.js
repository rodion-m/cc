function EU5({
  type: A
}) {
  switch (A) {
    case "check":
      return _9.createElement(O, {
        color: "success"
      }, AA.tick);
    case "error":
      return _9.createElement(O, {
        color: "error"
      }, AA.warning);
    case "info":
      return _9.createElement(O, {
        color: "secondaryText"
      }, "L");
  }
}