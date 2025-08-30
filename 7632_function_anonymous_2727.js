function (A) {
  return {
    PreToolUse: {
      summary: "Before tool execution",
      description: `Input to command is JSON of tool call arguments.
Exit code 0 - stdout/stderr not shown
Exit code 2 - show stderr to model and block tool call
Other exit codes - show stderr to user only but continue with tool call`,
      matcherMetadata: {
        fieldToMatch: "tool_name",
        values: A
      }
    },
    PostToolUse: {
      summary: "After tool execution",
      description: `Input to command is JSON with fields "inputs" (tool call arguments) and "response" (tool call response).
Exit code 0 - stdout shown in transcript mode (Ctrl-R)
Exit code 2 - show stderr to model immediately
Other exit codes - show stderr to user only`,
      matcherMetadata: {
        fieldToMatch: "tool_name",
        values: A
      }
    },
    Notification: {
      summary: "When notifications are sent",
      description: ""
    },
    UserPromptSubmit: {
      summary: "When the user submits a prompt",
      description: `Input to command is JSON with original user prompt text.
Exit code 0 - stdout shown to Claude
Exit code 2 - block processing, erase original prompt, and show stderr to user only
Other exit codes - show stderr to user only`
    },
    SessionStart: {
      summary: "When a new session is started",
      description: `Input to command is JSON with session start source.
Exit code 0 - stdout shown to Claude
Blocking errors are ignored
Other exit codes - show stderr to user only`,
      matcherMetadata: {
        fieldToMatch: "source",
        values: ["startup", "resume", "clear", "compact"]
      }
    },
    Stop: {
      summary: "Right before Claude concludes its response",
      description: `Exit code 0 - stdout/stderr not shown
Exit code 2 - show stderr to model and continue conversation
Other exit codes - show stderr to user only`
    },
    SubagentStop: {
      summary: "Right before a subagent (Task tool call) concludes its response",
      description: `Exit code 0 - stdout/stderr not shown
Exit code 2 - show stderr to subagent and continue having it run
Other exit codes - show stderr to user only`
    },
    PreCompact: {
      summary: "Before conversation compaction",
      description: `Input to command is JSON with compaction details.
Exit code 0 - stdout appended as custom compact instructions
Exit code 2 - block compaction
Other exit codes - show stderr to user only but continue with compaction`,
      matcherMetadata: {
        fieldToMatch: "trigger",
        values: ["manual", "auto"]
      }
    },
    SessionEnd: {
      summary: "When a session is ending",
      description: `Input to command is JSON with session end reason.
Exit code 0 - command completes successfully
Other exit codes - show stderr to user only`,
      matcherMetadata: {
        fieldToMatch: "reason",
        values: ["clear", "logout", "prompt_input_exit", "other"]
      }
    }
  };
}