function Zu() {
  let A = process.env.ZDOTDIR || tM1();
  return {
    zsh: PY0(A, ".zshrc"),
    bash: PY0(tM1(), ".bashrc"),
    fish: PY0(tM1(), ".config/fish/config.fish")
  };
}