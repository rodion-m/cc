function kPB(A) {
  let B = {
    total_tokens: A.total,
    human_message_tokens: A.humanMessages,
    assistant_message_tokens: A.assistantMessages,
    local_command_output_tokens: A.localCommandOutputs,
    other_tokens: A.other
  };
  A.attachments.forEach((Z, G) => {
    B[`attachment_${G}_count`] = Z;
  });
  A.toolRequests.forEach((Z, G) => {
    B[`tool_request_${G}_tokens`] = Z;
  });
  A.toolResults.forEach((Z, G) => {
    B[`tool_result_${G}_tokens`] = Z;
  });
  let Q = [...A.duplicateFileReads.values()].reduce((Z, G) => Z + G.tokens, 0);
  B.duplicate_read_tokens = Q;
  B.duplicate_read_file_count = A.duplicateFileReads.size;
  if (A.total > 0) {
    B.human_message_percent = Math.round(A.humanMessages / A.total * 100);
    B.assistant_message_percent = Math.round(A.assistantMessages / A.total * 100);
    B.local_command_output_percent = Math.round(A.localCommandOutputs / A.total * 100);
    B.duplicate_read_percent = Math.round(Q / A.total * 100);
    let Z = [...A.toolRequests.values()].reduce((Y, I) => Y + I, 0);
    let G = [...A.toolResults.values()].reduce((Y, I) => Y + I, 0);
    B.tool_request_percent = Math.round(Z / A.total * 100);
    B.tool_result_percent = Math.round(G / A.total * 100);
    A.toolRequests.forEach((Y, I) => {
      B[`tool_request_${I}_percent`] = Math.round(Y / A.total * 100);
    });
    A.toolResults.forEach((Y, I) => {
      B[`tool_result_${I}_percent`] = Math.round(Y / A.total * 100);
    });
  }
  return B;
}