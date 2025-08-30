function FBB(A) {
  let B = Ax6();
  if (B) {
    if (M1().existsSync(B)) {
      return B;
    }
  }
  switch (A) {
    case "vscode":
      return "code";
    case "cursor":
      return "cursor";
    case "windsurf":
      return "windsurf";
    default:
      break;
  }
  return null;
}