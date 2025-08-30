async function QF5(A, B) {
  let Q = WF5(A);
  return (await Promise.all(Q.map(async G => {
    try {
      let {
        filename: Y,
        lineStart: I,
        lineEnd: W
      } = FF5(G);
      let J = P7(Y);
      if (zC(J)) {
        return null;
      }
      try {
        if (M1().statSync(J).isDirectory()) {
          try {
            let F = await UM(yQ.call({
              command: `ls ${J}`,
              description: `Lists files in ${J}`
            }, B));
            J1("tengu_at_mention_extracting_directory_success", {});
            return {
              type: "new_directory",
              path: J,
              content: F
            };
          } catch {
            return null;
          }
        }
      } catch {}
      return await iN0(J, B, "tengu_at_mention_extracting_filename_success", "tengu_at_mention_extracting_filename_error", "at-mention", {
        offset: I,
        limit: W && I ? W - I + 1 : undefined
      });
    } catch {
      J1("tengu_at_mention_extracting_filename_error", {});
    }
  }))).filter(Boolean);
}