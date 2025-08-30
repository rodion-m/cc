function zL5({
  width: A = "auto",
  dividerChar: B,
  dividerColor: Q = "secondaryText",
  boxProps: Z
}) {
  return hd.default.createElement(k, {
    width: A,
    borderStyle: {
      topLeft: "",
      top: "",
      topRight: "",
      right: "",
      bottomRight: "",
      bottom: B || "─",
      bottomLeft: "",
      left: ""
    },
    borderColor: Q,
    flexGrow: 1,
    borderBottom: true,
    borderTop: false,
    borderLeft: false,
    borderRight: false,
    ...Z
  });
}