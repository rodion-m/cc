function f1B(A) {
  let {
    command: B
  } = A;
  if ("sandbox" in A ? !!A.sandbox : false) {
    return {
      behavior: "allow",
      updatedInput: A
    };
  }
  if (wx(B).behavior !== "passthrough") {
    return {
      behavior: "passthrough",
      message: "Command is not read-only, requires further permission checks"
    };
  }
  if (DV(B).every(G => {
    if (wx(G).behavior !== "passthrough") {
      return false;
    }
    return sS6(G);
  })) {
    return {
      behavior: "allow",
      updatedInput: A
    };
  }
  return {
    behavior: "passthrough",
    message: "Command is not read-only, requires further permission checks"
  };
}