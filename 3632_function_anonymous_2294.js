() => {
  return process.argv.includes("--debug") || process.argv.includes("-d") || Gs1() || process.argv.some(A => A.startsWith("--debug="));
}