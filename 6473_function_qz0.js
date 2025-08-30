function qz0() {
  if (!_j6()) {
    return "";
  }
  let B = V0().recommendedSubscription || "";
  let Q = "";
  switch (B) {
    case "pro":
      Q = `

You can now use a Claude Pro subscription with Claude Code! ${o1.bold("https://claude.ai/upgrade")} then run /login.
`;
      break;
    case "max5x":
      Q = `

With the $100/mo Max plan, use Sonnet as your daily driver with predictable pricing. • /upgrade to keep using Claude Code
`;
      break;
    case "max20x":
      Q = `

With the $200/mo Max plan, use Opus as your daily driver with predictable pricing. • /upgrade to keep using Claude Code
`;
      break;
    default:
      return "";
  }
  J1("tengu_subscription_upsell_shown", {
    recommendedSubscription: B
  });
  return Q;
}