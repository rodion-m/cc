get isEmoji() {
    return !!this._def.checks.find(A => A.kind === "emoji");
  }