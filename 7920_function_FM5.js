function FM5({
  onDone: A
}) {
  let Q = g2().outputStyle ?? bW;
  s0((Z, G) => {
    if (G.escape) {
      J1("tengu_output_style_command_menu", {
        action: "cancel"
      });
      A(`Kept output style as ${o1.bold(Q)}`);
      return;
    }
  });
  return _S.createElement(qb1, {
    initialStyle: Q,
    onComplete: Z => {
      J1("tengu_output_style_command_menu", {
        action: Z,
        from_style: Q,
        to_style: Z
      });
      y4("localSettings", {
        outputStyle: Z
      });
      A(`Set output style to ${o1.bold(Z)}`);
    },
    onCancel: () => {
      A(`Kept output style as ${o1.bold(Q)}`);
    }
  });
}