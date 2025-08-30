(A, B, Q) => ({
  isError: A !== 0,
  message: A !== 0 ? `Command failed with exit code ${A}` : undefined
})