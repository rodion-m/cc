async call(A, B, Q) {
    Q = Q?.trim() || "";
    if (Bg1.includes(Q)) {
      J1("tengu_output_style_command_inline_help", {
        args: Q
      });
      return _S.createElement(HM5, {
        onDone: A
      });
    }
    if (Ag1.includes(Q)) {
      A("Run /output-style to open the output style selection menu, or /output-style [styleName] to set the output style.");
      return;
    }
    if (Q) {
      J1("tengu_output_style_command_inline", {
        args: Q
      });
      return _S.createElement(KM5, {
        args: Q,
        onDone: A
      });
    }
    return _S.createElement(FM5, {
      onDone: A
    });
  }