fu0 => {
  Object.defineProperty(fu0, "__esModule", {
    value: true
  });
  function rIQ(A) {
    return A.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
  }
  fu0.escapeStringForRegex = rIQ;
}