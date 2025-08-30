function cR5(A) {
  if (KA1(A)) {
    let B = A.indexOf(" ");
    if (B === -1) {
      return {
        commandName: A.slice(1),
        args: ""
      };
    }
    return {
      commandName: A.slice(1, B),
      args: A.slice(B + 1)
    };
  }
  return null;
}