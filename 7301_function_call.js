async call(A, {
    options: {
      mcpClients: B
    }
  }) {
    let Q = xk1(B);
    let Z = (await _W("tengu_auto_checkpointing")) && !I9(process.env.CLAUDE_CODE_DISABLE_AUTOCHECKPOINTING);
    return oN0.createElement(BSB, {
      onClose: A,
      isConnectedToIde: Q,
      isAutocheckpointingAvailable: Z
    });
  }