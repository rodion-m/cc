NKB => {
  Object.defineProperty(NKB, "__esModule", {
    value: true
  });
  NKB.normalizeType = NKB.normalizeArch = undefined;
  var I05 = A => {
    switch (A) {
      case "arm":
        return "arm32";
      case "ppc":
        return "ppc32";
      case "x64":
        return "amd64";
      default:
        return A;
    }
  };
  NKB.normalizeArch = I05;
  var W05 = A => {
    switch (A) {
      case "sunos":
        return "solaris";
      case "win32":
        return "windows";
      default:
        return A;
    }
  };
  NKB.normalizeType = W05;
}