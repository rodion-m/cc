function ZM5(A) {
  let B = A.find(G => G.type === "user");
  if (!B || B.type !== "user") {
    return "";
  }
  let Q = B.message?.content;
  let Z = "";
  if (typeof Q === "string") {
    Z = Q.trim();
  } else if (Array.isArray(Q)) {
    let G = Q.find(Y => Y.type === "text");
    if (G && "text" in G) {
      Z = G.text.trim();
    }
  }
  Z = Z.split(`
`)[0] || "";
  if (Z.length > 50) {
    Z = Z.substring(0, 50) + "...";
  }
  return Z;
}