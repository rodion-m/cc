Z$B => {
  Object.defineProperty(Z$B, "__esModule", {
    value: true
  });
  Z$B.validateRetryThrottling = B$B;
  Z$B.validateServiceConfig = Q$B;
  Z$B.extractAndSelectServiceConfig = Z65;
  var a45 = X1("os");
  var dx1 = d6();
  var cx1 = /^\d+(\.\d{1,9})?s$/;
  var s45 = "node";
  function r45(A) {
    if ("service" in A && A.service !== "") {
      if (typeof A.service !== "string") {
        throw new Error(`Invalid method config name: invalid service: expected type string, got ${typeof A.service}`);
      }
      if ("method" in A && A.method !== "") {
        if (typeof A.method !== "string") {
          throw new Error(`Invalid method config name: invalid method: expected type string, got ${typeof A.service}`);
        }
        return {
          service: A.service,
          method: A.method
        };
      } else {
        return {
          service: A.service
        };
      }
    } else {
      if ("method" in A && A.method !== undefined) {
        throw new Error("Invalid method config name: method set with empty or unset service");
      }
      return {};
    }
  }
  function o45(A) {
    if (!("maxAttempts" in A) || !Number.isInteger(A.maxAttempts) || A.maxAttempts < 2) {
      throw new Error("Invalid method config retry policy: maxAttempts must be an integer at least 2");
    }
    if (!("initialBackoff" in A) || typeof A.initialBackoff !== "string" || !cx1.test(A.initialBackoff)) {
      throw new Error("Invalid method config retry policy: initialBackoff must be a string consisting of a positive integer or decimal followed by s");
    }
    if (!("maxBackoff" in A) || typeof A.maxBackoff !== "string" || !cx1.test(A.maxBackoff)) {
      throw new Error("Invalid method config retry policy: maxBackoff must be a string consisting of a positive integer or decimal followed by s");
    }
    if (!("backoffMultiplier" in A) || typeof A.backoffMultiplier !== "number" || A.backoffMultiplier <= 0) {
      throw new Error("Invalid method config retry policy: backoffMultiplier must be a number greater than 0");
    }
    if (!("retryableStatusCodes" in A) || !Array.isArray(A.retryableStatusCodes)) {
      throw new Error("Invalid method config retry policy: retryableStatusCodes is required");
    }
    if (A.retryableStatusCodes.length === 0) {
      throw new Error("Invalid method config retry policy: retryableStatusCodes must be non-empty");
    }
    for (let B of A.retryableStatusCodes) {
      if (typeof B === "number") {
        if (!Object.values(dx1.Status).includes(B)) {
          throw new Error("Invalid method config retry policy: retryableStatusCodes value not in status code range");
        }
      } else if (typeof B === "string") {
        if (!Object.values(dx1.Status).includes(B.toUpperCase())) {
          throw new Error("Invalid method config retry policy: retryableStatusCodes value not a status code name");
        }
      } else {
        throw new Error("Invalid method config retry policy: retryableStatusCodes value must be a string or number");
      }
    }
    return {
      maxAttempts: A.maxAttempts,
      initialBackoff: A.initialBackoff,
      maxBackoff: A.maxBackoff,
      backoffMultiplier: A.backoffMultiplier,
      retryableStatusCodes: A.retryableStatusCodes
    };
  }
  function t45(A) {
    if (!("maxAttempts" in A) || !Number.isInteger(A.maxAttempts) || A.maxAttempts < 2) {
      throw new Error("Invalid method config hedging policy: maxAttempts must be an integer at least 2");
    }
    if ("hedgingDelay" in A && (typeof A.hedgingDelay !== "string" || !cx1.test(A.hedgingDelay))) {
      throw new Error("Invalid method config hedging policy: hedgingDelay must be a string consisting of a positive integer followed by s");
    }
    if ("nonFatalStatusCodes" in A && Array.isArray(A.nonFatalStatusCodes)) {
      for (let Q of A.nonFatalStatusCodes) {
        if (typeof Q === "number") {
          if (!Object.values(dx1.Status).includes(Q)) {
            throw new Error("Invalid method config hedging policy: nonFatalStatusCodes value not in status code range");
          }
        } else if (typeof Q === "string") {
          if (!Object.values(dx1.Status).includes(Q.toUpperCase())) {
            throw new Error("Invalid method config hedging policy: nonFatalStatusCodes value not a status code name");
          }
        } else {
          throw new Error("Invalid method config hedging policy: nonFatalStatusCodes value must be a string or number");
        }
      }
    }
    let B = {
      maxAttempts: A.maxAttempts
    };
    if (A.hedgingDelay) {
      B.hedgingDelay = A.hedgingDelay;
    }
    if (A.nonFatalStatusCodes) {
      B.nonFatalStatusCodes = A.nonFatalStatusCodes;
    }
    return B;
  }
  function e45(A) {
    let Q = {
      name: []
    };
    if (!("name" in A) || !Array.isArray(A.name)) {
      throw new Error("Invalid method config: invalid name array");
    }
    for (let Z of A.name) {
      Q.name.push(r45(Z));
    }
    if ("waitForReady" in A) {
      if (typeof A.waitForReady !== "boolean") {
        throw new Error("Invalid method config: invalid waitForReady");
      }
      Q.waitForReady = A.waitForReady;
    }
    if ("timeout" in A) {
      if (typeof A.timeout === "object") {
        if (!("seconds" in A.timeout) || typeof A.timeout.seconds !== "number") {
          throw new Error("Invalid method config: invalid timeout.seconds");
        }
        if (!("nanos" in A.timeout) || typeof A.timeout.nanos !== "number") {
          throw new Error("Invalid method config: invalid timeout.nanos");
        }
        Q.timeout = A.timeout;
      } else if (typeof A.timeout === "string" && cx1.test(A.timeout)) {
        let Z = A.timeout.substring(0, A.timeout.length - 1).split(".");
        Q.timeout = {
          seconds: Z[0] | 0,
          nanos: (Z[1] ?? 0) | 0
        };
      } else {
        throw new Error("Invalid method config: invalid timeout");
      }
    }
    if ("maxRequestBytes" in A) {
      if (typeof A.maxRequestBytes !== "number") {
        throw new Error("Invalid method config: invalid maxRequestBytes");
      }
      Q.maxRequestBytes = A.maxRequestBytes;
    }
    if ("maxResponseBytes" in A) {
      if (typeof A.maxResponseBytes !== "number") {
        throw new Error("Invalid method config: invalid maxRequestBytes");
      }
      Q.maxResponseBytes = A.maxResponseBytes;
    }
    if ("retryPolicy" in A) {
      if ("hedgingPolicy" in A) {
        throw new Error("Invalid method config: retryPolicy and hedgingPolicy cannot both be specified");
      } else {
        Q.retryPolicy = o45(A.retryPolicy);
      }
    } else if ("hedgingPolicy" in A) {
      Q.hedgingPolicy = t45(A.hedgingPolicy);
    }
    return Q;
  }
  function B$B(A) {
    if (!("maxTokens" in A) || typeof A.maxTokens !== "number" || A.maxTokens <= 0 || A.maxTokens > 1000) {
      throw new Error("Invalid retryThrottling: maxTokens must be a number in (0, 1000]");
    }
    if (!("tokenRatio" in A) || typeof A.tokenRatio !== "number" || A.tokenRatio <= 0) {
      throw new Error("Invalid retryThrottling: tokenRatio must be a number greater than 0");
    }
    return {
      maxTokens: +A.maxTokens.toFixed(3),
      tokenRatio: +A.tokenRatio.toFixed(3)
    };
  }
  function A65(A) {
    if (typeof A !== "object" || A === null) {
      throw new Error(`Invalid loadBalancingConfig: unexpected type ${typeof A}`);
    }
    let B = Object.keys(A);
    if (B.length > 1) {
      throw new Error(`Invalid loadBalancingConfig: unexpected multiple keys ${B}`);
    }
    if (B.length === 0) {
      throw new Error("Invalid loadBalancingConfig: load balancing policy name required");
    }
    return {
      [B[0]]: A[B[0]]
    };
  }
  function Q$B(A) {
    let B = {
      loadBalancingConfig: [],
      methodConfig: []
    };
    if ("loadBalancingPolicy" in A) {
      if (typeof A.loadBalancingPolicy === "string") {
        B.loadBalancingPolicy = A.loadBalancingPolicy;
      } else {
        throw new Error("Invalid service config: invalid loadBalancingPolicy");
      }
    }
    if ("loadBalancingConfig" in A) {
      if (Array.isArray(A.loadBalancingConfig)) {
        for (let Z of A.loadBalancingConfig) {
          B.loadBalancingConfig.push(A65(Z));
        }
      } else {
        throw new Error("Invalid service config: invalid loadBalancingConfig");
      }
    }
    if ("methodConfig" in A) {
      if (Array.isArray(A.methodConfig)) {
        for (let Z of A.methodConfig) {
          B.methodConfig.push(e45(Z));
        }
      }
    }
    if ("retryThrottling" in A) {
      B.retryThrottling = B$B(A.retryThrottling);
    }
    let Q = [];
    for (let Z of B.methodConfig) {
      for (let G of Z.name) {
        for (let Y of Q) {
          if (G.service === Y.service && G.method === Y.method) {
            throw new Error(`Invalid service config: duplicate name ${G.service}/${G.method}`);
          }
        }
        Q.push(G);
      }
    }
    return B;
  }
  function B65(A) {
    if (!("serviceConfig" in A)) {
      throw new Error("Invalid service config choice: missing service config");
    }
    let B = {
      serviceConfig: Q$B(A.serviceConfig)
    };
    if ("clientLanguage" in A) {
      if (Array.isArray(A.clientLanguage)) {
        B.clientLanguage = [];
        for (let Z of A.clientLanguage) {
          if (typeof Z === "string") {
            B.clientLanguage.push(Z);
          } else {
            throw new Error("Invalid service config choice: invalid clientLanguage");
          }
        }
      } else {
        throw new Error("Invalid service config choice: invalid clientLanguage");
      }
    }
    if ("clientHostname" in A) {
      if (Array.isArray(A.clientHostname)) {
        B.clientHostname = [];
        for (let Z of A.clientHostname) {
          if (typeof Z === "string") {
            B.clientHostname.push(Z);
          } else {
            throw new Error("Invalid service config choice: invalid clientHostname");
          }
        }
      } else {
        throw new Error("Invalid service config choice: invalid clientHostname");
      }
    }
    if ("percentage" in A) {
      if (typeof A.percentage === "number" && A.percentage >= 0 && A.percentage <= 100) {
        B.percentage = A.percentage;
      } else {
        throw new Error("Invalid service config choice: invalid percentage");
      }
    }
    let Q = ["clientLanguage", "percentage", "clientHostname", "serviceConfig"];
    for (let Z in A) {
      if (!Q.includes(Z)) {
        throw new Error(`Invalid service config choice: unexpected field ${Z}`);
      }
    }
    return B;
  }
  function Q65(A, B) {
    if (!Array.isArray(A)) {
      throw new Error("Invalid service config list");
    }
    for (let Q of A) {
      let Z = B65(Q);
      if (typeof Z.percentage === "number" && B > Z.percentage) {
        continue;
      }
      if (Array.isArray(Z.clientHostname)) {
        let G = false;
        for (let Y of Z.clientHostname) {
          if (Y === a45.hostname()) {
            G = true;
          }
        }
        if (!G) {
          continue;
        }
      }
      if (Array.isArray(Z.clientLanguage)) {
        let G = false;
        for (let Y of Z.clientLanguage) {
          if (Y === s45) {
            G = true;
          }
        }
        if (!G) {
          continue;
        }
      }
      return Z.serviceConfig;
    }
    throw new Error("No matching service config found");
  }
  function Z65(A, B) {
    for (let Q of A) {
      if (Q.length > 0 && Q[0].startsWith("grpc_config=")) {
        let Z = Q.join("").substring(12);
        let G = JSON.parse(Z);
        return Q65(G, B);
      }
    }
    return null;
  }
}