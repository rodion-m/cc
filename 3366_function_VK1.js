function VK1(A = {}) {
  let {
    env: B = process.env,
    platform: Q = process.platform
  } = A;
  if (Q !== "win32") {
    return "PATH";
  }
  return Object.keys(B).reverse().find(Z => Z.toUpperCase() === "PATH") || "Path";
}