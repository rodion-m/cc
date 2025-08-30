function qI9(A, B) {
  if (typeof A === "object" && A && "code" in A && A.code === "ENOENT") {
    x1(`Broken symlink or missing file encountered for settings.json at path: ${B}`);
  } else {
    w1(A instanceof Error ? A : new Error(String(A)));
  }
}