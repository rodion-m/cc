function tlB() {
  let A = V0();
  if (!A.env || Object.keys(A.env).length === 0) {
    return;
  }
  try {
    let B = $G("userSettings");
    let Q = B?.env || {};
    let Z = {
      ...A.env,
      ...Q
    };
    y4("userSettings", {
      ...B,
      env: Z
    });
    PA({
      ...V0(),
      env: {}
    });
    J1("tengu_migrate_globalconfig_env_success", {
      numEnvVars: Object.keys(A.env).length
    });
  } catch {
    J1("tengu_migrate_globalconfig_env_error", {});
  }
}