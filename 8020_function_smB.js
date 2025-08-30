function smB({
  onChange: A,
  toolUseContext: B,
  filePath: Q,
  edits: Z,
  editMode: G
}) {
  let Y = xS.useRef(false);
  let [I, W] = xS.useState(false);
  let J = xS.useMemo(() => JO5().slice(0, 6), []);
  let X = xS.useMemo(() => `✻ [Claude Code] ${XO5(Q)} (${J}) ⧉`, [Q, J]);
  let F = xk1(B.options.mcpClients) && V0().diffTool === "auto" && !Q.endsWith(".ipynb");
  let V = bk1(B.options.mcpClients) ?? "IDE";
  async function K() {
    if (!F) {
      return;
    }
    try {
      J1("tengu_ext_will_show_diff", {});
      let {
        oldContent: H,
        newContent: z
      } = await VO5(Q, Z, B, X);
      if (Y.current) {
        return;
      }
      J1("tengu_ext_diff_accepted", {});
      let D = FO5(Q, H, z, G);
      if (D.length === 0) {
        J1("tengu_ext_diff_rejected", {});
        let C = JH(B.options.mcpClients);
        A({
          type: "reject"
        }, {
          file_path: Q,
          edits: Z
        });
        return;
      }
      A({
        type: "accept-once"
      }, {
        file_path: Q,
        edits: D
      });
    } catch (H) {
      w1(H);
      W(true);
    }
  }
  xS.useEffect(() => {
    K();
    return () => {
      Y.current = true;
    };
  }, []);
  return {
    closeTabInIDE() {
      let H = JH(B.options.mcpClients);
      if (!H) {
        return Promise.resolve();
      }
      return rmB(X, B, H);
    },
    showingDiffInIDE: F && !I,
    ideName: V,
    hasError: I
  };
}