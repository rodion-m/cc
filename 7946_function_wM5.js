async function wM5() {
  try {
    let {
      stdout: A
    } = await Q2("uname", ["-sr"], {
      preserveOutputOnError: false
    });
    return A.trim();
  } catch {
    return "unknown";
  }
}