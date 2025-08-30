async function YF5(A) {
  return (await Promise.all(jx(A.readFileState).map(async Q => {
    let Z = A.readFileState.get(Q);
    if (!Z) {
      return null;
    }
    if (zC(Q)) {
      return null;
    }
    try {
      if (M1().statSync(Q).mtimeMs <= Z.timestamp) {
        return null;
      }
      let Y = {
        file_path: Q
      };
      if (!(await m6.validateInput(Y)).result) {
        return null;
      }
      let W = await UM(m6.call(Y, A));
      J1("tengu_watched_file_changed", {});
      if (Q === Dv(A.agentId)) {
        let J = ZS(A.agentId);
        return {
          type: "todo",
          content: J,
          itemCount: J.length,
          context: "file-watch"
        };
      }
      if (W.data.type === "text") {
        return {
          type: "edited_text_file",
          filename: Q,
          snippet: H0B(Z.content, W.data.file.content)
        };
      }
      return {
        type: "edited_image_file",
        filename: Q,
        content: W.data
      };
    } catch {
      J1("tengu_watched_file_stat_error", {});
      return null;
    }
  }))).filter(Q => Q !== null);
}