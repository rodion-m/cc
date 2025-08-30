A => {
  return JSON.stringify(A, null, 2).replace(/"([^"]+)":/g, "$1:");
}