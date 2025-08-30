function WM5({
  onDone: A
}) {
  let [{
    mainLoopModel: B
  }, Q] = k9();
  s0((Z, G) => {
    if (G.escape) {
      J1("tengu_model_command_menu", {
        action: "cancel"
      });
      let Y = B ?? Ms().label;
      A(`Kept model as ${o1.bold(Y)}`);
      return;
    }
  });
  return kS.createElement($b1, {
    initial: B,
    onSelect: Z => {
      J1("tengu_model_command_menu", {
        action: Z,
        from_model: B,
        to_model: Z
      });
      Q(G => ({
        ...G,
        mainLoopModel: Z
      }));
      A(`Set model to ${o1.bold(wg(Z))}`);
    }
  });
}