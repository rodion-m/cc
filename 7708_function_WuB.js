function WuB({
  attachment: A,
  addMargin: B,
  verbose: Q
}) {
  switch (A.type) {
    case "new_directory":
      return fV.default.createElement(FO, {
        text: `Listed directory ${o1.bold(AA1(BA(), A.path) + gN5)}`
      });
    case "new_file":
      if (A.content.type === "notebook") {
        return fV.default.createElement(FO, {
          text: `Read ${o1.bold(AA1(BA(), A.filename))} (${A.content.file.cells.length} cells)`
        });
      }
      return fV.default.createElement(FO, {
        text: `Read ${o1.bold(AA1(BA(), A.filename))} (${A.content.type === "text" ? `${A.content.file.numLines}${A.truncated ? "+" : ""} lines` : `${o1.bold(PJ(A.content.file.originalSize))}`})`
      });
    case "compact_file_reference":
      return fV.default.createElement(FO, {
        text: `Referenced file ${o1.bold(AA1(BA(), A.filename))}`
      });
    case "edited_text_file":
    case "edited_image_file":
      return null;
    case "selected_lines_in_ide":
      return fV.default.createElement(FO, {
        text: `⧉ Selected ${o1.bold(A.lineEnd - A.lineStart + 1)} lines from ${o1.bold(AA1(BA(), A.filename))} in ${A.ideName}`
      });
    case "nested_memory":
      return fV.default.createElement(FO, {
        text: o1.bold(AA1(BA(), A.path))
      });
    case "queued_command":
      {
        let Z = typeof A.prompt === "string" ? A.prompt : N_1(A.prompt) || "";
        return fV.default.createElement(fh1, {
          addMargin: B,
          param: {
            text: Z,
            type: "text"
          },
          verbose: Q
        });
      }
    case "opened_file_in_ide":
    case "ultramemory":
    case "plan_mode":
    case "output_style":
      return null;
    case "todo":
      if (A.context === "post-compact") {
        return fV.default.createElement(FO, {
          text: `Todo list read (${A.itemCount} ${A.itemCount === 1 ? "item" : "items"})`
        });
      }
      return null;
    case "diagnostics":
      return fV.default.createElement(IuB, {
        attachment: A,
        verbose: Q
      });
    case "mcp_resource":
      return fV.default.createElement(FO, {
        text: `Read MCP resource ${o1.bold(A.name)} from ${A.server}`
      });
    case "command_permissions":
      if (Q) {
        return fV.default.createElement(FO, {
          text: `Allowed ${o1.bold(A.allowedTools.length)} tools for this command: ${A.allowedTools.join(", ")}`
        });
      }
      return fV.default.createElement(FO, {
        text: `Allowed ${o1.bold(A.allowedTools.length)} tools for this command`
      });
    case "todo_reminder":
      return null;
    case "agent_mention":
      return null;
    case "background_task_status":
      return null;
    case "memory":
      return null;
  }
}