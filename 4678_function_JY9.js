function JY9(A, B) {
  if (A.catchall._def.typeName !== "ZodNever") {
    return C9(A.catchall._def, {
      ...B,
      currentPath: [...B.currentPath, "additionalProperties"]
    });
  }
  switch (A.unknownKeys) {
    case "passthrough":
      return B.allowedAdditionalProperties;
    case "strict":
      return B.rejectedAdditionalProperties;
    case "strip":
      if (B.removeAdditionalStrategy === "strict") {
        return B.allowedAdditionalProperties;
      } else {
        return B.rejectedAdditionalProperties;
      }
  }
}