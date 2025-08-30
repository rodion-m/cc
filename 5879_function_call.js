async *call({
    todos: A
  }, B) {
    let Q = B.getTodos();
    B.setTodos(A.every(Z => Z.status === "completed") ? [] : A);
    yield {
      type: "result",
      data: {
        oldTodos: Q,
        newTodos: A
      }
    };
  }