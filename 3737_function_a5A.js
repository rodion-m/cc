([A]) => {
  let B = A.length;
  return Q => Q.length === B && Q !== "." && Q !== "..";
}