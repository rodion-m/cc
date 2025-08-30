function OX5(A) {
  let B = A;
  let Q = B.match(/<analysis>([\s\S]*?)<\/analysis>/);
  if (Q) {
    let G = Q[1] || "";
    B = B.replace(/<analysis>[\s\S]*?<\/analysis>/, `Analysis:
${G.trim()}`);
  }
  let Z = B.match(/<summary>([\s\S]*?)<\/summary>/);
  if (Z) {
    let G = Z[1] || "";
    B = B.replace(/<summary>[\s\S]*?<\/summary>/, `Summary:
${G.trim()}`);
  }
  B = B.replace(/\n\n+/g, `

`);
  return B.trim();
}