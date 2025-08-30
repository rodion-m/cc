function yN2(A, B) {
  if (B) {
    if (!wY0(A)) {
      console.error(`Error: '${A}' is not a valid config key. Valid keys are: ${C81.join(", ")}`);
      process.exit(1);
    }
    return V0()[A];
  } else {
    if (!qY0(A)) {
      console.error(`Error: '${A}' is not a valid config key. Valid keys are: ${U81.join(", ")}`);
      process.exit(1);
    }
    return D9()[A];
  }
}