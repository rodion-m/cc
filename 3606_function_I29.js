function I29() {
  if ("FORCE_COLOR" in EG) {
    if (EG.FORCE_COLOR === "true") {
      return 1;
    }
    if (EG.FORCE_COLOR === "false") {
      return 0;
    }
    if (EG.FORCE_COLOR.length === 0) {
      return 1;
    } else {
      return Math.min(Number.parseInt(EG.FORCE_COLOR, 10), 3);
    }
  }
}