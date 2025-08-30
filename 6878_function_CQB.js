function CQB(A, B) {
  switch (A.name) {
    case yQ.name:
      {
        let {
          command: Q,
          sandbox: Z,
          timeout: G,
          description: Y,
          run_in_background: I
        } = yQ.inputSchema.parse(B);
        let W = Q.replace(`cd ${BA()} && `, "");
        W = W.replace(/\\\\;/g, "\\;");
        if (/^echo\s+["']?[^|&;><]*["']?$/i.test(W.trim())) {
          J1("tengu_bash_tool_simple_echo", {});
        }
        return {
          command: W,
          ...(G ? {
            timeout: G
          } : {}),
          ...(Z !== undefined ? {
            sandbox: Z
          } : {}),
          ...(Y ? {
            description: Y
          } : {}),
          ...(I ? {
            run_in_background: I
          } : {})
        };
      }
    case KI.name:
      {
        let Q = KI.inputSchema.parse(B);
        let {
          file_path: Z,
          edits: G
        } = Mz0({
          file_path: Q.file_path,
          edits: [{
            old_string: Q.old_string,
            new_string: Q.new_string,
            replace_all: Q.replace_all
          }]
        });
        return {
          replace_all: G[0].replace_all,
          file_path: Z,
          old_string: G[0].old_string,
          new_string: G[0].new_string
        };
      }
    case kw.name:
      {
        let Q = kw.inputSchema.parse(B);
        return Mz0(Q);
      }
    default:
      return B;
  }
}