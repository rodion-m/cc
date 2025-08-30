() => {
    if (!gZ1()) {
      return false;
    }
    if (JQ() !== "macos") {
      return false;
    }
    switch (dA.terminal) {
      case "vscode":
        return !HBB();
      case "cursor":
        return !VBB();
      case "windsurf":
        return !KBB();
      default:
        return false;
    }
  }