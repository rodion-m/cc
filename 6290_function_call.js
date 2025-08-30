async *call({
    file_path: A,
    offset: B = 1,
    limit: Q = undefined
  }, Z) {
    let {
      readFileState: G,
      options: {
        isNonInteractiveSession: Y
      },
      fileReadingLimits: I
    } = Z;
    let W = Cy1;
    let J = I?.maxTokens ?? X1B;
    let X = oH0.extname(A).toLowerCase().slice(1);
    let F = Uh(A);
    if (X === "ipynb") {
      let C = G1B(F);
      let w = JSON.stringify(C);
      if (w.length > W) {
        throw new Error(`Notebook content (${PJ(w.length)}) exceeds maximum allowed size (${PJ(W)}). Use ${I7} with jq to read specific portions:
  cat "${A}" | jq '.cells[:20]' # First 20 cells
  cat "${A}" | jq '.cells[100:120]' # Cells 100-120
  cat "${A}" | jq '.cells | length' # Count total cells
  cat "${A}" | jq '.cells[] | select(.cell_type=="code") | .source' # All code sources`);
      }
      await W1B(w, X, {
        isNonInteractiveSession: Y,
        maxSizeBytes: W,
        maxTokens: J
      });
      G.set(F, {
        content: w,
        timestamp: Date.now()
      });
      Z.nestedMemoryAttachmentTriggers?.add(F);
      yield {
        type: "result",
        data: {
          type: "notebook",
          file: {
            filePath: A,
            cells: C
          }
        }
      };
      return;
    }
    if (Dy1.has(X)) {
      let C = await DS6(F, X);
      if (Math.ceil(C.file.base64.length * 0.125) > J) {
        let L = await WS6(F, J);
        G.set(F, {
          content: L.file.base64,
          timestamp: Date.now()
        });
        Z.nestedMemoryAttachmentTriggers?.add(F);
        yield {
          type: "result",
          data: L
        };
        return;
      }
      G.set(F, {
        content: C.file.base64,
        timestamp: Date.now()
      });
      Z.nestedMemoryAttachmentTriggers?.add(F);
      yield {
        type: "result",
        data: C
      };
      return;
    }
    if (vi() && qz1(X)) {
      let C = await NXA(F);
      yield {
        type: "result",
        data: C,
        newMessages: [sA({
          content: [{
            type: "document",
            source: {
              type: "base64",
              media_type: "application/pdf",
              data: C.file.base64
            }
          }],
          isMeta: true
        })]
      };
      return;
    }
    let V = B === 0 ? 0 : B - 1;
    let {
      content: K,
      lineCount: H,
      totalLines: z
    } = vVA(F, V, Q);
    if (K.length > W) {
      throw new Error(tH0(K.length, W));
    }
    await W1B(K, X, {
      isNonInteractiveSession: Y,
      maxSizeBytes: W,
      maxTokens: J
    });
    G.set(F, {
      content: K,
      timestamp: Date.now()
    });
    Z.nestedMemoryAttachmentTriggers?.add(F);
    yield {
      type: "result",
      data: {
        type: "text",
        file: {
          filePath: A,
          content: K,
          numLines: H,
          startLine: B,
          totalLines: z
        }
      }
    };
  }