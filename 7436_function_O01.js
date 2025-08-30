async function O01(A) {
  let B = V0();
  let Q = B.preferredNotifChannel;
  let Z = "none";
  if (B.customNotifyCommand) {
    await QU5(A, B.customNotifyCommand);
  }
  await w9B(A);
  switch (Q) {
    case "auto":
      if (dA.terminal === "Apple_Terminal") {
        if (await ZU5()) {
          eM0();
          Z = "terminal_bell";
        } else {
          Z = "no_method_available";
        }
      } else if (dA.terminal === "iTerm.app") {
        tM0(A);
        Z = "iterm2";
      } else if (dA.terminal === "kitty") {
        TxB(A);
        Z = "kitty";
      } else if (dA.terminal === "ghostty") {
        BU5(A);
        Z = "ghostty";
      } else {
        Z = "no_method_available";
      }
      break;
    case "iterm2":
      tM0(A);
      Z = "iterm2";
      break;
    case "terminal_bell":
      eM0();
      Z = "terminal_bell";
      break;
    case "iterm2_with_bell":
      tM0(A);
      eM0();
      Z = "iterm2_with_bell";
      break;
    case "kitty":
      TxB(A);
      Z = "kitty";
      break;
    case "notifications_disabled":
      Z = "disabled";
      break;
  }
  J1("tengu_notification_method_used", {
    configured_channel: Q,
    method_used: Z,
    term: dA.terminal
  });
}