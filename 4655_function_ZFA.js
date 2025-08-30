function ZFA(A, B) {
  return {
    ...C9(A.innerType._def, B),
    default: A.defaultValue()
  };
}