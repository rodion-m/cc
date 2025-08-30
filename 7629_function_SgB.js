function SgB({
  selectedMatcher: A,
  selectedEvent: B,
  onDelete: Q,
  onCancel: Z
}) {
  return PZ.createElement(PZ.Fragment, null, PZ.createElement(k, {
    flexDirection: "column",
    borderStyle: "round",
    paddingLeft: 1,
    paddingRight: 1,
    borderColor: "error",
    gap: 1
  }, PZ.createElement(O, {
    bold: true,
    color: "error"
  }, "Delete matcher?"), PZ.createElement(k, {
    flexDirection: "column",
    marginX: 2
  }, PZ.createElement(O, {
    bold: true
  }, A), PZ.createElement(O, {
    color: "text"
  }, "Event: ", B)), PZ.createElement(O, null, "This matcher has no hooks configured. Delete it?"), PZ.createElement(SA, {
    onChange: G => G === "yes" ? Q() : Z(),
    onCancel: Z,
    options: [{
      label: "Yes",
      value: "yes"
    }, {
      label: "No",
      value: "no"
    }]
  })), PZ.createElement(k, {
    marginLeft: 3
  }, PZ.createElement(O, {
    dimColor: true
  }, "Enter to confirm · Esc to cancel")));
}