(A, B = {}) => {
  let Q = `${k81}1337;File=inline=1`;
  if (B.width) {
    Q += `;width=${B.width}`;
  }
  if (B.height) {
    Q += `;height=${B.height}`;
  }
  if (B.preserveAspectRatio === false) {
    Q += ";preserveAspectRatio=0";
  }
  return Q + ":" + Buffer.from(A).toString("base64") + No;
}