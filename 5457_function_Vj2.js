function Vj2(A) {
  if (process.platform === "win32") {
    return A;
  }
  let Q = "__DOUBLE_BACKSLASH__";
  return A.replace(/\\\\/g, Q).replace(/\\(.)/g, "$1").replace(new RegExp(Q, "g"), "\\");
}