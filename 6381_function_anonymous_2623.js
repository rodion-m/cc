(A, B, Q) => ({
  isError: A >= 2,
  message: A === 1 ? "Files differ" : undefined
})