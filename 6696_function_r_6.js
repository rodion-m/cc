async function r_6(A) {
  try {
    let B = await t_6(A);
    J1("tengu_ext_installed", {});
    let Q = V0();
    if (!Q.diffTool) {
      PA({
        ...Q,
        diffTool: "auto"
      });
    }
    return {
      installed: true,
      error: null,
      installedVersion: B,
      ideType: A
    };
  } catch (B) {
    J1("tengu_ext_install_error", {});
    let Q = B instanceof Error ? B.message : String(B);
    w1(B);
    return {
      installed: false,
      error: Q,
      installedVersion: null,
      ideType: A
    };
  }
}