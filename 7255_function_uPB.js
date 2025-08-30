function uPB({
  notebook_path: A,
  cell_id: B,
  new_source: Q,
  cell_type: Z,
  edit_mode: G = "replace",
  verbose: Y
}) {
  let I = G === "delete" ? "delete" : `${G} cell in`;
  return tI.createElement(jA, null, tI.createElement(k, {
    flexDirection: "column"
  }, tI.createElement(k, {
    flexDirection: "row"
  }, tI.createElement(O, {
    color: "error"
  }, "User rejected ", I, " "), tI.createElement(O, {
    bold: true,
    color: "error"
  }, Y ? A : pF5(BA(), A)), tI.createElement(O, {
    color: "error"
  }, " at cell ", B)), G !== "delete" && tI.createElement(k, {
    marginTop: 1,
    flexDirection: "column"
  }, tI.createElement(O, {
    dimColor: true
  }, tI.createElement(ZH, {
    code: Q,
    language: Z === "markdown" ? "markdown" : "python"
  })))));
}