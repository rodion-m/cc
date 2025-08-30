function GcB({
  exitMessage: A,
  vimMode: B,
  mode: Q,
  notification: Z,
  toolPermissionContext: G,
  suppressHint: Y,
  shellsSelected: I,
  isPasting: W
}) {
  if (A.show) {
    return nQ.createElement(O, {
      dimColor: true,
      key: "exit-message"
    }, "Press ", A.key, " again to exit");
  }
  if (W) {
    return nQ.createElement(O, {
      dimColor: true,
      key: "pasting-message"
    }, "Pasting text…");
  }
  if (Z.show && Z.content) {
    if ("jsx" in Z.content) {
      return nQ.createElement(k, {
        key: "notification-content",
        flexGrow: 1
      }, Z.content.jsx);
    } else {
      return nQ.createElement(O, {
        color: Z.content.color,
        dimColor: !Z.content.color,
        key: "notification"
      }, Z.content.text);
    }
  }
  let J = HA1() && B === "INSERT";
  return nQ.createElement(k, {
    justifyContent: "flex-start",
    gap: 1
  }, J ? nQ.createElement(O, {
    dimColor: true,
    key: "vim-insert"
  }, "-- INSERT --") : null, nQ.createElement(iR5, {
    mode: Q,
    toolPermissionContext: G,
    showHint: !Y && !J,
    shellsSelected: I
  }));
}