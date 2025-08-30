function BcB() {
  if (iL.isEnabled() && dA.terminal === "Apple_Terminal" && Oj2()) {
    return "option + ⏎ for newline";
  }
  if (iL.isEnabled() && Mj2()) {
    return "shift + ⏎ for newline";
  }
  if (Rj2()) {
    return "\\⏎ for newline";
  } else {
    return "backslash (\\) + return (⏎) for newline";
  }
}