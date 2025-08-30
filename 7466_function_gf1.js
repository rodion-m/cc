function gf1({
  serverToolsCount: A,
  serverPromptsCount: B,
  serverResourcesCount: Q
}) {
  let Z = [];
  if (A > 0) {
    Z.push("tools");
  }
  if (Q > 0) {
    Z.push("resources");
  }
  if (B > 0) {
    Z.push("prompts");
  }
  return hf1.default.createElement(k, null, hf1.default.createElement(O, {
    bold: true
  }, "Capabilities: "), hf1.default.createElement(O, {
    color: "text"
  }, Z.length > 0 ? Z.join(" · ") : "none"));
}