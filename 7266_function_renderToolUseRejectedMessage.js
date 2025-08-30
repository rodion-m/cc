renderToolUseRejectedMessage(A, {
    verbose: B
  }) {
    return u3.createElement(uPB, {
      notebook_path: A.notebook_path,
      cell_id: A.cell_id,
      new_source: A.new_source,
      cell_type: A.cell_type,
      edit_mode: A.edit_mode,
      verbose: B
    });
  }