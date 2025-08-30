function Ij6({
  onBackground: A
}) {
  s0((Q, Z) => {
    if (Q === "b" && Z.ctrl) {
      A();
    }
  });
  let B = dA.terminal === "tmux" ? "ctrl+b ctrl+b to run in background" : "ctrl+b to run in background";
  return g3.createElement(k, {
    paddingLeft: 5
  }, g3.createElement(O, {
    color: "secondaryText"
  }, B));
}