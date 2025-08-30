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