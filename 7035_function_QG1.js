function QG1(A, B, Q, Z, G) {
  if (A.type !== "stream_event" && A.type !== "stream_request_start") {
    B(A);
    return;
  }
  if (A.type === "stream_request_start") {
    Z("requesting");
    return;
  }
  if (A.event.type === "message_stop") {
    Z("tool-use");
    G(() => []);
    return;
  }
  switch (A.event.type) {
    case "content_block_start":
      switch (A.event.content_block.type) {
        case "thinking":
        case "redacted_thinking":
          Z("thinking");
          return;
        case "text":
          Z("responding");
          return;
        case "tool_use":
          {
            Z("tool-input");
            let Y = A.event.content_block;
            let I = A.event.index;
            G(W => [...W, {
              index: I,
              contentBlock: Y,
              unparsedToolInput: ""
            }]);
            return;
          }
        case "server_tool_use":
        case "web_search_tool_result":
        case "code_execution_tool_result":
        case "mcp_tool_use":
        case "mcp_tool_result":
        case "container_upload":
          Z("tool-input");
          return;
      }
      break;
    case "content_block_delta":
      switch (A.event.delta.type) {
        case "text_delta":
          Q(A.event.delta.text);
          return;
        case "input_json_delta":
          {
            let Y = A.event.delta.partial_json;
            let I = A.event.index;
            Q(Y);
            G(W => {
              let J = W.find(X => X.index === I);
              if (!J) {
                return W;
              }
              return [...W.filter(X => X !== J), {
                ...J,
                unparsedToolInput: J.unparsedToolInput + Y
              }];
            });
            return;
          }
        case "thinking_delta":
          Q(A.event.delta.thinking);
          return;
        case "signature_delta":
          Q(A.event.delta.signature);
          return;
        default:
          return;
      }
    default:
      Z("responding");
      return;
  }
}