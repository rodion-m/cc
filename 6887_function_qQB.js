function qQB(A) {
  if (typeof A !== "string") {
    return A;
  }
  let B = A.replace(/num_files="\d+"/g, "num_files=\"[NUM]\"").replace(/duration_ms="\d+"/g, "duration_ms=\"[DURATION]\"").replace(/cost_usd="\d+"/g, "cost_usd=\"[COST]\"").replace(/\//g, NQB.sep).replaceAll(BA(), "[CWD]").replace(/Available commands:.+/, "Available commands: [COMMANDS]");
  if (B.includes("Files modified by user:")) {
    return "Files modified by user: [FILES]";
  }
  return B;
}