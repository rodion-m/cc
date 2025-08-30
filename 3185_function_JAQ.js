A => {
  let B;
  return A && (typeof FormData === "function" && A instanceof FormData || rH(A.append) && ((B = IX1(A)) === "formdata" || B === "object" && rH(A.toString) && A.toString() === "[object FormData]"));
}