class Ik1 extends SZ1 {
  constructor(A, B) {
    super(B);
    this._clientInfo = A;
    this._cachedToolOutputValidators = new Map();
    this._capabilities = B?.capabilities ?? {};
    this._ajv = new k2B.default();
  }
  registerCapabilities(A) {
    if (this.transport) {
      throw new Error("Cannot register capabilities after connecting to transport");
    }
    this._capabilities = my1(this._capabilities, A);
  }
  assertCapability(A, B) {
    if (!this._serverCapabilities?.[A]) {
      throw new Error(`Server does not support ${A} (required for ${B})`);
    }
  }
  async connect(A, B) {
    await super.connect(A);
    if (A.sessionId !== undefined) {
      return;
    }
    try {
      let Q = await this.request({
        method: "initialize",
        params: {
          protocolVersion: hP,
          capabilities: this._capabilities,
          clientInfo: this._clientInfo
        }
      }, Rz0, B);
      if (Q === undefined) {
        throw new Error(`Server sent invalid initialize result: ${Q}`);
      }
      if (!yy1.includes(Q.protocolVersion)) {
        throw new Error(`Server's protocol version is not supported: ${Q.protocolVersion}`);
      }
      this._serverCapabilities = Q.capabilities;
      this._serverVersion = Q.serverInfo;
      if (A.setProtocolVersion) {
        A.setProtocolVersion(Q.protocolVersion);
      }
      this._instructions = Q.instructions;
      await this.notification({
        method: "notifications/initialized"
      });
    } catch (Q) {
      this.close();
      throw Q;
    }
  }
  getServerCapabilities() {
    return this._serverCapabilities;
  }
  getServerVersion() {
    return this._serverVersion;
  }
  getInstructions() {
    return this._instructions;
  }
  assertCapabilityForMethod(A) {
    switch (A) {
      case "logging/setLevel":
        if (!this._serverCapabilities?.logging) {
          throw new Error(`Server does not support logging (required for ${A})`);
        }
        break;
      case "prompts/get":
      case "prompts/list":
        if (!this._serverCapabilities?.prompts) {
          throw new Error(`Server does not support prompts (required for ${A})`);
        }
        break;
      case "resources/list":
      case "resources/templates/list":
      case "resources/read":
      case "resources/subscribe":
      case "resources/unsubscribe":
        if (!this._serverCapabilities?.resources) {
          throw new Error(`Server does not support resources (required for ${A})`);
        }
        if (A === "resources/subscribe" && !this._serverCapabilities.resources.subscribe) {
          throw new Error(`Server does not support resource subscriptions (required for ${A})`);
        }
        break;
      case "tools/call":
      case "tools/list":
        if (!this._serverCapabilities?.tools) {
          throw new Error(`Server does not support tools (required for ${A})`);
        }
        break;
      case "completion/complete":
        if (!this._serverCapabilities?.completions) {
          throw new Error(`Server does not support completions (required for ${A})`);
        }
        break;
      case "initialize":
        break;
      case "ping":
        break;
    }
  }
  assertNotificationCapability(A) {
    switch (A) {
      case "notifications/roots/list_changed":
        if (!this._capabilities.roots?.listChanged) {
          throw new Error(`Client does not support roots list changed notifications (required for ${A})`);
        }
        break;
      case "notifications/initialized":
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
          throw new Error(`Client does not support sampling capability (required for ${A})`);
        }
        break;
      case "elicitation/create":
        if (!this._capabilities.elicitation) {
          throw new Error(`Client does not support elicitation capability (required for ${A})`);
        }
        break;
      case "roots/list":
        if (!this._capabilities.roots) {
          throw new Error(`Client does not support roots capability (required for ${A})`);
        }
        break;
      case "ping":
        break;
    }
  }
  async ping(A) {
    return this.request({
      method: "ping"
    }, gP, A);
  }
  async complete(A, B) {
    return this.request({
      method: "completion/complete",
      params: A
    }, fz0, B);
  }
  async setLoggingLevel(A, B) {
    return this.request({
      method: "logging/setLevel",
      params: {
        level: A
      }
    }, gP, B);
  }
  async getPrompt(A, B) {
    return this.request({
      method: "prompts/get",
      params: A
    }, kz0, B);
  }
  async listPrompts(A, B) {
    return this.request({
      method: "prompts/list",
      params: A
    }, TZ1, B);
  }
  async listResources(A, B) {
    return this.request({
      method: "resources/list",
      params: A
    }, Bm, B);
  }
  async listResourceTemplates(A, B) {
    return this.request({
      method: "resources/templates/list",
      params: A
    }, Pz0, B);
  }
  async readResource(A, B) {
    return this.request({
      method: "resources/read",
      params: A
    }, RZ1, B);
  }
  async subscribeResource(A, B) {
    return this.request({
      method: "resources/subscribe",
      params: A
    }, gP, B);
  }
  async unsubscribeResource(A, B) {
    return this.request({
      method: "resources/unsubscribe",
      params: A
    }, gP, B);
  }
  async callTool(A, B = De, Q) {
    let Z = await this.request({
      method: "tools/call",
      params: A
    }, B, Q);
    let G = this.getToolOutputValidator(A.name);
    if (G) {
      if (!Z.structuredContent && !Z.isError) {
        throw new qV(wV.InvalidRequest, `Tool ${A.name} has an output schema but did not return structured content`);
      }
      if (Z.structuredContent) {
        try {
          if (!G(Z.structuredContent)) {
            throw new qV(wV.InvalidParams, `Structured content does not match the tool's output schema: ${this._ajv.errorsText(G.errors)}`);
          }
        } catch (Y) {
          if (Y instanceof qV) {
            throw Y;
          }
          throw new qV(wV.InvalidParams, `Failed to validate structured content: ${Y instanceof Error ? Y.message : String(Y)}`);
        }
      }
    }
    return Z;
  }
  cacheToolOutputSchemas(A) {
    this._cachedToolOutputValidators.clear();
    for (let B of A) {
      if (B.outputSchema) {
        try {
          let Q = this._ajv.compile(B.outputSchema);
          this._cachedToolOutputValidators.set(B.name, Q);
        } catch (Q) {}
      }
    }
  }
  getToolOutputValidator(A) {
    return this._cachedToolOutputValidators.get(A);
  }
  async listTools(A, B) {
    let Q = await this.request({
      method: "tools/list",
      params: A
    }, PZ1, B);
    this.cacheToolOutputSchemas(Q.tools);
    return Q;
  }
  async sendRootsListChanged() {
    return this.notification({
      method: "notifications/roots/list_changed"
    });
  }
}