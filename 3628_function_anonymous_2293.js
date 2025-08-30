A => {
  if (!A || A.trim() === "") {
    return null;
  }
  let B = A.split(",").map(Y => Y.trim()).filter(Boolean);
  if (B.length === 0) {
    return null;
  }
  let Q = B.some(Y => Y.startsWith("!"));
  let Z = B.some(Y => !Y.startsWith("!"));
  if (Q && Z) {
    return null;
  }
  let G = B.map(Y => Y.replace(/^!/, "").toLowerCase());
  return {
    include: Q ? [] : G,
    exclude: Q ? G : [],
    isExclusive: Q
  };
}