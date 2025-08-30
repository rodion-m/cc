function TgB({
  selectedEvent: A,
  newMatcher: B,
  onChangeNewMatcher: Q,
  eventDescription: Z,
  matcherMetadata: G
}) {
  let [Y, I] = A6.useState(B.length);
  return A6.createElement(A6.Fragment, null, A6.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "success",
    gap: 1
  }, A6.createElement(O, {
    bold: true,
    color: "success"
  }, "Add new matcher for ", A), Z && A6.createElement(k, {
    marginBottom: 0.5
  }, A6.createElement(O, {
    dimColor: true
  }, Z)), A6.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, A6.createElement(O, null, "Possible matcher values for field ", G.fieldToMatch, ":"), A6.createElement(O, {
    dimColor: true
  }, G.values.join(", "))), A6.createElement(k, {
    flexDirection: "column"
  }, A6.createElement(O, null, "Tool matcher:"), A6.createElement(k, {
    borderStyle: "round",
    borderColor: "secondaryBorder",
    paddingLeft: 1,
    paddingRight: 1
  }, A6.createElement(g6, {
    value: B,
    onChange: Q,
    columns: 78,
    showCursor: true,
    cursorOffset: Y,
    onChangeCursorOffset: I
  }))), A6.createElement(k, {
    flexDirection: "column",
    gap: 1
  }, A6.createElement(O, {
    dimColor: true
  }, "Example Matchers:", `
`, "• Write (single tool)", `
`, "• Write|Edit|MultiEdit (multiple tools)", `
`, "• Web.* (regex pattern)"))), A6.createElement(k, {
    marginLeft: 3
  }, A6.createElement(O, {
    dimColor: true
  }, "Enter to confirm · Esc to cancel")));
}