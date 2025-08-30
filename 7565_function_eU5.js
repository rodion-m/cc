function eU5() {
  let A = V0();
  let B = A.editorMode || "normal";
  if (B === "emacs") {
    B = "normal";
  }
  let Q = B === "normal" ? "vim" : "normal";
  PA({
    ...A,
    editorMode: Q
  });
  J1("tengu_editor_mode_changed", {
    mode: Q,
    source: "command"
  });
  return Promise.resolve(`Editor mode set to ${Q}. ${Q === "vim" ? "Use Escape key to toggle between INSERT and NORMAL modes." : "Using standard (readline) keyboard bindings."}`);
}