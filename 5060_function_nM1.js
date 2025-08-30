function nM1() {
  if (I9(process.env.DISABLE_COST_WARNINGS)) {
    return false;
  }
  if (o2()) {
    return false;
  }
  let B = tT();
  let Q = vI(false) !== null;
  if (!B.hasToken && !Q) {
    return false;
  }
  let Z = V0();
  let G = Z.oauthAccount?.organizationRole;
  let Y = Z.oauthAccount?.workspaceRole;
  if (!G || !Y) {
    return true;
  }
  return ["admin", "billing"].includes(G) || ["workspace_admin", "workspace_billing"].includes(Y);
}