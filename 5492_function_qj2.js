async function qj2(A) {
  let {
    code: B
  } = await Q2("/usr/libexec/PlistBuddy", ["-c", `Add :'Window Settings':'${A}':useOptionAsMetaKey bool true`, io()]);
  if (B !== 0) {
    let {
      code: Q
    } = await Q2("/usr/libexec/PlistBuddy", ["-c", `Set :'Window Settings':'${A}':useOptionAsMetaKey true`, io()]);
    if (Q !== 0) {
      w1(new Error(`Failed to enable Option as Meta key for Terminal.app profile: ${A}`));
      return false;
    }
  }
  return true;
}