function lU5() {
  let A = dZ();
  let B = [];
  if (A !== "firstParty") {
    let G = {
      bedrock: "AWS Bedrock",
      vertex: "Google Vertex AI"
    }[A];
    B.push({
      label: `API Provider: ${G}`,
      type: "info"
    });
  }
  if (A === "firstParty") {
    let G = process.env.ANTHROPIC_BASE_URL;
    if (G) {
      B.push({
        label: `Anthropic Base URL: ${G}`,
        type: "info"
      });
    }
  } else if (A === "bedrock") {
    let G = process.env.BEDROCK_BASE_URL;
    if (G) {
      B.push({
        label: `Bedrock Base URL: ${G}`,
        type: "info"
      });
    }
    B.push({
      label: `AWS Region: ${pp()}`,
      type: "info"
    });
    if (process.env.CLAUDE_CODE_SKIP_BEDROCK_AUTH) {
      B.push({
        label: "AWS auth skipped",
        type: "info"
      });
    }
  } else if (A === "vertex") {
    let G = process.env.VERTEX_BASE_URL;
    if (G) {
      B.push({
        label: `Vertex Base URL: ${G}`,
        type: "info"
      });
    }
    let Y = process.env.ANTHROPIC_VERTEX_PROJECT_ID;
    if (Y) {
      B.push({
        label: `GCP Project: ${Y}`,
        type: "info"
      });
    }
    B.push({
      label: `Default region: ${LR()}`,
      type: "info"
    });
    if (process.env.CLAUDE_CODE_SKIP_VERTEX_AUTH) {
      B.push({
        label: "GCP auth skipped",
        type: "info"
      });
    }
  }
  let Q = p61();
  if (Q) {
    B.push({
      label: `Proxy: ${Q}`,
      type: "info"
    });
  }
  let Z = KT();
  if (process.env.NODE_EXTRA_CA_CERTS) {
    B.push({
      label: `Additional CA cert(s): ${process.env.NODE_EXTRA_CA_CERTS}`,
      type: "info"
    });
  }
  if (Z) {
    if (Z.cert && process.env.CLAUDE_CODE_CLIENT_CERT) {
      B.push({
        label: `mTLS client cert: ${process.env.CLAUDE_CODE_CLIENT_CERT}`,
        type: "info"
      });
    }
    if (Z.key && process.env.CLAUDE_CODE_CLIENT_KEY) {
      B.push({
        label: `mTLS client key: ${process.env.CLAUDE_CODE_CLIENT_KEY}`,
        type: "info"
      });
    }
  }
  if (B.length === 0) {
    return null;
  }
  return {
    title: "API Configuration",
    command: "",
    items: B
  };
}