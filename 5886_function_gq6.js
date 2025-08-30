function gq6() {
  if (!((g2() || {}).includeCoAuthoredBy ?? true)) {
    return {
      commit: "",
      pr: ""
    };
  }
  let Q = `\uD83E\uDD16 Generated with [Claude Code](${Ur2})`;
  return {
    commit: `${Q}

   Co-Authored-By: Claude <noreply@anthropic.com>`,
    pr: Q
  };
}