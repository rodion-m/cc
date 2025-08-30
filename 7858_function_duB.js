function duB({
  tools: A,
  existingAgents: B,
  onComplete: Q
}) {
  let {
    wizardData: Z
  } = i3();
  let [G, Y] = gd.useState(null);
  let I = gd.useCallback(async () => {
    if (!Z?.finalAgent) {
      return;
    }
    try {
      await IT0(Z.location, Z.finalAgent.agentType, Z.finalAgent.whenToUse, Z.finalAgent.tools, Z.finalAgent.systemPrompt, true, Z.finalAgent.color, Z.finalAgent.model);
      Yd();
      J1("tengu_agent_created", {
        agent_type: Z.finalAgent.agentType,
        generation_method: Z.wasGenerated ? "generated" : "manual",
        source: Z.location,
        tool_count: Z.finalAgent.tools.length,
        has_custom_model: !!Z.finalAgent.model,
        has_custom_color: !!Z.finalAgent.color
      });
      Q(`Created agent: ${o1.bold(Z.finalAgent.agentType)}`);
    } catch (J) {
      Y(J instanceof Error ? J.message : "Failed to save agent");
    }
  }, [Z, Q]);
  let W = gd.useCallback(async () => {
    if (!Z?.finalAgent) {
      return;
    }
    try {
      await IT0(Z.location, Z.finalAgent.agentType, Z.finalAgent.whenToUse, Z.finalAgent.tools, Z.finalAgent.systemPrompt, true, Z.finalAgent.color, Z.finalAgent.model);
      Yd();
      let J = YT0({
        source: Z.location,
        agentType: Z.finalAgent.agentType
      });
      await K01(J);
      J1("tengu_agent_created", {
        agent_type: Z.finalAgent.agentType,
        generation_method: Z.wasGenerated ? "generated" : "manual",
        source: Z.location,
        tool_count: Z.finalAgent.tools.length,
        has_custom_model: !!Z.finalAgent.model,
        has_custom_color: !!Z.finalAgent.color,
        opened_in_editor: true
      });
      Q(`Created agent: ${o1.bold(Z.finalAgent.agentType)} and opened in editor. If you made edits, restart to load the latest version.`);
    } catch (J) {
      Y(J instanceof Error ? J.message : "Failed to save agent");
    }
  }, [Z, Q]);
  return gd.default.createElement(muB, {
    tools: A,
    existingAgents: B,
    onSave: I,
    onSaveAndEdit: W,
    error: G
  });
}