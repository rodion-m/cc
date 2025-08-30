class VP0 extends SZ1 {
  constructor(A, B) {
    super(B);
    this._serverInfo = A;
    this._capabilities = B?.capabilities ?? {};
    this._instructions = B?.instructions;
    this.setRequestHandler(Oz0, Z => this._oninitialize(Z));
    this.setNotificationHandler(by1, () => {
      var Z;
      if ((Z = this.oninitialized) === null || Z === undefined) {
        return undefined;
      } else {
        return Z.call(this);
      }
    });
  }
  registerCapabilities(A) {
    if (this.transport) {
      throw new Error("Cannot register capabilities after connecting to transport");
    }
    this._capabilities = my1(this._capabilities, A);
  }
  assertCapabilityForMethod(A) {
    switch (A) {
      case "sampling/createMessage":
        if (!this._clientCapabilities?.sampling) {
          throw new Error(`Client does not support sampling (required for ${A})`);
        }
        break;
      case "elicitation/create":
        if (!this._clientCapabilities?.elicitation) {
          throw new Error(`Client does not support elicitation (required for ${A})`);
        }
        break;
      case "roots/list":
        if (!this._clientCapabilities?.roots) {
          throw new Error(`Client does not support listing roots (required for ${A})`);
        }
        break;
      case "ping":
        break;
    }
  }
  assertNotificationCapability(A) {
    switch (A) {
      case "notifications/message":
        if (!this._capabilities.logging) {
          throw new Error(`Server does not support logging (required for ${A})`);
        }
        break;
      case "notifications/resources/updated":
      case "notifications/resources/list_changed":
        if (!this._capabilities.resources) {
          throw new Error(`Server does not support notifying about resources (required for ${A})`);
        }
        break;
      case "notifications/tools/list_changed":
        if (!this._capabilities.tools) {
          throw new Error(`Server does not support notifying of tool list changes (required for ${A})`);
        }
        break;
      case "notifications/prompts/list_changed":
        if (!this._capabilities.prompts) {
          throw new Error(`Server does not support notifying of prompt list changes (required for ${A})`);
        }
        break;
      case "notifications/cancelled":
        break;
      case "notifications/progress":
        break;
    }
  }
  assertRequestHandlerCapability(A) {
    switch (A) {
      case "sampling/createMessage":
        if (!this._capabilities.sampling) {
          throw new Error(`Server does not support sampling (required for ${A})`);
        }
        break;
      case "logging/setLevel":
        if (!this._capabilities.logging) {
          throw new Error(`Server does not support logging (required for ${A})`);
        }
        break;
      case "prompts/get":
      case "prompts/list":
        if (!this._capabilities.prompts) {
          throw new Error(`Server does not support prompts (required for ${A})`);
        }
        break;
      case "resources/list":
      case "resources/templates/list":
      case "resources/read":
        if (!this._capabilities.resources) {
          throw new Error(`Server does not support resources (required for ${A})`);
        }
        break;
      case "tools/call":
      case "tools/list":
        if (!this._capabilities.tools) {
          throw new Error(`Server does not support tools (required for ${A})`);
        }
        break;
      case "ping":
      case "initialize":
        break;
    }
  }
  async _oninitialize(A) {
    let B = A.params.protocolVersion;
    this._clientCapabilities = A.params.capabilities;
    this._clientVersion = A.params.clientInfo;
    return {
      protocolVersion: yy1.includes(B) ? B : hP,
      capabilities: this.getCapabilities(),
      serverInfo: this._serverInfo,
      ...(this._instructions && {
        instructions: this._instructions
      })
    };
  }
  getClientCapabilities() {
    return this._clientCapabilities;
  }
  getClientVersion() {
    return this._clientVersion;
  }
  getCapabilities() {
    return this._capabilities;
  }
  async ping() {
    return this.request({
      method: "ping"
    }, gP);
  }
  async createMessage(A, B) {
    return this.request({
      method: "sampling/createMessage",
      params: A
    }, vz0, B);
  }
  async elicitInput(A, B) {
    let Q = await this.request({
      method: "elicitation/create",
      params: A
    }, bz0, B);
    if (Q.action === "accept" && Q.content) {
      try {
        let Z = new blB.default();
        let G = Z.compile(A.requestedSchema);
        if (!G(Q.content)) {
          throw new qV(wV.InvalidParams, `Elicitation response content does not match requested schema: ${Z.errorsText(G.errors)}`);
        }
      } catch (Z) {
        if (Z instanceof qV) {
          throw Z;
        }
        throw new qV(wV.InternalError, `Error validating elicitation response: ${Z}`);
      }
    }
    return Q;
  }
  async listRoots(A, B) {
    return this.request({
      method: "roots/list",
      params: A
    }, gz0, B);
  }
  async sendLoggingMessage(A) {
    return this.notification({
      method: "notifications/message",
      params: A
    });
  }
  async sendResourceUpdated(A) {
    return this.notification({
      method: "notifications/resources/updated",
      params: A
    });
  }
  async sendResourceListChanged() {
    return this.notification({
      method: "notifications/resources/list_changed"
    });
  }
  async sendToolListChanged() {
    return this.notification({
      method: "notifications/tools/list_changed"
    });
  }
  async sendPromptListChanged() {
    return this.notification({
      method: "notifications/prompts/list_changed"
    });
  }
}