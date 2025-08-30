function ZmB() {
  PE.useEffect(() => {
    J1("tengu_switch_to_subscription_notice_shown", {});
  }, []);
  return PE.createElement(k, {
    paddingLeft: 1,
    marginTop: 1,
    marginBottom: 1
  }, PE.createElement(O, {
    color: "suggestion"
  }, "You can now use your Claude subscription with Claude Code", PE.createElement(O, {
    color: "text",
    dimColor: true
  }, " ", "• /login to activate")));
}