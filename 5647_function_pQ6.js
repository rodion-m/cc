function pQ6(A) {
  if (typeof A !== "object" || A === null) {
    return "";
  }
  return `; props: [${Object.getOwnPropertyNames(A).map(Q => `"${Q}"`).join(", ")}]`;
}