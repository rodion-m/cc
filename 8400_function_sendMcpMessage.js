async sendMcpMessage(A, B) {
    return (await this.sendRequest({
      subtype: "mcp_message",
      server_name: A,
      message: B
    }, h.object({
      mcp_response: h.any()
    }))).mcp_response;
  }