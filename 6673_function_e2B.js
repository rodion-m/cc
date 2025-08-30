async function e2B(A, B) {
  let Q = M1();
  let Z = [];
  if (!kD0[A.toLowerCase()]) {
    J1("tengu_ext_jetbrains_extension_install_unknown_ide", {});
    throw new Error(`Unsupported IDE: ${A}`);
  }
  if (!Q.existsSync(B) || !Q.statSync(B).isDirectory()) {
    J1("tengu_ext_jetbrains_extension_install_source_missing", {});
    throw new Error("Plugin source missing");
  }
  let G = s2B(B);
  if (!G) {
    J1("tengu_ext_jetbrains_extension_install_error_reading_version", {});
    throw new Error("Error reading version from plugin");
  }
  let Y = t2B(A);
  if (Y.length === 0) {
    J1("tengu_ext_jetbrains_extension_install_no_plugin_directories", {});
    throw new Error(`Could not find plugin directories for ${A}`);
  }
  for (let I of Y) {
    try {
      let W = oZ.join(I, o2B);
      if (Q.existsSync(W)) {
        let J = s2B(W);
        if (!J) {
          Sk1(W);
          Pk1(B, W);
          Z.push(W);
        } else if (r2B.gt(G, J, {
          loose: true
        })) {
          Sk1(W);
          Pk1(B, W);
          Z.push(W);
        } else {
          Z.push(W);
        }
      } else {
        Sk1(W);
        Pk1(B, W);
        Z.push(W);
      }
    } catch (W) {}
  }
  if (!Z.length) {
    J1("tengu_ext_jetbrains_extension_install_error_installing", {});
    throw new Error("Could not write plugin to any of the directories");
  }
  return G;
}