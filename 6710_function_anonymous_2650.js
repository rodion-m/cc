() => {
  try {
    let A = a7("code --help");
    return Boolean(A && A.includes("Visual Studio Code"));
  } catch {
    return false;
  }
}