function ob6(A) {
  switch (A.type) {
    case "command_permissions":
      return [];
    case "new_directory":
      return tZ([oZ1(yQ.name, {
        command: `ls ${A.path}`,
        description: `Lists files in ${A.path}`
      }), rZ1(yQ, {
        stdout: A.content,
        stderr: "",
        interrupted: false
      })]);
    case "edited_text_file":
      return tZ([sA({
        content: `Note: ${A.filename} was modified, either by the user or by a linter. Don't tell the user this, since they are already aware. This change was intentional, so make sure to take it into account as you proceed (ie. don't revert it unless the user asks you to). So that you don't need to re-read the file, here's the result of running \`cat -n\` on a snippet of the edited file:
${A.snippet}`,
        isMeta: true
      })]);
    case "edited_image_file":
      return [];
    case "new_file":
      {
        let B = A.content;
        switch (B.type) {
          case "image":
            return tZ([oZ1(m6.name, {
              file_path: A.filename
            }), rZ1(m6, B)]);
          case "text":
            return tZ([oZ1(m6.name, {
              file_path: A.filename
            }), rZ1(m6, B), ...(A.truncated ? [sA({
              content: `Note: The file ${A.filename} was too large and has been truncated to the first ${mQ1} lines. Don't tell the user about this truncation. Use ${m6.name} to read more of the file if you need.`,
              isMeta: true
            })] : [])]);
          case "notebook":
            return tZ([oZ1(m6.name, {
              file_path: A.filename
            }), rZ1(m6, B)]);
          case "pdf":
            return tZ([oZ1(m6.name, {
              file_path: A.filename
            }), rZ1(m6, B)]);
        }
        break;
      }
    case "compact_file_reference":
      return tZ([sA({
        content: `Note: ${A.filename} was read before the last conversation was summarized, but the contents are too large to include. Use ${m6.name} tool if you need to access it.`,
        isMeta: true
      })]);
    case "selected_lines_in_ide":
      {
        let Q = A.content.length > 2000 ? `${A.content.substring(0, 2000)}
... (truncated)` : A.content;
        return tZ([sA({
          content: `The user selected the lines ${A.lineStart} to ${A.lineEnd} from ${A.filename}:
${Q}

This may or may not be related to the current task.`,
          isMeta: true
        })]);
      }
    case "opened_file_in_ide":
      return tZ([sA({
        content: `The user opened the file ${A.filename} in the IDE. This may or may not be related to the current task.`,
        isMeta: true
      })]);
    case "todo":
      if (A.itemCount === 0) {
        return tZ([sA({
          content: `This is a reminder that your todo list is currently empty. DO NOT mention this to the user explicitly because they are already aware. If you are working on tasks that would benefit from a todo list please use the ${cI.name} tool to create one. If not, please feel free to ignore. Again do not mention this message to the user.`,
          isMeta: true
        })]);
      } else {
        return tZ([sA({
          content: `Your todo list has changed. DO NOT mention this explicitly to the user. Here are the latest contents of your todo list:

${JSON.stringify(A.content)}. Continue on with the tasks at hand if applicable.`,
          isMeta: true
        })]);
      }
    case "todo_reminder":
      {
        let B = A.content.map((Z, G) => `${G + 1}. [${Z.status}] ${Z.content}`).join(`
`);
        let Q = `The TodoWrite tool hasn't been used recently. If you're working on tasks that would benefit from tracking progress, consider using the TodoWrite tool to track progress. Also consider cleaning up the todo list if has become stale and no longer matches what you are working on. Only use it if it's relevant to the current work. This is just a gentle reminder - ignore if not applicable.
`;
        if (B.length > 0) {
          Q += `

Here are the existing contents of your todo list:

[${B}]`;
        }
        return tZ([sA({
          content: Q,
          isMeta: true
        })]);
      }
    case "nested_memory":
      return tZ([sA({
        content: `Contents of ${A.content.path}:

${A.content.content}`,
        isMeta: true
      })]);
    case "queued_command":
      return tZ([sA({
        content: `The user sent the following message:
${A.prompt}

Please address this message and continue with your tasks.`,
        isMeta: true
      })]);
    case "ultramemory":
      return tZ([sA({
        content: A.content,
        isMeta: true
      })]);
    case "output_style":
      {
        let B = Ou[A.style];
        if (!B) {
          return [];
        }
        return tZ([sA({
          content: `${B.name} output style is active. Remember to follow the specific guidelines for this style.`,
          isMeta: true
        })]);
      }
    case "diagnostics":
      {
        if (A.files.length === 0) {
          return [];
        }
        let B = jw.formatDiagnosticsSummary(A.files);
        return tZ([sA({
          content: `<new-diagnostics>The following new diagnostic issues were detected:

${B}</new-diagnostics>`,
          isMeta: true
        })]);
      }
    case "plan_mode":
      return tZ([sA({
        content: `Plan mode is active. The user indicated that they do not want you to execute yet -- you MUST NOT make any edits, run any non-readonly tools (including changing configs or making commits), or otherwise make any changes to the system. This supercedes any other instructions you have received (for example, to make edits). Instead, you should:
1. Answer the user's query comprehensively
2. When you're done researching, present your plan by calling the ${AD.name} tool, which will prompt the user to confirm the plan. Do NOT make any file changes or run any tools that modify the system state in any way until the user has confirmed the plan.`,
        isMeta: true
      })]);
    case "mcp_resource":
      {
        let B = A.content;
        if (!B || !B.contents || B.contents.length === 0) {
          return tZ([sA({
            content: `<mcp-resource server="${A.server}" uri="${A.uri}">(No content)</mcp-resource>`,
            isMeta: true
          })]);
        }
        let Q = [];
        for (let Z of B.contents) {
          if (Z && typeof Z === "object") {
            if ("text" in Z && typeof Z.text === "string") {
              Q.push({
                type: "text",
                text: "Full contents of resource:"
              }, {
                type: "text",
                text: Z.text
              }, {
                type: "text",
                text: "Do NOT read this resource again unless you think it may have changed, since you already have the full contents."
              });
            } else if ("blob" in Z) {
              let G = "mimeType" in Z ? String(Z.mimeType) : "application/octet-stream";
              Q.push({
                type: "text",
                text: `[Binary content: ${G}]`
              });
            }
          }
        }
        if (Q.length > 0) {
          return tZ([sA({
            content: Q,
            isMeta: true
          })]);
        } else {
          $2(A.server, `No displayable content found in MCP resource ${A.uri}.`);
          return tZ([sA({
            content: `<mcp-resource server="${A.server}" uri="${A.uri}">(No displayable content)</mcp-resource>`,
            isMeta: true
          })]);
        }
      }
    case "agent_mention":
      return tZ([sA({
        content: `The user has expressed a desire to invoke the agent "${A.agentType}". Please invoke the agent appropriately, passing in the required context to it. `,
        isMeta: true
      })]);
    case "background_task_status":
      {
        let B = [`Background Bash ${A.taskId}`, `(command: ${A.command})`, `(status: ${A.status})`];
        if (A.exitCode !== undefined) {
          B.push(`(exit code: ${A.exitCode})`);
        }
        if (A.hasNewOutput) {
          B.push("Has new output available. You can check its output using the BashOutput tool.");
        }
        return [sA({
          content: vC0(B.join(" ")),
          isMeta: true
        })];
      }
    case "memory":
      {
        let B = A.memories.map(Q => {
          let Z = Q.remainingLines && Q.remainingLines > 0 ? ` (${Q.remainingLines} more lines in full file)` : "";
          return `## Previous Session (${(Q.lastModified instanceof Date ? Q.lastModified : new Date(Q.lastModified)).toLocaleDateString()})
Full session notes: ${Q.fullPath}${Z}

${Q.content}`;
        }).join(`

---

`);
        return tZ([sA({
          content: `<session-memory>
These session summaries are from PAST sessions that might not be related to the current task and may have outdated info. Do not assume the current task is related to these summaries, until the user's messages indicate so or reference similar tasks. Only a preview of each memory is shown - use the Read tool with the provided path to access full session memory when a session is relevant.

${B}
</session-memory>`,
          isMeta: true
        })]);
      }
    default:
      {
        if (A.type === "autocheckpointing") {
          return [];
        }
        ap("normalizeAttachmentForAPI", new Error(`Unknown attachment type: ${A.type}`));
        return [];
      }
  }
}