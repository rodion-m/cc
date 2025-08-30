async *call(A, B) {
    let {
      abortController: Q,
      getToolPermissionContext: Z,
      readFileState: G,
      options: {
        isNonInteractiveSession: Y
      },
      setToolJSX: I,
      messages: W
    } = B;
    let J = "";
    let X = "";
    let F;
    let V = 0;
    let K = false;
    let H;
    try {
      let P = Z();
      let _ = Fj6({
        input: A,
        abortController: Q,
        setToolJSX: I,
        networkSandboxConfig: P.networkSandboxConfig
      });
      let b;
      do {
        b = await _.next();
        if (!b.done) {
          let j = b.value;
          yield {
            type: "progress",
            toolUseID: `bash-progress-${V++}`,
            data: {
              type: "bash_progress",
              output: j.output,
              elapsedTimeSeconds: j.elapsedTimeSeconds,
              totalLines: j.totalLines
            }
          };
        }
      } while (!b.done);
      H = b.value;
      Wj6(A.command, H.code);
      J += (H.stdout || "").trimEnd() + Ny1;
      F = h1B(A.command, H.code, H.stdout || "", H.stderr || "");
      if (F.isError) {
        X += (H.stderr || "").trimEnd() + Ny1;
        if (H.code !== 0) {
          X += `Exit code ${H.code}`;
        }
      } else {
        J += (H.stderr || "").trimEnd() + Ny1;
      }
      if (gj1(Z())) {
        X = hj1(X);
      }
      if (F.isError) {
        throw new VN(H.stdout, H.stderr, H.code, H.interrupted);
      }
      K = H.interrupted;
    } finally {
      if (I) {
        I(null);
      }
    }
    Ao2(A.command, J, Y).then(async P => {
      for (let _ of P) {
        let b = Aj6(_) ? _ : Bj6(BA(), _);
        try {
          if (!(await m6.validateInput({
            file_path: b
          })).result) {
            G.delete(b);
            continue;
          }
          await UM(m6.call({
            file_path: b
          }, B));
        } catch (j) {
          G.delete(b);
          w1(j);
        }
      }
      J1("tengu_bash_tool_haiku_file_paths_read", {
        filePathsExtracted: P.length,
        readFileStateSize: G.size,
        readFileStateValuesCharLength: jx(G).reduce((_, b) => {
          let j = G.get(b);
          return _ + (j?.content.length || 0);
        }, 0)
      });
    });
    let z = await Xj6(J, X, A.command, W || []);
    let D = z?.shouldSummarize === true;
    let C = z?.modelReason;
    let w = A.command.split(" ")[0];
    J1("tengu_bash_tool_command_executed", {
      command_type: w,
      stdout_length: J.length,
      stderr_length: X.length,
      exit_code: H.code,
      interrupted: K,
      summarization_attempted: z !== null,
      summarization_succeeded: D,
      summarization_duration_ms: z?.queryDurationMs,
      summarization_reason: !D && z ? z.reason : undefined,
      model_summarization_reason: C,
      summary_length: z?.shouldSummarize && z.summary ? z.summary.length : undefined
    });
    let {
      truncatedContent: L,
      isImage: N
    } = KM(yP(J));
    let {
      truncatedContent: T
    } = KM(yP(X));
    yield {
      type: "result",
      data: {
        stdout: L,
        stderr: T,
        summary: D ? z?.summary : undefined,
        rawOutputPath: D ? z?.rawOutputPath : undefined,
        interrupted: K,
        isImage: N,
        returnCodeInterpretation: F?.message,
        backgroundTaskId: H.backgroundTaskId
      }
    };
  }