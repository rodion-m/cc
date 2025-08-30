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