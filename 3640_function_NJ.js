function NJ() {
  if (M1().existsSync(Is1(iB(), ".config.json"))) {
    return Is1(iB(), ".config.json");
  }
  return Is1(process.env.CLAUDE_CONFIG_DIR || $29(), ".claude.json");
}