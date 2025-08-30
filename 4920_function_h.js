function $h(A) {
  if (A < 60000) {
    let G = (A / 1000).toFixed(1);
    return `${G.endsWith(".0") ? G.slice(0, -2) : G}s`;
  }
  let B = Math.floor(A / 3600000);
  let Q = Math.floor(A % 3600000 / 60000);
  let Z = (A % 60000 / 1000).toFixed(1);
  if (B > 0) {
    return `${B}h ${Q}m ${Z}s`;
  }
  if (Q > 0) {
    return `${Q}m ${Z}s`;
  }
  return `${Z}s`;
}