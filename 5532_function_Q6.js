function $Q6({
  value: A,
  onChange: B,
  onSubmit: Q,
  error: Z
}) {
  return f9.createElement(k, {
    flexDirection: "column"
  }, f9.createElement(O, null, "Enter the path to the directory:"), f9.createElement(k, {
    borderColor: "secondaryBorder",
    borderDimColor: true,
    borderStyle: "round",
    marginY: 1,
    paddingLeft: 1
  }, f9.createElement(g6, {
    showCursor: true,
    placeholder: `Directory path${AA.ellipsis}`,
    value: A,
    onChange: B,
    onSubmit: Q,
    columns: 80,
    cursorOffset: A.length,
    onChangeCursorOffset: () => {}
  })), Z && f9.createElement(O, {
    color: "error"
  }, Z));
}