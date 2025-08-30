function Nd() {
  let A = dA.platform;
  let B = process.arch === "x64" ? "x64" : process.arch === "arm64" ? "arm64" : null;
  if (!B) {
    let Q = new Error(`Unsupported architecture: ${process.arch}`);
    zA(`Native installer does not support architecture: ${process.arch}`);
    throw Q;
  }
  if (A === "linux" && dA.isMuslEnvironment()) {
    return `linux-${B}-musl`;
  }
  return `${A}-${B}`;
}