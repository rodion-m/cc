function Fz(A) {
  let B = M1();
  switch (A) {
    case "user":
      {
        let Q = NJ();
        let Z = B.existsSync(Q);
        return `${Q}${Z ? "" : " (file does not exist)"}`;
      }
    case "project":
      {
        let Q = cG9(BA(), ".mcp.json");
        let Z = B.existsSync(Q);
        return `${Q}${Z ? "" : " (file does not exist)"}`;
      }
    case "local":
      return `${NJ()} [project: ${BA()}]`;
    case "dynamic":
      return "Dynamically configured";
    default:
      return A;
  }
}