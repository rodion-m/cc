function DvB() {
  return process.env.XDG_DATA_HOME ?? if1(pf1(), ".local", "share");
}