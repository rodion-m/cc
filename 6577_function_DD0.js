function DD0(A) {
  if (A instanceof Error) {
    if ("errors" in A && Array.isArray(A.errors)) {
      return A.errors.map(DD0).join(", ");
    } else if ("cause" in A && A.cause instanceof Error) {
      return `${A}: ${DD0(A.cause)}`;
    } else {
      return A.message;
    }
  } else {
    return `${A}`;
  }
}