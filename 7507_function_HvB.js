function HvB() {
  return process.env.XDG_STATE_HOME ?? if1(pf1(), ".local", "state");
}