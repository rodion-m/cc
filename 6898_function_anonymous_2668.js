(A, B = {}) => {
  let Q = "]1337;File=inline=1";
  if (B.width) {
    Q += `;width=${B.width}`;
  }
  if (B.height) {
    Q += `;height=${B.height}`;
  }
  if (B.preserveAspectRatio === false) {
    Q += ";preserveAspectRatio=0";
  }
  return Q + ":" + A.toString("base64") + "";
}