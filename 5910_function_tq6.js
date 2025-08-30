function tq6() {
  let A = process.env.PATH;
  if (JQ() === "windows") {
    try {
      A = nq6("echo $PATH", {
        encoding: "utf8"
      }).trim();
    } catch {}
  }
  let B = rq6();
  let Q = "";
  Q += `
      # Check for rg availability
      echo "# Check for rg availability" >> "$SNAPSHOT_FILE"
      echo "if ! command -v rg >/dev/null 2>&1; then" >> "$SNAPSHOT_FILE"
      echo '  alias rg='"'${B.replace(/'/g, "'\\''")}'" >> "$SNAPSHOT_FILE"
      echo "fi" >> "$SNAPSHOT_FILE"
      
      # Add PATH to the file
      echo "export PATH=${l31.default.quote([A || ""])}" >> "$SNAPSHOT_FILE"
  `;
  return Q;
}