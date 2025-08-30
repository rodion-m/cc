A => {
  if (A.length === 0 || A.includes(":") || A.includes("/") || A.includes("?") || A.includes("#") || Qe(A)) {
    return false;
  }
  if (A === "localhost") {
    return true;
  }
  if (A.startsWith("*.")) {
    let B = A.slice(2);
    return B.includes(".") && !B.startsWith(".") && !B.endsWith(".");
  }
  return A.includes(".") && !A.startsWith(".") && !A.endsWith(".");
}