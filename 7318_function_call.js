async call(A, {
    messages: B,
    getToolPermissionContext: Q,
    options: {
      mainLoopModel: Z,
      tools: G
    }
  }) {
    let {
      messages: Y
    } = await Ev(B);
    let I = process.stdout.columns || 80;
    let W = await YSB(Y, Z, Q, G, I);
    return await Jd(eN0.createElement(ZSB, {
      data: W
    }));
  }