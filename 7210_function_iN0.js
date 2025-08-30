async function iN0(A, B, Q, Z, G, Y) {
  let {
    offset: I,
    limit: W
  } = Y ?? {};
  if (zC(A)) {
    return null;
  }
  try {
    let J = {
      file_path: A,
      offset: I,
      limit: W
    };
    async function X() {
      if (G === "compact") {
        return {
          type: "compact_file_reference",
          filename: A
        };
      }
      try {
        let V = {
          file_path: A,
          offset: I ?? 1,
          limit: mQ1
        };
        let K = await UM(m6.call(V, B));
        J1(Q, {});
        return {
          type: "new_file",
          filename: A,
          content: K.data,
          truncated: true
        };
      } catch {
        J1(Z, {});
        return null;
      }
    }
    let F = await m6.validateInput(J);
    if (!F.result) {
      if (F.meta?.fileSize) {
        return await X();
      }
      return null;
    }
    try {
      let V = await UM(m6.call(J, B));
      J1(Q, {});
      return {
        type: "new_file",
        filename: A,
        content: V.data
      };
    } catch (V) {
      if (V instanceof Uy1) {
        return await X();
      }
      throw V;
    }
  } catch {
    J1(Z, {});
    return null;
  }
}