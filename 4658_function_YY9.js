A => {
  if ("type" in A && A.type === "string") {
    return false;
  }
  return "allOf" in A;
}