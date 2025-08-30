function eQB({
  content: A,
  isApiErrorMessage: B = false,
  usage: Q = {
    input_tokens: 0,
    output_tokens: 0,
    cache_creation_input_tokens: 0,
    cache_read_input_tokens: 0,
    server_tool_use: {
      web_search_requests: 0
    },
    service_tier: null,
    cache_creation: {
      ephemeral_1h_input_tokens: 0,
      ephemeral_5m_input_tokens: 0
    }
  }
}) {
  return {
    type: "assistant",
    uuid: ux(),
    timestamp: new Date().toISOString(),
    message: {
      id: ux(),
      model: "<synthetic>",
      role: "assistant",
      stop_reason: "stop_sequence",
      stop_sequence: "",
      type: "message",
      usage: Q,
      content: A
    },
    requestId: undefined,
    isApiErrorMessage: B
  };
}