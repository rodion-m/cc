() => {
  return process.argv.includes("--debug-to-stderr") || process.argv.includes("-d2e");
}