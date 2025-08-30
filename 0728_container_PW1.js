class PW1 {
  input;
  structuredInput;
  pendingRequests = new Map();
  inputClosed = false;
  constructor(A) {
    this.input = A;
    this.input = A;
    this.structuredInput = this.read();
  }
  async *read() {
    let A = "";
    for await (let B of this.input) {
      A += B;
      let Q;
      while ((Q = A.indexOf(`
`)) !== -1) {
        let Z = A.slice(0, Q);
        A = A.slice(Q + 1);
        let G = this.processLine(Z);
        if (G) {
          yield G;
        }
      }
    }
    if (A) {
      let B = this.processLine(A);
      if (B) {
        yield B;
      }
    }
    this.inputClosed = true;
    for (let B of this.pendingRequests.values()) {
      B.reject(new Error("Tool permission stream closed before response received"));
    }
  }
  processLine(A) {
    try {
      let B = JSON.parse(A);
      if (B.type === "control_response") {
        let Q = this.pendingRequests.get(B.response.request_id);
        if (!Q) {
          console.error(`No pending request for ID: ${B.response.request_id}`);
          return;
        }
        this.pendingRequests.delete(B.response.request_id);
        if (B.response.subtype === "error") {
          Q.reject(new Error(B.response.error));
          return;
        }
        let Z = B.response.response;
        if (Q.schema) {
          try {
            Q.resolve(Q.schema.parse(Z));
          } catch (G) {
            Q.reject(G);
          }
        } else {
          Q.resolve({});
        }
        return;
      }
      if (B.type !== "user" && B.type !== "control_request") {
        zP0(`Error: Expected message type 'user' or 'control', got '${B.type}'`);
      }
      if (B.type === "control_request") {
        if (!B.request) {
          zP0("Error: Missing request on control_request");
        }
        return B;
      }
      if (B.message.role !== "user") {
        zP0(`Error: Expected message role 'user', got '${B.message.role}'`);
      }
      return B;
    } catch (B) {
      console.error(`Error parsing streaming input line: ${A}: ${B}`);
      process.exit(1);
    }
  }
  write(A) {
    nG(`${JSON.stringify(A)}
`);
  }
  async sendRequest(A, B, Q) {
    let Z = _P5();
    let G = {
      type: "control_request",
      request_id: Z,
      request: A
    };
    if (this.inputClosed) {
      throw new Error("Stream closed");
    }
    if (Q?.aborted) {
      throw new Error("Request aborted");
    }
    this.write(G);
    let Y = () => {
      this.write({
        type: "control_cancel_request",
        request_id: Z
      });
    };
    if (Q) {
      Q.addEventListener("abort", Y, {
        once: true
      });
    }
    try {
      return await new Promise((I, W) => {
        this.pendingRequests.set(Z, {
          resolve: J => {
            I(J);
          },
          reject: W,
          schema: B
        });
      });
    } finally {
      if (Q) {
        Q.removeEventListener("abort", Y);
      }
      this.pendingRequests.delete(Z);
    }
  }
  createCanUseTool() {
    return async (A, B, Q, Z, G) => {
      let Y = await O$(A, B, Q, Z, G);
      if (Y.behavior === "allow" || Y.behavior === "deny") {
        return Y;
      }
      try {
        let I = await this.sendRequest({
          subtype: "can_use_tool",
          tool_name: A.name,
          input: B,
          permission_suggestions: Y.suggestions
        }, bg1, Q.abortController.signal);
        return TW1(I, A, B, Q);
      } catch (I) {
        return TW1({
          behavior: "deny",
          message: `Tool permission request failed: ${I}`
        }, A, B, Q);
      }
    };
  }
  createHookCallback(A) {
    return {
      type: "callback",
      callback: async (B, Q, Z) => {
        try {
          return await this.sendRequest({
            subtype: "hook_callback",
            callback_id: A,
            input: B,
            tool_use_id: Q || undefined
          }, O_1, Z);
        } catch (G) {
          console.error(`Error in hook callback ${A}:`, G);
          return {};
        }
      }
    };
  }
  async sendMcpMessage(A, B) {
    return (await this.sendRequest({
      subtype: "mcp_message",
      server_name: A,
      message: B
    }, h.object({
      mcp_response: h.any()
    }))).mcp_response;
  }
}