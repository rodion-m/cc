function eq6(A, B, Q) {
  let Z = fr2(A);
  let G = Z.endsWith(".zshrc");
  let Y = Q ? oq6(Z) : !G ? "echo \"shopt -s expand_aliases\" >> \"$SNAPSHOT_FILE\"" : "";
  let I = tq6();
  return `SNAPSHOT_FILE=${l31.default.quote([B])}
      ${Q ? `source "${Z}" < /dev/null` : "# No user config file to source"}
      
      # First, create/clear the snapshot file
      echo "# Snapshot file" >| "$SNAPSHOT_FILE"
      
      # When this file is sourced, we first unalias to avoid conflicts
      # This is necessary because aliases get "frozen" inside function definitions at definition time,
      # which can cause unexpected behavior when functions use commands that conflict with aliases
      echo "# Unset all aliases to avoid conflicts with functions" >> "$SNAPSHOT_FILE"
      echo "unalias -a 2>/dev/null || true" >> "$SNAPSHOT_FILE"
      
      ${Y}
      
      ${I}
    `;
}