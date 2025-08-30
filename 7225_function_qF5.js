async function qF5(A, B, Q) {
  let Z = Object.entries(A).map(([I, W]) => ({
    filename: I,
    ...W
  })).filter(I => !LF5(I.filename, B.agentId)).sort((I, W) => W.timestamp - I.timestamp).slice(0, Q);
  let G = await Promise.all(Z.map(async I => {
    let W = await iN0(I.filename, {
      ...B,
      fileReadingLimits: {
        maxTokens: EF5
      }
    }, "tengu_post_compact_file_restore_success", "tengu_post_compact_file_restore_error", "compact");
    if (W) {
      return l11(W);
    } else {
      return null;
    }
  }));
  let Y = 0;
  return G.filter(I => {
    if (I === null) {
      return false;
    }
    let W = f3(JSON.stringify(I));
    if (Y + W <= UF5) {
      Y += W;
      return true;
    }
    return false;
  });
}