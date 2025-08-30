function Km(A, B) {
  return {
    input_tokens: B.input_tokens ?? A.input_tokens,
    cache_creation_input_tokens: B.cache_creation_input_tokens ?? A.cache_creation_input_tokens,
    cache_read_input_tokens: B.cache_read_input_tokens ?? A.cache_read_input_tokens,
    output_tokens: B.output_tokens ?? A.output_tokens,
    server_tool_use: {
      web_search_requests: B.server_tool_use?.web_search_requests ?? A.server_tool_use.web_search_requests
    },
    service_tier: A.service_tier,
    cache_creation: {
      ephemeral_1h_input_tokens: B.cache_creation?.ephemeral_1h_input_tokens ?? A.cache_creation.ephemeral_1h_input_tokens,
      ephemeral_5m_input_tokens: B.cache_creation?.ephemeral_5m_input_tokens ?? A.cache_creation.ephemeral_5m_input_tokens
    }
  };
}