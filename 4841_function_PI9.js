function PI9(A) {
  let B = A.find(G => {
    if (G.type !== "user" || G.isMeta) {
      return false;
    }
    let Y = G.message?.content;
    if (typeof Y === "string") {
      return true;
    } else if (Array.isArray(Y)) {
      return Y.some(I => I.type === "text");
    }
    return false;
  });
  if (!B || B.type !== "user") {
    return "No prompt";
  }
  let Q = B.message?.content;
  let Z = "";
  if (typeof Q === "string") {
    Z = Q;
  } else if (Array.isArray(Q)) {
    Z = Q.find(Y => Y.type === "text")?.text || "No prompt";
  } else {
    Z = "No prompt";
  }
  Z = Z.replace(/\n/g, " ").trim();
  if (Z.length > 45) {
    Z = Z.slice(0, 45) + "...";
  }
  return Z;
}