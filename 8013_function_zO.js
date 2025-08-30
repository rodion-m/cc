function zO(A, B) {
  pmB.useEffect(() => {
    J1("tengu_tool_use_show_permission_request", {
      messageID: A.assistantMessage.message.id,
      toolName: A.tool.name,
      isMcp: A.tool.isMcp ?? false,
      decisionReasonType: A.permissionResult.decisionReason?.type
    });
    Promise.resolve(B.language_name).then(Z => {
      uV({
        completion_type: B.completion_type,
        event: "response",
        metadata: {
          language_name: Z,
          message_id: A.assistantMessage.message.id,
          platform: dA.platform
        }
      });
    });
  }, [A, B]);
}