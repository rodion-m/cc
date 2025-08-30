mapToolResultToToolResultBlockParam(A, B) {
    switch (A.type) {
      case "image":
        return {
          tool_use_id: B,
          type: "tool_result",
          content: [{
            type: "image",
            source: {
              type: "base64",
              data: A.file.base64,
              media_type: A.file.type
            }
          }]
        };
      case "notebook":
        return Y1B(A.file.cells, B);
      case "pdf":
        return {
          tool_use_id: B,
          type: "tool_result",
          content: `PDF file read: ${A.file.filePath} (${PJ(A.file.originalSize)})`
        };
      case "text":
        {
          let Q;
          if (A.file.content) {
            Q = vy(A.file) + IS6;
          } else {
            Q = A.file.totalLines === 0 ? "<system-reminder>Warning: the file exists but the contents are empty.</system-reminder>" : `<system-reminder>Warning: the file exists but is shorter than the provided offset (${A.file.startLine}). The file has ${A.file.totalLines} lines.</system-reminder>`;
          }
          return {
            tool_use_id: B,
            type: "tool_result",
            content: Q
          };
        }
    }
  }