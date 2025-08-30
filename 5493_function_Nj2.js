async function Nj2(A) {
  let {
    code: B
  } = await Q2("/usr/libexec/PlistBuddy", ["-c", `Add :'Window Settings':'${A}':Bell bool false`, io()]);
  if (B !== 0) {
    let {
      code: Q
    } = await Q2("/usr/libexec/PlistBuddy", ["-c", `Set :'Window Settings':'${A}':Bell false`, io()]);
    if (Q !== 0) {
      w1(new Error(`Failed to disable audio bell for Terminal.app profile: ${A}`));
      return false;
    }
  }
  return true;
}