async call(A, B, Q) {
    Q = Q?.trim() || "";
    if (Bg1.includes(Q)) {
      J1("tengu_model_command_inline_help", {
        args: Q
      });
      return kS.createElement(XM5, {
        onDone: A
      });
    }
    if (Ag1.includes(Q)) {
      A("Run /model to open the model selection menu, or /model [modelName] to set the model.");
      return;
    }
    if (Q) {
      J1("tengu_model_command_inline", {
        args: Q
      });
      return kS.createElement(JM5, {
        args: Q,
        onDone: A
      });
    }
    return kS.createElement(WM5, {
      onDone: A
    });
  }