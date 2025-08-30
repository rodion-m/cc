async function NP0(A, B, Q) {
  x1(`Teleporting from URL: ${A}`);
  let Z = {};
  if (process.env.TELEPORT_HEADERS) {
    x1("Parsing TELEPORT_HEADERS from environment...");
    try {
      Z = JSON.parse(process.env.TELEPORT_HEADERS);
      x1(`Parsed ${Object.keys(Z).length} headers from TELEPORT_HEADERS`);
    } catch (G) {
      let Y = G instanceof Error ? G : new Error(String(G));
      w1(Y);
      zA(`Failed to parse TELEPORT_HEADERS: ${Y.message}`);
      let I = new nY(`Invalid JSON in TELEPORT_HEADERS: ${Y.message}`, o1.red(`Error: Invalid JSON in TELEPORT_HEADERS: ${Y.message}
`));
      if (Q) {
        await Q(I);
        throw I;
      }
      await t9(1);
    }
  } else {
    x1("No TELEPORT_HEADERS environment variable found");
  }
  if (B) {
    for (let [G, Y] of Object.entries(B)) {
      if (typeof Y !== "string") {
        let I = new Error(`Invalid header value for "${G}": headers must be strings, got ${typeof Y}`);
        w1(I);
        throw I;
      }
    }
    Z = {
      ...Z,
      ...B
    };
    x1(`Added ${Object.keys(B).length} additional headers`);
  }
  try {
    x1("Fetching conversation from remote URL...");
    let G = await ccB(A, Z);
    if (!G) {
      zA("Remote URL returned empty response");
      J1("tengu_teleport_resume_error", {
        error_type: "empty_response",
        url_type: A.startsWith("http") ? "http(s)" : "other"
      });
      let Y = new nY("Failed to load conversation from remote URL", o1.red(`Error: Failed to load conversation from remote URL
`));
      if (Q) {
        await Q(Y);
        throw Y;
      }
      await t9(1);
      throw new Error("Failed to load conversation");
    }
    x1("Successfully loaded conversation from remote URL");
    x1(`Response contains ${G.log?.length || 0} messages`);
    x1(`Response branch: ${G.branch || "none specified"}`);
    J1("tengu_teleport_resume_success", {
      messages_count: G.log?.length || 0,
      has_branch: !!G.branch
    });
    return await QS5(G.log, G.branch, Q);
  } catch (G) {
    let Y = G instanceof Error ? G : new Error(String(G));
    w1(Y);
    zA(`Error during remote URL teleport: ${Y.message}`);
    J1("tengu_teleport_resume_error", {
      error_type: "teleport_from_url_catch"
    });
    let I = new nY(Y.message, o1.red(`Error: ${Y.message}
`));
    if (Q) {
      await Q(I);
      throw I;
    }
    await t9(1);
    throw G;
  }
}