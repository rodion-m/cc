function iY0() {
  let {
    env: A
  } = dM2;
  let {
    TERM: B,
    TERM_PROGRAM: Q
  } = A;
  if (dM2.platform !== "win32") {
    return B !== "linux";
  }
  return Boolean(A.WT_SESSION) || Boolean(A.TERMINUS_SUBLIME) || A.ConEmuTask === "{cmd::Cmder}" || Q === "Terminus-Sublime" || Q === "vscode" || B === "xterm-256color" || B === "alacritty" || B === "rxvt-unicode" || B === "rxvt-unicode-256color" || A.TERMINAL_EMULATOR === "JetBrains-JediTerm";
}