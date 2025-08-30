async getLastLog(A) {
    let {
      messages: B
    } = await Lo1(A);
    if (B.size === 0) {
      return null;
    }
    let Z = Array.from(B.values()).sort((Y, I) => new Date(I.timestamp).getTime() - new Date(Y.timestamp).getTime())[0];
    if (!Z) {
      return null;
    }
    return HVA(B, Z);
  }