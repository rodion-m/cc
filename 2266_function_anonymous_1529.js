(sp8, jc2) => {
  var {
    defineProperty: RS1,
    getOwnPropertyDescriptor: KX6,
    getOwnPropertyNames: HX6
  } = Object;
  var zX6 = Object.prototype.hasOwnProperty;
  var f1 = (A, B) => RS1(A, "name", {
    value: B,
    configurable: true
  });
  var DX6 = (A, B) => {
    for (var Q in B) {
      RS1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var CX6 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of HX6(B)) {
        if (!zX6.call(A, G) && G !== Q) {
          RS1(A, G, {
            get: () => B[G],
            enumerable: !(Z = KX6(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var UX6 = A => CX6(RS1({}, "__esModule", {
    value: true
  }), A);
  var zd2 = {};
  DX6(zd2, {
    AccessDeniedException: () => Cd2,
    ApplyGuardrailCommand: () => qc2,
    ApplyGuardrailRequestFilterSensitiveLog: () => _d2,
    AsyncInvokeOutputDataConfig: () => BF0,
    AsyncInvokeStatus: () => PX6,
    AsyncInvokeSummaryFilterSensitiveLog: () => Sd2,
    BedrockRuntime: () => Sc2,
    BedrockRuntimeClient: () => KF0,
    BedrockRuntimeServiceException: () => rK,
    BidirectionalInputPayloadPartFilterSensitiveLog: () => DF6,
    BidirectionalOutputPayloadPartFilterSensitiveLog: () => UF6,
    CachePointType: () => sX6,
    ConflictException: () => wd2,
    ContentBlock: () => qS1,
    ContentBlockDelta: () => IF0,
    ContentBlockDeltaEventFilterSensitiveLog: () => ud2,
    ContentBlockDeltaFilterSensitiveLog: () => gd2,
    ContentBlockFilterSensitiveLog: () => xd2,
    ContentBlockStart: () => WF0,
    ConversationRole: () => QF6,
    ConverseCommand: () => Nc2,
    ConverseOutput: () => GF0,
    ConverseOutputFilterSensitiveLog: () => bd2,
    ConverseRequestFilterSensitiveLog: () => vd2,
    ConverseResponseFilterSensitiveLog: () => fd2,
    ConverseStreamCommand: () => Lc2,
    ConverseStreamOutput: () => JF0,
    ConverseStreamOutputFilterSensitiveLog: () => zF6,
    ConverseStreamRequestFilterSensitiveLog: () => hd2,
    ConverseStreamResponseFilterSensitiveLog: () => md2,
    DocumentFormat: () => rX6,
    DocumentSource: () => zS1,
    GetAsyncInvokeCommand: () => Mc2,
    GetAsyncInvokeResponseFilterSensitiveLog: () => Pd2,
    GuardrailAction: () => vX6,
    GuardrailContentBlock: () => HS1,
    GuardrailContentBlockFilterSensitiveLog: () => kd2,
    GuardrailContentFilterConfidence: () => fX6,
    GuardrailContentFilterStrength: () => hX6,
    GuardrailContentFilterType: () => gX6,
    GuardrailContentPolicyAction: () => bX6,
    GuardrailContentQualifier: () => kX6,
    GuardrailContentSource: () => xX6,
    GuardrailContextualGroundingFilterType: () => mX6,
    GuardrailContextualGroundingPolicyAction: () => uX6,
    GuardrailConverseContentBlock: () => CS1,
    GuardrailConverseContentBlockFilterSensitiveLog: () => HF0,
    GuardrailConverseContentQualifier: () => tX6,
    GuardrailConverseImageBlockFilterSensitiveLog: () => FF6,
    GuardrailConverseImageFormat: () => oX6,
    GuardrailConverseImageSource: () => DS1,
    GuardrailConverseImageSourceFilterSensitiveLog: () => XF6,
    GuardrailImageBlockFilterSensitiveLog: () => JF6,
    GuardrailImageFormat: () => yX6,
    GuardrailImageSource: () => KS1,
    GuardrailImageSourceFilterSensitiveLog: () => WF6,
    GuardrailManagedWordType: () => nX6,
    GuardrailOutputScope: () => _X6,
    GuardrailPiiEntityType: () => cX6,
    GuardrailSensitiveInformationPolicyAction: () => dX6,
    GuardrailStreamProcessingMode: () => YF6,
    GuardrailTopicPolicyAction: () => lX6,
    GuardrailTopicType: () => pX6,
    GuardrailTrace: () => aX6,
    GuardrailWordPolicyAction: () => iX6,
    ImageFormat: () => eX6,
    ImageSource: () => US1,
    InternalServerException: () => Ud2,
    InvokeModelCommand: () => Oc2,
    InvokeModelRequestFilterSensitiveLog: () => dd2,
    InvokeModelResponseFilterSensitiveLog: () => cd2,
    InvokeModelWithBidirectionalStreamCommand: () => Rc2,
    InvokeModelWithBidirectionalStreamInput: () => OS1,
    InvokeModelWithBidirectionalStreamInputFilterSensitiveLog: () => CF6,
    InvokeModelWithBidirectionalStreamOutput: () => XF0,
    InvokeModelWithBidirectionalStreamOutputFilterSensitiveLog: () => EF6,
    InvokeModelWithBidirectionalStreamRequestFilterSensitiveLog: () => ld2,
    InvokeModelWithBidirectionalStreamResponseFilterSensitiveLog: () => pd2,
    InvokeModelWithResponseStreamCommand: () => Tc2,
    InvokeModelWithResponseStreamRequestFilterSensitiveLog: () => id2,
    InvokeModelWithResponseStreamResponseFilterSensitiveLog: () => nd2,
    ListAsyncInvokesCommand: () => qF0,
    ListAsyncInvokesResponseFilterSensitiveLog: () => jd2,
    MessageFilterSensitiveLog: () => TS1,
    ModelErrorException: () => Md2,
    ModelNotReadyException: () => Od2,
    ModelStreamErrorException: () => Td2,
    ModelTimeoutException: () => Rd2,
    PayloadPartFilterSensitiveLog: () => $F6,
    PerformanceConfigLatency: () => ZF6,
    PromptVariableValues: () => QF0,
    ReasoningContentBlock: () => ES1,
    ReasoningContentBlockDelta: () => YF0,
    ReasoningContentBlockDeltaFilterSensitiveLog: () => HF6,
    ReasoningContentBlockFilterSensitiveLog: () => KF6,
    ReasoningTextBlockFilterSensitiveLog: () => VF6,
    ResourceNotFoundException: () => qd2,
    ResponseStream: () => FF0,
    ResponseStreamFilterSensitiveLog: () => wF6,
    ServiceQuotaExceededException: () => Nd2,
    ServiceUnavailableException: () => Ld2,
    SortAsyncInvocationBy: () => SX6,
    SortOrder: () => jX6,
    StartAsyncInvokeCommand: () => Pc2,
    StartAsyncInvokeRequestFilterSensitiveLog: () => yd2,
    StopReason: () => GF6,
    SystemContentBlock: () => NS1,
    SystemContentBlockFilterSensitiveLog: () => zF0,
    ThrottlingException: () => Ed2,
    Tool: () => MS1,
    ToolChoice: () => ZF0,
    ToolInputSchema: () => LS1,
    ToolResultContentBlock: () => wS1,
    ToolResultStatus: () => BF6,
    Trace: () => IF6,
    ValidationException: () => $d2,
    VideoFormat: () => AF6,
    VideoSource: () => $S1,
    __Client: () => e1.Client,
    paginateListAsyncInvokes: () => FK6
  });
  jc2.exports = UX6(zd2);
  var Dd2 = jh2();
  var Bd2 = X41();
  var EX6 = F41();
  var $X6 = V41();
  var Qd2 = tn();
  var wX6 = $4();
  var sz = zB();
  var qX6 = _h2();
  var NX6 = aY();
  var AM = y6();
  var Zd2 = g4();
  var Gd2 = RX0();
  var LX6 = f1(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "bedrock"
    });
  }, "resolveClientEndpointParameters");
  var $P = {
    UseFIPS: {
      type: "builtInParams",
      name: "useFipsEndpoint"
    },
    Endpoint: {
      type: "builtInParams",
      name: "endpoint"
    },
    Region: {
      type: "builtInParams",
      name: "region"
    },
    UseDualStack: {
      type: "builtInParams",
      name: "useDualstackEndpoint"
    }
  };
  var MX6 = am2();
  var Yd2 = R41();
  var Id2 = Ad2();
  var e1 = K31();
  var OX6 = f1(A => {
    let {
      httpAuthSchemes: B,
      httpAuthSchemeProvider: Q,
      credentials: Z
    } = A;
    return {
      setHttpAuthScheme(G) {
        let Y = B.findIndex(I => I.schemeId === G.schemeId);
        if (Y === -1) {
          B.push(G);
        } else {
          B.splice(Y, 1, G);
        }
      },
      httpAuthSchemes() {
        return B;
      },
      setHttpAuthSchemeProvider(G) {
        Q = G;
      },
      httpAuthSchemeProvider() {
        return Q;
      },
      setCredentials(G) {
        Z = G;
      },
      credentials() {
        return Z;
      }
    };
  }, "getHttpAuthExtensionConfiguration");
  var RX6 = f1(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var TX6 = f1((A, B) => {
    let Q = Object.assign(Yd2.getAwsRegionExtensionConfiguration(A), e1.getDefaultExtensionConfiguration(A), Id2.getHttpHandlerExtensionConfiguration(A), OX6(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, Yd2.resolveAwsRegionExtensionConfiguration(Q), e1.resolveDefaultRuntimeConfig(Q), Id2.resolveHttpHandlerRuntimeConfig(Q), RX6(Q));
  }, "resolveRuntimeExtensions");
  var KF0 = class extends e1.Client {
    static {
      f1(this, "BedrockRuntimeClient");
    }
    config;
    constructor(...[A]) {
      let B = MX6.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = LX6(B);
      let Z = Qd2.resolveUserAgentConfig(Q);
      let G = Zd2.resolveRetryConfig(Z);
      let Y = wX6.resolveRegionConfig(G);
      let I = Bd2.resolveHostHeaderConfig(Y);
      let W = AM.resolveEndpointConfig(I);
      let J = qX6.resolveEventStreamSerdeConfig(W);
      let X = Gd2.resolveHttpAuthSchemeConfig(J);
      let F = Dd2.resolveEventStreamConfig(X);
      let V = TX6(F, A?.extensions || []);
      this.config = V;
      this.middlewareStack.use(Qd2.getUserAgentPlugin(this.config));
      this.middlewareStack.use(Zd2.getRetryPlugin(this.config));
      this.middlewareStack.use(NX6.getContentLengthPlugin(this.config));
      this.middlewareStack.use(Bd2.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(EX6.getLoggerPlugin(this.config));
      this.middlewareStack.use($X6.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(sz.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: Gd2.defaultBedrockRuntimeHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: f1(async K => new sz.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": K.credentials
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(sz.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var wP = S7();
  var rK = class A extends e1.ServiceException {
    static {
      f1(this, "BedrockRuntimeServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var Cd2 = class A extends rK {
    static {
      f1(this, "AccessDeniedException");
    }
    name = "AccessDeniedException";
    $fault = "client";
    constructor(B) {
      super({
        name: "AccessDeniedException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var BF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.s3OutputDataConfig !== undefined) {
        return Q.s3OutputDataConfig(B.s3OutputDataConfig);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(BF0 ||= {});
  var PX6 = {
    COMPLETED: "Completed",
    FAILED: "Failed",
    IN_PROGRESS: "InProgress"
  };
  var Ud2 = class A extends rK {
    static {
      f1(this, "InternalServerException");
    }
    name = "InternalServerException";
    $fault = "server";
    constructor(B) {
      super({
        name: "InternalServerException",
        $fault: "server",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var Ed2 = class A extends rK {
    static {
      f1(this, "ThrottlingException");
    }
    name = "ThrottlingException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ThrottlingException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var $d2 = class A extends rK {
    static {
      f1(this, "ValidationException");
    }
    name = "ValidationException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ValidationException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var SX6 = {
    SUBMISSION_TIME: "SubmissionTime"
  };
  var jX6 = {
    ASCENDING: "Ascending",
    DESCENDING: "Descending"
  };
  var wd2 = class A extends rK {
    static {
      f1(this, "ConflictException");
    }
    name = "ConflictException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ConflictException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var qd2 = class A extends rK {
    static {
      f1(this, "ResourceNotFoundException");
    }
    name = "ResourceNotFoundException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ResourceNotFoundException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var Nd2 = class A extends rK {
    static {
      f1(this, "ServiceQuotaExceededException");
    }
    name = "ServiceQuotaExceededException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ServiceQuotaExceededException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var Ld2 = class A extends rK {
    static {
      f1(this, "ServiceUnavailableException");
    }
    name = "ServiceUnavailableException";
    $fault = "server";
    constructor(B) {
      super({
        name: "ServiceUnavailableException",
        $fault: "server",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var yX6 = {
    JPEG: "jpeg",
    PNG: "png"
  };
  var KS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.bytes !== undefined) {
        return Q.bytes(B.bytes);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(KS1 ||= {});
  var kX6 = {
    GROUNDING_SOURCE: "grounding_source",
    GUARD_CONTENT: "guard_content",
    QUERY: "query"
  };
  var HS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.text !== undefined) {
        return Q.text(B.text);
      }
      if (B.image !== undefined) {
        return Q.image(B.image);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(HS1 ||= {});
  var _X6 = {
    FULL: "FULL",
    INTERVENTIONS: "INTERVENTIONS"
  };
  var xX6 = {
    INPUT: "INPUT",
    OUTPUT: "OUTPUT"
  };
  var vX6 = {
    GUARDRAIL_INTERVENED: "GUARDRAIL_INTERVENED",
    NONE: "NONE"
  };
  var bX6 = {
    BLOCKED: "BLOCKED",
    NONE: "NONE"
  };
  var fX6 = {
    HIGH: "HIGH",
    LOW: "LOW",
    MEDIUM: "MEDIUM",
    NONE: "NONE"
  };
  var hX6 = {
    HIGH: "HIGH",
    LOW: "LOW",
    MEDIUM: "MEDIUM",
    NONE: "NONE"
  };
  var gX6 = {
    HATE: "HATE",
    INSULTS: "INSULTS",
    MISCONDUCT: "MISCONDUCT",
    PROMPT_ATTACK: "PROMPT_ATTACK",
    SEXUAL: "SEXUAL",
    VIOLENCE: "VIOLENCE"
  };
  var uX6 = {
    BLOCKED: "BLOCKED",
    NONE: "NONE"
  };
  var mX6 = {
    GROUNDING: "GROUNDING",
    RELEVANCE: "RELEVANCE"
  };
  var dX6 = {
    ANONYMIZED: "ANONYMIZED",
    BLOCKED: "BLOCKED",
    NONE: "NONE"
  };
  var cX6 = {
    ADDRESS: "ADDRESS",
    AGE: "AGE",
    AWS_ACCESS_KEY: "AWS_ACCESS_KEY",
    AWS_SECRET_KEY: "AWS_SECRET_KEY",
    CA_HEALTH_NUMBER: "CA_HEALTH_NUMBER",
    CA_SOCIAL_INSURANCE_NUMBER: "CA_SOCIAL_INSURANCE_NUMBER",
    CREDIT_DEBIT_CARD_CVV: "CREDIT_DEBIT_CARD_CVV",
    CREDIT_DEBIT_CARD_EXPIRY: "CREDIT_DEBIT_CARD_EXPIRY",
    CREDIT_DEBIT_CARD_NUMBER: "CREDIT_DEBIT_CARD_NUMBER",
    DRIVER_ID: "DRIVER_ID",
    EMAIL: "EMAIL",
    INTERNATIONAL_BANK_ACCOUNT_NUMBER: "INTERNATIONAL_BANK_ACCOUNT_NUMBER",
    IP_ADDRESS: "IP_ADDRESS",
    LICENSE_PLATE: "LICENSE_PLATE",
    MAC_ADDRESS: "MAC_ADDRESS",
    NAME: "NAME",
    PASSWORD: "PASSWORD",
    PHONE: "PHONE",
    PIN: "PIN",
    SWIFT_CODE: "SWIFT_CODE",
    UK_NATIONAL_HEALTH_SERVICE_NUMBER: "UK_NATIONAL_HEALTH_SERVICE_NUMBER",
    UK_NATIONAL_INSURANCE_NUMBER: "UK_NATIONAL_INSURANCE_NUMBER",
    UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER: "UK_UNIQUE_TAXPAYER_REFERENCE_NUMBER",
    URL: "URL",
    USERNAME: "USERNAME",
    US_BANK_ACCOUNT_NUMBER: "US_BANK_ACCOUNT_NUMBER",
    US_BANK_ROUTING_NUMBER: "US_BANK_ROUTING_NUMBER",
    US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER: "US_INDIVIDUAL_TAX_IDENTIFICATION_NUMBER",
    US_PASSPORT_NUMBER: "US_PASSPORT_NUMBER",
    US_SOCIAL_SECURITY_NUMBER: "US_SOCIAL_SECURITY_NUMBER",
    VEHICLE_IDENTIFICATION_NUMBER: "VEHICLE_IDENTIFICATION_NUMBER"
  };
  var lX6 = {
    BLOCKED: "BLOCKED",
    NONE: "NONE"
  };
  var pX6 = {
    DENY: "DENY"
  };
  var iX6 = {
    BLOCKED: "BLOCKED",
    NONE: "NONE"
  };
  var nX6 = {
    PROFANITY: "PROFANITY"
  };
  var aX6 = {
    DISABLED: "disabled",
    ENABLED: "enabled",
    ENABLED_FULL: "enabled_full"
  };
  var sX6 = {
    DEFAULT: "default"
  };
  var rX6 = {
    CSV: "csv",
    DOC: "doc",
    DOCX: "docx",
    HTML: "html",
    MD: "md",
    PDF: "pdf",
    TXT: "txt",
    XLS: "xls",
    XLSX: "xlsx"
  };
  var zS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.bytes !== undefined) {
        return Q.bytes(B.bytes);
      }
      if (B.s3Location !== undefined) {
        return Q.s3Location(B.s3Location);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(zS1 ||= {});
  var oX6 = {
    JPEG: "jpeg",
    PNG: "png"
  };
  var DS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.bytes !== undefined) {
        return Q.bytes(B.bytes);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(DS1 ||= {});
  var tX6 = {
    GROUNDING_SOURCE: "grounding_source",
    GUARD_CONTENT: "guard_content",
    QUERY: "query"
  };
  var CS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.text !== undefined) {
        return Q.text(B.text);
      }
      if (B.image !== undefined) {
        return Q.image(B.image);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(CS1 ||= {});
  var eX6 = {
    GIF: "gif",
    JPEG: "jpeg",
    PNG: "png",
    WEBP: "webp"
  };
  var US1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.bytes !== undefined) {
        return Q.bytes(B.bytes);
      }
      if (B.s3Location !== undefined) {
        return Q.s3Location(B.s3Location);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(US1 ||= {});
  var ES1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.reasoningText !== undefined) {
        return Q.reasoningText(B.reasoningText);
      }
      if (B.redactedContent !== undefined) {
        return Q.redactedContent(B.redactedContent);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(ES1 ||= {});
  var AF6 = {
    FLV: "flv",
    MKV: "mkv",
    MOV: "mov",
    MP4: "mp4",
    MPEG: "mpeg",
    MPG: "mpg",
    THREE_GP: "three_gp",
    WEBM: "webm",
    WMV: "wmv"
  };
  var $S1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.bytes !== undefined) {
        return Q.bytes(B.bytes);
      }
      if (B.s3Location !== undefined) {
        return Q.s3Location(B.s3Location);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })($S1 ||= {});
  var wS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.json !== undefined) {
        return Q.json(B.json);
      }
      if (B.text !== undefined) {
        return Q.text(B.text);
      }
      if (B.image !== undefined) {
        return Q.image(B.image);
      }
      if (B.document !== undefined) {
        return Q.document(B.document);
      }
      if (B.video !== undefined) {
        return Q.video(B.video);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(wS1 ||= {});
  var BF6 = {
    ERROR: "error",
    SUCCESS: "success"
  };
  var qS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.text !== undefined) {
        return Q.text(B.text);
      }
      if (B.image !== undefined) {
        return Q.image(B.image);
      }
      if (B.document !== undefined) {
        return Q.document(B.document);
      }
      if (B.video !== undefined) {
        return Q.video(B.video);
      }
      if (B.toolUse !== undefined) {
        return Q.toolUse(B.toolUse);
      }
      if (B.toolResult !== undefined) {
        return Q.toolResult(B.toolResult);
      }
      if (B.guardContent !== undefined) {
        return Q.guardContent(B.guardContent);
      }
      if (B.cachePoint !== undefined) {
        return Q.cachePoint(B.cachePoint);
      }
      if (B.reasoningContent !== undefined) {
        return Q.reasoningContent(B.reasoningContent);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(qS1 ||= {});
  var QF6 = {
    ASSISTANT: "assistant",
    USER: "user"
  };
  var ZF6 = {
    OPTIMIZED: "optimized",
    STANDARD: "standard"
  };
  var QF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.text !== undefined) {
        return Q.text(B.text);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(QF0 ||= {});
  var NS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.text !== undefined) {
        return Q.text(B.text);
      }
      if (B.guardContent !== undefined) {
        return Q.guardContent(B.guardContent);
      }
      if (B.cachePoint !== undefined) {
        return Q.cachePoint(B.cachePoint);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(NS1 ||= {});
  var ZF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.auto !== undefined) {
        return Q.auto(B.auto);
      }
      if (B.any !== undefined) {
        return Q.any(B.any);
      }
      if (B.tool !== undefined) {
        return Q.tool(B.tool);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(ZF0 ||= {});
  var LS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.json !== undefined) {
        return Q.json(B.json);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(LS1 ||= {});
  var MS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.toolSpec !== undefined) {
        return Q.toolSpec(B.toolSpec);
      }
      if (B.cachePoint !== undefined) {
        return Q.cachePoint(B.cachePoint);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(MS1 ||= {});
  var GF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.message !== undefined) {
        return Q.message(B.message);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(GF0 ||= {});
  var GF6 = {
    CONTENT_FILTERED: "content_filtered",
    END_TURN: "end_turn",
    GUARDRAIL_INTERVENED: "guardrail_intervened",
    MAX_TOKENS: "max_tokens",
    STOP_SEQUENCE: "stop_sequence",
    TOOL_USE: "tool_use"
  };
  var Md2 = class A extends rK {
    static {
      f1(this, "ModelErrorException");
    }
    name = "ModelErrorException";
    $fault = "client";
    originalStatusCode;
    resourceName;
    constructor(B) {
      super({
        name: "ModelErrorException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.originalStatusCode = B.originalStatusCode;
      this.resourceName = B.resourceName;
    }
  };
  var Od2 = class A extends rK {
    static {
      f1(this, "ModelNotReadyException");
    }
    name = "ModelNotReadyException";
    $fault = "client";
    $retryable = {};
    constructor(B) {
      super({
        name: "ModelNotReadyException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var Rd2 = class A extends rK {
    static {
      f1(this, "ModelTimeoutException");
    }
    name = "ModelTimeoutException";
    $fault = "client";
    constructor(B) {
      super({
        name: "ModelTimeoutException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var YF6 = {
    ASYNC: "async",
    SYNC: "sync"
  };
  var YF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.text !== undefined) {
        return Q.text(B.text);
      }
      if (B.redactedContent !== undefined) {
        return Q.redactedContent(B.redactedContent);
      }
      if (B.signature !== undefined) {
        return Q.signature(B.signature);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(YF0 ||= {});
  var IF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.text !== undefined) {
        return Q.text(B.text);
      }
      if (B.toolUse !== undefined) {
        return Q.toolUse(B.toolUse);
      }
      if (B.reasoningContent !== undefined) {
        return Q.reasoningContent(B.reasoningContent);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(IF0 ||= {});
  var WF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.toolUse !== undefined) {
        return Q.toolUse(B.toolUse);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(WF0 ||= {});
  var Td2 = class A extends rK {
    static {
      f1(this, "ModelStreamErrorException");
    }
    name = "ModelStreamErrorException";
    $fault = "client";
    originalStatusCode;
    originalMessage;
    constructor(B) {
      super({
        name: "ModelStreamErrorException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.originalStatusCode = B.originalStatusCode;
      this.originalMessage = B.originalMessage;
    }
  };
  var JF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.messageStart !== undefined) {
        return Q.messageStart(B.messageStart);
      }
      if (B.contentBlockStart !== undefined) {
        return Q.contentBlockStart(B.contentBlockStart);
      }
      if (B.contentBlockDelta !== undefined) {
        return Q.contentBlockDelta(B.contentBlockDelta);
      }
      if (B.contentBlockStop !== undefined) {
        return Q.contentBlockStop(B.contentBlockStop);
      }
      if (B.messageStop !== undefined) {
        return Q.messageStop(B.messageStop);
      }
      if (B.metadata !== undefined) {
        return Q.metadata(B.metadata);
      }
      if (B.internalServerException !== undefined) {
        return Q.internalServerException(B.internalServerException);
      }
      if (B.modelStreamErrorException !== undefined) {
        return Q.modelStreamErrorException(B.modelStreamErrorException);
      }
      if (B.validationException !== undefined) {
        return Q.validationException(B.validationException);
      }
      if (B.throttlingException !== undefined) {
        return Q.throttlingException(B.throttlingException);
      }
      if (B.serviceUnavailableException !== undefined) {
        return Q.serviceUnavailableException(B.serviceUnavailableException);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(JF0 ||= {});
  var IF6 = {
    DISABLED: "DISABLED",
    ENABLED: "ENABLED",
    ENABLED_FULL: "ENABLED_FULL"
  };
  var OS1;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.chunk !== undefined) {
        return Q.chunk(B.chunk);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(OS1 ||= {});
  var XF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.chunk !== undefined) {
        return Q.chunk(B.chunk);
      }
      if (B.internalServerException !== undefined) {
        return Q.internalServerException(B.internalServerException);
      }
      if (B.modelStreamErrorException !== undefined) {
        return Q.modelStreamErrorException(B.modelStreamErrorException);
      }
      if (B.validationException !== undefined) {
        return Q.validationException(B.validationException);
      }
      if (B.throttlingException !== undefined) {
        return Q.throttlingException(B.throttlingException);
      }
      if (B.modelTimeoutException !== undefined) {
        return Q.modelTimeoutException(B.modelTimeoutException);
      }
      if (B.serviceUnavailableException !== undefined) {
        return Q.serviceUnavailableException(B.serviceUnavailableException);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(XF0 ||= {});
  var FF0;
  (A => {
    A.visit = f1((B, Q) => {
      if (B.chunk !== undefined) {
        return Q.chunk(B.chunk);
      }
      if (B.internalServerException !== undefined) {
        return Q.internalServerException(B.internalServerException);
      }
      if (B.modelStreamErrorException !== undefined) {
        return Q.modelStreamErrorException(B.modelStreamErrorException);
      }
      if (B.validationException !== undefined) {
        return Q.validationException(B.validationException);
      }
      if (B.throttlingException !== undefined) {
        return Q.throttlingException(B.throttlingException);
      }
      if (B.modelTimeoutException !== undefined) {
        return Q.modelTimeoutException(B.modelTimeoutException);
      }
      if (B.serviceUnavailableException !== undefined) {
        return Q.serviceUnavailableException(B.serviceUnavailableException);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(FF0 ||= {});
  var Pd2 = f1(A => ({
    ...A,
    ...(A.failureMessage && {
      failureMessage: e1.SENSITIVE_STRING
    }),
    ...(A.outputDataConfig && {
      outputDataConfig: A.outputDataConfig
    })
  }), "GetAsyncInvokeResponseFilterSensitiveLog");
  var Sd2 = f1(A => ({
    ...A,
    ...(A.failureMessage && {
      failureMessage: e1.SENSITIVE_STRING
    }),
    ...(A.outputDataConfig && {
      outputDataConfig: A.outputDataConfig
    })
  }), "AsyncInvokeSummaryFilterSensitiveLog");
  var jd2 = f1(A => ({
    ...A,
    ...(A.asyncInvokeSummaries && {
      asyncInvokeSummaries: A.asyncInvokeSummaries.map(B => Sd2(B))
    })
  }), "ListAsyncInvokesResponseFilterSensitiveLog");
  var yd2 = f1(A => ({
    ...A,
    ...(A.modelInput && {
      modelInput: e1.SENSITIVE_STRING
    }),
    ...(A.outputDataConfig && {
      outputDataConfig: A.outputDataConfig
    })
  }), "StartAsyncInvokeRequestFilterSensitiveLog");
  var WF6 = f1(A => {
    if (A.bytes !== undefined) {
      return {
        bytes: A.bytes
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "GuardrailImageSourceFilterSensitiveLog");
  var JF6 = f1(A => ({
    ...A,
    ...(A.source && {
      source: e1.SENSITIVE_STRING
    })
  }), "GuardrailImageBlockFilterSensitiveLog");
  var kd2 = f1(A => {
    if (A.text !== undefined) {
      return {
        text: A.text
      };
    }
    if (A.image !== undefined) {
      return {
        image: e1.SENSITIVE_STRING
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "GuardrailContentBlockFilterSensitiveLog");
  var _d2 = f1(A => ({
    ...A,
    ...(A.content && {
      content: A.content.map(B => kd2(B))
    })
  }), "ApplyGuardrailRequestFilterSensitiveLog");
  var XF6 = f1(A => {
    if (A.bytes !== undefined) {
      return {
        bytes: A.bytes
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "GuardrailConverseImageSourceFilterSensitiveLog");
  var FF6 = f1(A => ({
    ...A,
    ...(A.source && {
      source: e1.SENSITIVE_STRING
    })
  }), "GuardrailConverseImageBlockFilterSensitiveLog");
  var HF0 = f1(A => {
    if (A.text !== undefined) {
      return {
        text: A.text
      };
    }
    if (A.image !== undefined) {
      return {
        image: e1.SENSITIVE_STRING
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "GuardrailConverseContentBlockFilterSensitiveLog");
  var VF6 = f1(A => ({
    ...A
  }), "ReasoningTextBlockFilterSensitiveLog");
  var KF6 = f1(A => {
    if (A.reasoningText !== undefined) {
      return {
        reasoningText: e1.SENSITIVE_STRING
      };
    }
    if (A.redactedContent !== undefined) {
      return {
        redactedContent: A.redactedContent
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "ReasoningContentBlockFilterSensitiveLog");
  var xd2 = f1(A => {
    if (A.text !== undefined) {
      return {
        text: A.text
      };
    }
    if (A.image !== undefined) {
      return {
        image: A.image
      };
    }
    if (A.document !== undefined) {
      return {
        document: A.document
      };
    }
    if (A.video !== undefined) {
      return {
        video: A.video
      };
    }
    if (A.toolUse !== undefined) {
      return {
        toolUse: A.toolUse
      };
    }
    if (A.toolResult !== undefined) {
      return {
        toolResult: A.toolResult
      };
    }
    if (A.guardContent !== undefined) {
      return {
        guardContent: HF0(A.guardContent)
      };
    }
    if (A.cachePoint !== undefined) {
      return {
        cachePoint: A.cachePoint
      };
    }
    if (A.reasoningContent !== undefined) {
      return {
        reasoningContent: e1.SENSITIVE_STRING
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "ContentBlockFilterSensitiveLog");
  var TS1 = f1(A => ({
    ...A,
    ...(A.content && {
      content: A.content.map(B => xd2(B))
    })
  }), "MessageFilterSensitiveLog");
  var zF0 = f1(A => {
    if (A.text !== undefined) {
      return {
        text: A.text
      };
    }
    if (A.guardContent !== undefined) {
      return {
        guardContent: HF0(A.guardContent)
      };
    }
    if (A.cachePoint !== undefined) {
      return {
        cachePoint: A.cachePoint
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "SystemContentBlockFilterSensitiveLog");
  var vd2 = f1(A => ({
    ...A,
    ...(A.messages && {
      messages: A.messages.map(B => TS1(B))
    }),
    ...(A.system && {
      system: A.system.map(B => zF0(B))
    }),
    ...(A.toolConfig && {
      toolConfig: A.toolConfig
    }),
    ...(A.promptVariables && {
      promptVariables: e1.SENSITIVE_STRING
    }),
    ...(A.requestMetadata && {
      requestMetadata: e1.SENSITIVE_STRING
    })
  }), "ConverseRequestFilterSensitiveLog");
  var bd2 = f1(A => {
    if (A.message !== undefined) {
      return {
        message: TS1(A.message)
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "ConverseOutputFilterSensitiveLog");
  var fd2 = f1(A => ({
    ...A,
    ...(A.output && {
      output: bd2(A.output)
    })
  }), "ConverseResponseFilterSensitiveLog");
  var hd2 = f1(A => ({
    ...A,
    ...(A.messages && {
      messages: A.messages.map(B => TS1(B))
    }),
    ...(A.system && {
      system: A.system.map(B => zF0(B))
    }),
    ...(A.toolConfig && {
      toolConfig: A.toolConfig
    }),
    ...(A.promptVariables && {
      promptVariables: e1.SENSITIVE_STRING
    }),
    ...(A.requestMetadata && {
      requestMetadata: e1.SENSITIVE_STRING
    })
  }), "ConverseStreamRequestFilterSensitiveLog");
  var HF6 = f1(A => {
    if (A.text !== undefined) {
      return {
        text: A.text
      };
    }
    if (A.redactedContent !== undefined) {
      return {
        redactedContent: A.redactedContent
      };
    }
    if (A.signature !== undefined) {
      return {
        signature: A.signature
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "ReasoningContentBlockDeltaFilterSensitiveLog");
  var gd2 = f1(A => {
    if (A.text !== undefined) {
      return {
        text: A.text
      };
    }
    if (A.toolUse !== undefined) {
      return {
        toolUse: A.toolUse
      };
    }
    if (A.reasoningContent !== undefined) {
      return {
        reasoningContent: e1.SENSITIVE_STRING
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "ContentBlockDeltaFilterSensitiveLog");
  var ud2 = f1(A => ({
    ...A,
    ...(A.delta && {
      delta: gd2(A.delta)
    })
  }), "ContentBlockDeltaEventFilterSensitiveLog");
  var zF6 = f1(A => {
    if (A.messageStart !== undefined) {
      return {
        messageStart: A.messageStart
      };
    }
    if (A.contentBlockStart !== undefined) {
      return {
        contentBlockStart: A.contentBlockStart
      };
    }
    if (A.contentBlockDelta !== undefined) {
      return {
        contentBlockDelta: ud2(A.contentBlockDelta)
      };
    }
    if (A.contentBlockStop !== undefined) {
      return {
        contentBlockStop: A.contentBlockStop
      };
    }
    if (A.messageStop !== undefined) {
      return {
        messageStop: A.messageStop
      };
    }
    if (A.metadata !== undefined) {
      return {
        metadata: A.metadata
      };
    }
    if (A.internalServerException !== undefined) {
      return {
        internalServerException: A.internalServerException
      };
    }
    if (A.modelStreamErrorException !== undefined) {
      return {
        modelStreamErrorException: A.modelStreamErrorException
      };
    }
    if (A.validationException !== undefined) {
      return {
        validationException: A.validationException
      };
    }
    if (A.throttlingException !== undefined) {
      return {
        throttlingException: A.throttlingException
      };
    }
    if (A.serviceUnavailableException !== undefined) {
      return {
        serviceUnavailableException: A.serviceUnavailableException
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "ConverseStreamOutputFilterSensitiveLog");
  var md2 = f1(A => ({
    ...A,
    ...(A.stream && {
      stream: "STREAMING_CONTENT"
    })
  }), "ConverseStreamResponseFilterSensitiveLog");
  var dd2 = f1(A => ({
    ...A,
    ...(A.body && {
      body: e1.SENSITIVE_STRING
    })
  }), "InvokeModelRequestFilterSensitiveLog");
  var cd2 = f1(A => ({
    ...A,
    ...(A.body && {
      body: e1.SENSITIVE_STRING
    })
  }), "InvokeModelResponseFilterSensitiveLog");
  var DF6 = f1(A => ({
    ...A,
    ...(A.bytes && {
      bytes: e1.SENSITIVE_STRING
    })
  }), "BidirectionalInputPayloadPartFilterSensitiveLog");
  var CF6 = f1(A => {
    if (A.chunk !== undefined) {
      return {
        chunk: e1.SENSITIVE_STRING
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "InvokeModelWithBidirectionalStreamInputFilterSensitiveLog");
  var ld2 = f1(A => ({
    ...A,
    ...(A.body && {
      body: "STREAMING_CONTENT"
    })
  }), "InvokeModelWithBidirectionalStreamRequestFilterSensitiveLog");
  var UF6 = f1(A => ({
    ...A,
    ...(A.bytes && {
      bytes: e1.SENSITIVE_STRING
    })
  }), "BidirectionalOutputPayloadPartFilterSensitiveLog");
  var EF6 = f1(A => {
    if (A.chunk !== undefined) {
      return {
        chunk: e1.SENSITIVE_STRING
      };
    }
    if (A.internalServerException !== undefined) {
      return {
        internalServerException: A.internalServerException
      };
    }
    if (A.modelStreamErrorException !== undefined) {
      return {
        modelStreamErrorException: A.modelStreamErrorException
      };
    }
    if (A.validationException !== undefined) {
      return {
        validationException: A.validationException
      };
    }
    if (A.throttlingException !== undefined) {
      return {
        throttlingException: A.throttlingException
      };
    }
    if (A.modelTimeoutException !== undefined) {
      return {
        modelTimeoutException: A.modelTimeoutException
      };
    }
    if (A.serviceUnavailableException !== undefined) {
      return {
        serviceUnavailableException: A.serviceUnavailableException
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "InvokeModelWithBidirectionalStreamOutputFilterSensitiveLog");
  var pd2 = f1(A => ({
    ...A,
    ...(A.body && {
      body: "STREAMING_CONTENT"
    })
  }), "InvokeModelWithBidirectionalStreamResponseFilterSensitiveLog");
  var id2 = f1(A => ({
    ...A,
    ...(A.body && {
      body: e1.SENSITIVE_STRING
    })
  }), "InvokeModelWithResponseStreamRequestFilterSensitiveLog");
  var $F6 = f1(A => ({
    ...A,
    ...(A.bytes && {
      bytes: e1.SENSITIVE_STRING
    })
  }), "PayloadPartFilterSensitiveLog");
  var wF6 = f1(A => {
    if (A.chunk !== undefined) {
      return {
        chunk: e1.SENSITIVE_STRING
      };
    }
    if (A.internalServerException !== undefined) {
      return {
        internalServerException: A.internalServerException
      };
    }
    if (A.modelStreamErrorException !== undefined) {
      return {
        modelStreamErrorException: A.modelStreamErrorException
      };
    }
    if (A.validationException !== undefined) {
      return {
        validationException: A.validationException
      };
    }
    if (A.throttlingException !== undefined) {
      return {
        throttlingException: A.throttlingException
      };
    }
    if (A.modelTimeoutException !== undefined) {
      return {
        modelTimeoutException: A.modelTimeoutException
      };
    }
    if (A.serviceUnavailableException !== undefined) {
      return {
        serviceUnavailableException: A.serviceUnavailableException
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "ResponseStreamFilterSensitiveLog");
  var nd2 = f1(A => ({
    ...A,
    ...(A.body && {
      body: "STREAMING_CONTENT"
    })
  }), "InvokeModelWithResponseStreamResponseFilterSensitiveLog");
  var H5 = OW();
  var qF6 = u91();
  var NF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/guardrail/{guardrailIdentifier}/version/{guardrailVersion}/apply");
    Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", false);
    Q.p("guardrailVersion", () => A.guardrailVersion, "{guardrailVersion}", false);
    let G;
    G = JSON.stringify(e1.take(A, {
      content: f1(Y => VV6(Y, B), "content"),
      outputScope: [],
      source: []
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_ApplyGuardrailCommand");
  var LF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/model/{modelId}/converse");
    Q.p("modelId", () => A.modelId, "{modelId}", false);
    let G;
    G = JSON.stringify(e1.take(A, {
      additionalModelRequestFields: f1(Y => D31(Y, B), "additionalModelRequestFields"),
      additionalModelResponseFieldPaths: f1(Y => e1._json(Y), "additionalModelResponseFieldPaths"),
      guardrailConfig: f1(Y => e1._json(Y), "guardrailConfig"),
      inferenceConfig: f1(Y => Gc2(Y, B), "inferenceConfig"),
      messages: f1(Y => Yc2(Y, B), "messages"),
      performanceConfig: f1(Y => e1._json(Y), "performanceConfig"),
      promptVariables: f1(Y => e1._json(Y), "promptVariables"),
      requestMetadata: f1(Y => e1._json(Y), "requestMetadata"),
      system: f1(Y => Ic2(Y, B), "system"),
      toolConfig: f1(Y => Wc2(Y, B), "toolConfig")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_ConverseCommand");
  var MF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/model/{modelId}/converse-stream");
    Q.p("modelId", () => A.modelId, "{modelId}", false);
    let G;
    G = JSON.stringify(e1.take(A, {
      additionalModelRequestFields: f1(Y => D31(Y, B), "additionalModelRequestFields"),
      additionalModelResponseFieldPaths: f1(Y => e1._json(Y), "additionalModelResponseFieldPaths"),
      guardrailConfig: f1(Y => e1._json(Y), "guardrailConfig"),
      inferenceConfig: f1(Y => Gc2(Y, B), "inferenceConfig"),
      messages: f1(Y => Yc2(Y, B), "messages"),
      performanceConfig: f1(Y => e1._json(Y), "performanceConfig"),
      promptVariables: f1(Y => e1._json(Y), "promptVariables"),
      requestMetadata: f1(Y => e1._json(Y), "requestMetadata"),
      system: f1(Y => Ic2(Y, B), "system"),
      toolConfig: f1(Y => Wc2(Y, B), "toolConfig")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_ConverseStreamCommand");
  var OF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = {};
    Q.bp("/async-invoke/{invocationArn}");
    Q.p("invocationArn", () => A.invocationArn, "{invocationArn}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetAsyncInvokeCommand");
  var RF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = e1.map({}, e1.isSerializableHeaderValue, {
      [wF0]: A[SS1] || "application/octet-stream",
      [VF0]: A[VF0],
      [wc2]: A[Uc2],
      [Ec2]: A[Dc2],
      [$c2]: A[Cc2],
      [yS1]: A[jS1]
    });
    Q.bp("/model/{modelId}/invoke");
    Q.p("modelId", () => A.modelId, "{modelId}", false);
    let G;
    if (A.body !== undefined) {
      G = A.body;
    }
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_InvokeModelCommand");
  var TF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/model/{modelId}/invoke-with-bidirectional-stream");
    Q.p("modelId", () => A.modelId, "{modelId}", false);
    let G;
    if (A.body !== undefined) {
      G = nF6(A.body, B);
    }
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_InvokeModelWithBidirectionalStreamCommand");
  var PF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = e1.map({}, e1.isSerializableHeaderValue, {
      [wF0]: A[SS1] || "application/octet-stream",
      [WK6]: A[VF0],
      [wc2]: A[Uc2],
      [Ec2]: A[Dc2],
      [$c2]: A[Cc2],
      [yS1]: A[jS1]
    });
    Q.bp("/model/{modelId}/invoke-with-response-stream");
    Q.p("modelId", () => A.modelId, "{modelId}", false);
    let G;
    if (A.body !== undefined) {
      G = A.body;
    }
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_InvokeModelWithResponseStreamCommand");
  var SF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = {};
    Q.bp("/async-invoke");
    let G = e1.map({
      [Kd2]: [() => A.submitTimeAfter !== undefined, () => e1.serializeDateTime(A[Kd2]).toString()],
      [Hd2]: [() => A.submitTimeBefore !== undefined, () => e1.serializeDateTime(A[Hd2]).toString()],
      [Fd2]: [, A[Fd2]],
      [Wd2]: [() => A.maxResults !== undefined, () => A[Wd2].toString()],
      [Jd2]: [, A[Jd2]],
      [Xd2]: [, A[Xd2]],
      [Vd2]: [, A[Vd2]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListAsyncInvokesCommand");
  var jF6 = f1(async (A, B) => {
    let Q = sz.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/async-invoke");
    let G;
    G = JSON.stringify(e1.take(A, {
      clientRequestToken: [true, Y => Y ?? qF6.v4()],
      modelId: [],
      modelInput: f1(Y => EV6(Y, B), "modelInput"),
      outputDataConfig: f1(Y => e1._json(Y), "outputDataConfig"),
      tags: f1(Y => e1._json(Y), "tags")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_StartAsyncInvokeCommand");
  var yF6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A)
    });
    let Z = e1.expectNonNull(e1.expectObject(await H5.parseJsonBody(A.body, B)), "body");
    let G = e1.take(Z, {
      action: e1.expectString,
      actionReason: e1.expectString,
      assessments: f1(Y => Vc2(Y, B), "assessments"),
      guardrailCoverage: e1._json,
      outputs: e1._json,
      usage: e1._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ApplyGuardrailCommand");
  var kF6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A)
    });
    let Z = e1.expectNonNull(e1.expectObject(await H5.parseJsonBody(A.body, B)), "body");
    let G = e1.take(Z, {
      additionalModelResponseFields: f1(Y => PS1(Y, B), "additionalModelResponseFields"),
      metrics: e1._json,
      output: f1(Y => fV6(H5.awsExpectUnion(Y), B), "output"),
      performanceConfig: e1._json,
      stopReason: e1.expectString,
      trace: f1(Y => uV6(Y, B), "trace"),
      usage: e1._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ConverseCommand");
  var _F6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A)
    });
    let Z = A.body;
    Q.stream = sF6(Z, B);
    return Q;
  }, "de_ConverseStreamCommand");
  var xF6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A)
    });
    let Z = e1.expectNonNull(e1.expectObject(await H5.parseJsonBody(A.body, B)), "body");
    let G = e1.take(Z, {
      clientRequestToken: e1.expectString,
      endTime: f1(Y => e1.expectNonNull(e1.parseRfc3339DateTimeWithOffset(Y)), "endTime"),
      failureMessage: e1.expectString,
      invocationArn: e1.expectString,
      lastModifiedTime: f1(Y => e1.expectNonNull(e1.parseRfc3339DateTimeWithOffset(Y)), "lastModifiedTime"),
      modelArn: e1.expectString,
      outputDataConfig: f1(Y => e1._json(H5.awsExpectUnion(Y)), "outputDataConfig"),
      status: e1.expectString,
      submitTime: f1(Y => e1.expectNonNull(e1.parseRfc3339DateTimeWithOffset(Y)), "submitTime")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetAsyncInvokeCommand");
  var vF6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A),
      [SS1]: [, A.headers[wF0]],
      [jS1]: [, A.headers[yS1]]
    });
    let Z = await e1.collectBody(A.body, B);
    Q.body = Z;
    return Q;
  }, "de_InvokeModelCommand");
  var bF6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A)
    });
    let Z = A.body;
    Q.body = rF6(Z, B);
    return Q;
  }, "de_InvokeModelWithBidirectionalStreamCommand");
  var fF6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A),
      [SS1]: [, A.headers[JK6]],
      [jS1]: [, A.headers[yS1]]
    });
    let Z = A.body;
    Q.body = oF6(Z, B);
    return Q;
  }, "de_InvokeModelWithResponseStreamCommand");
  var hF6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A)
    });
    let Z = e1.expectNonNull(e1.expectObject(await H5.parseJsonBody(A.body, B)), "body");
    let G = e1.take(Z, {
      asyncInvokeSummaries: f1(Y => jV6(Y, B), "asyncInvokeSummaries"),
      nextToken: e1.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListAsyncInvokesCommand");
  var gF6 = f1(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return qP(A, B);
    }
    let Q = e1.map({
      $metadata: KY(A)
    });
    let Z = e1.expectNonNull(e1.expectObject(await H5.parseJsonBody(A.body, B)), "body");
    let G = e1.take(Z, {
      invocationArn: e1.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_StartAsyncInvokeCommand");
  var qP = f1(async (A, B) => {
    let Q = {
      ...A,
      body: await H5.parseJsonErrorBody(A.body, B)
    };
    let Z = H5.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "AccessDeniedException":
      case "com.amazonaws.bedrockruntime#AccessDeniedException":
        throw await mF6(Q, B);
      case "InternalServerException":
      case "com.amazonaws.bedrockruntime#InternalServerException":
        throw await ad2(Q, B);
      case "ResourceNotFoundException":
      case "com.amazonaws.bedrockruntime#ResourceNotFoundException":
        throw await pF6(Q, B);
      case "ServiceQuotaExceededException":
      case "com.amazonaws.bedrockruntime#ServiceQuotaExceededException":
        throw await iF6(Q, B);
      case "ThrottlingException":
      case "com.amazonaws.bedrockruntime#ThrottlingException":
        throw await td2(Q, B);
      case "ValidationException":
      case "com.amazonaws.bedrockruntime#ValidationException":
        throw await ed2(Q, B);
      case "ModelErrorException":
      case "com.amazonaws.bedrockruntime#ModelErrorException":
        throw await cF6(Q, B);
      case "ModelNotReadyException":
      case "com.amazonaws.bedrockruntime#ModelNotReadyException":
        throw await lF6(Q, B);
      case "ModelTimeoutException":
      case "com.amazonaws.bedrockruntime#ModelTimeoutException":
        throw await rd2(Q, B);
      case "ServiceUnavailableException":
      case "com.amazonaws.bedrockruntime#ServiceUnavailableException":
        throw await od2(Q, B);
      case "ModelStreamErrorException":
      case "com.amazonaws.bedrockruntime#ModelStreamErrorException":
        throw await sd2(Q, B);
      case "ConflictException":
      case "com.amazonaws.bedrockruntime#ConflictException":
        throw await dF6(Q, B);
      default:
        let G = Q.body;
        return uF6({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var uF6 = e1.withBaseException(rK);
  var mF6 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new Cd2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_AccessDeniedExceptionRes");
  var dF6 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new wd2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ConflictExceptionRes");
  var ad2 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new Ud2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_InternalServerExceptionRes");
  var cF6 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString,
      originalStatusCode: e1.expectInt32,
      resourceName: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new Md2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ModelErrorExceptionRes");
  var lF6 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new Od2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ModelNotReadyExceptionRes");
  var sd2 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString,
      originalMessage: e1.expectString,
      originalStatusCode: e1.expectInt32
    });
    Object.assign(Q, G);
    let Y = new Td2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ModelStreamErrorExceptionRes");
  var rd2 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new Rd2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ModelTimeoutExceptionRes");
  var pF6 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new qd2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ResourceNotFoundExceptionRes");
  var iF6 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new Nd2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ServiceQuotaExceededExceptionRes");
  var od2 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new Ld2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ServiceUnavailableExceptionRes");
  var td2 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new Ed2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ThrottlingExceptionRes");
  var ed2 = f1(async (A, B) => {
    let Q = e1.map({});
    let Z = A.body;
    let G = e1.take(Z, {
      message: e1.expectString
    });
    Object.assign(Q, G);
    let Y = new $d2({
      $metadata: KY(A),
      ...Q
    });
    return e1.decorateServiceException(Y, A.body);
  }, "de_ValidationExceptionRes");
  var nF6 = f1((A, B) => {
    let Q = f1(Z => OS1.visit(Z, {
      chunk: f1(G => aF6(G, B), "chunk"),
      _: f1(G => G, "_")
    }), "eventMarshallingVisitor");
    return B.eventStreamMarshaller.serialize(A, Q);
  }, "se_InvokeModelWithBidirectionalStreamInput");
  var aF6 = f1((A, B) => {
    let Q = {
      ":event-type": {
        type: "string",
        value: "chunk"
      },
      ":message-type": {
        type: "string",
        value: "event"
      },
      ":content-type": {
        type: "string",
        value: "application/json"
      }
    };
    let Z = new Uint8Array();
    Z = IV6(A, B);
    Z = B.utf8Decoder(JSON.stringify(Z));
    return {
      headers: Q,
      body: Z
    };
  }, "se_BidirectionalInputPayloadPart_event");
  var sF6 = f1((A, B) => {
    return B.eventStreamMarshaller.deserialize(A, async Q => {
      if (Q.messageStart != null) {
        return {
          messageStart: await ZV6(Q.messageStart, B)
        };
      }
      if (Q.contentBlockStart != null) {
        return {
          contentBlockStart: await AV6(Q.contentBlockStart, B)
        };
      }
      if (Q.contentBlockDelta != null) {
        return {
          contentBlockDelta: await eF6(Q.contentBlockDelta, B)
        };
      }
      if (Q.contentBlockStop != null) {
        return {
          contentBlockStop: await BV6(Q.contentBlockStop, B)
        };
      }
      if (Q.messageStop != null) {
        return {
          messageStop: await GV6(Q.messageStop, B)
        };
      }
      if (Q.metadata != null) {
        return {
          metadata: await QV6(Q.metadata, B)
        };
      }
      if (Q.internalServerException != null) {
        return {
          internalServerException: await DF0(Q.internalServerException, B)
        };
      }
      if (Q.modelStreamErrorException != null) {
        return {
          modelStreamErrorException: await CF0(Q.modelStreamErrorException, B)
        };
      }
      if (Q.validationException != null) {
        return {
          validationException: await $F0(Q.validationException, B)
        };
      }
      if (Q.throttlingException != null) {
        return {
          throttlingException: await EF0(Q.throttlingException, B)
        };
      }
      if (Q.serviceUnavailableException != null) {
        return {
          serviceUnavailableException: await UF0(Q.serviceUnavailableException, B)
        };
      }
      return {
        $unknown: A
      };
    });
  }, "de_ConverseStreamOutput");
  var rF6 = f1((A, B) => {
    return B.eventStreamMarshaller.deserialize(A, async Q => {
      if (Q.chunk != null) {
        return {
          chunk: await tF6(Q.chunk, B)
        };
      }
      if (Q.internalServerException != null) {
        return {
          internalServerException: await DF0(Q.internalServerException, B)
        };
      }
      if (Q.modelStreamErrorException != null) {
        return {
          modelStreamErrorException: await CF0(Q.modelStreamErrorException, B)
        };
      }
      if (Q.validationException != null) {
        return {
          validationException: await $F0(Q.validationException, B)
        };
      }
      if (Q.throttlingException != null) {
        return {
          throttlingException: await EF0(Q.throttlingException, B)
        };
      }
      if (Q.modelTimeoutException != null) {
        return {
          modelTimeoutException: await Ac2(Q.modelTimeoutException, B)
        };
      }
      if (Q.serviceUnavailableException != null) {
        return {
          serviceUnavailableException: await UF0(Q.serviceUnavailableException, B)
        };
      }
      return {
        $unknown: A
      };
    });
  }, "de_InvokeModelWithBidirectionalStreamOutput");
  var oF6 = f1((A, B) => {
    return B.eventStreamMarshaller.deserialize(A, async Q => {
      if (Q.chunk != null) {
        return {
          chunk: await YV6(Q.chunk, B)
        };
      }
      if (Q.internalServerException != null) {
        return {
          internalServerException: await DF0(Q.internalServerException, B)
        };
      }
      if (Q.modelStreamErrorException != null) {
        return {
          modelStreamErrorException: await CF0(Q.modelStreamErrorException, B)
        };
      }
      if (Q.validationException != null) {
        return {
          validationException: await $F0(Q.validationException, B)
        };
      }
      if (Q.throttlingException != null) {
        return {
          throttlingException: await EF0(Q.throttlingException, B)
        };
      }
      if (Q.modelTimeoutException != null) {
        return {
          modelTimeoutException: await Ac2(Q.modelTimeoutException, B)
        };
      }
      if (Q.serviceUnavailableException != null) {
        return {
          serviceUnavailableException: await UF0(Q.serviceUnavailableException, B)
        };
      }
      return {
        $unknown: A
      };
    });
  }, "de_ResponseStream");
  var tF6 = f1(async (A, B) => {
    let Q = {};
    let Z = await H5.parseJsonBody(A.body, B);
    Object.assign(Q, kV6(Z, B));
    return Q;
  }, "de_BidirectionalOutputPayloadPart_event");
  var eF6 = f1(async (A, B) => {
    let Q = {};
    let Z = await H5.parseJsonBody(A.body, B);
    Object.assign(Q, vV6(Z, B));
    return Q;
  }, "de_ContentBlockDeltaEvent_event");
  var AV6 = f1(async (A, B) => {
    let Q = {};
    let Z = await H5.parseJsonBody(A.body, B);
    Object.assign(Q, e1._json(Z));
    return Q;
  }, "de_ContentBlockStartEvent_event");
  var BV6 = f1(async (A, B) => {
    let Q = {};
    let Z = await H5.parseJsonBody(A.body, B);
    Object.assign(Q, e1._json(Z));
    return Q;
  }, "de_ContentBlockStopEvent_event");
  var QV6 = f1(async (A, B) => {
    let Q = {};
    let Z = await H5.parseJsonBody(A.body, B);
    Object.assign(Q, hV6(Z, B));
    return Q;
  }, "de_ConverseStreamMetadataEvent_event");
  var DF0 = f1(async (A, B) => {
    let Q = {
      ...A,
      body: await H5.parseJsonBody(A.body, B)
    };
    return ad2(Q, B);
  }, "de_InternalServerException_event");
  var ZV6 = f1(async (A, B) => {
    let Q = {};
    let Z = await H5.parseJsonBody(A.body, B);
    Object.assign(Q, e1._json(Z));
    return Q;
  }, "de_MessageStartEvent_event");
  var GV6 = f1(async (A, B) => {
    let Q = {};
    let Z = await H5.parseJsonBody(A.body, B);
    Object.assign(Q, tV6(Z, B));
    return Q;
  }, "de_MessageStopEvent_event");
  var CF0 = f1(async (A, B) => {
    let Q = {
      ...A,
      body: await H5.parseJsonBody(A.body, B)
    };
    return sd2(Q, B);
  }, "de_ModelStreamErrorException_event");
  var Ac2 = f1(async (A, B) => {
    let Q = {
      ...A,
      body: await H5.parseJsonBody(A.body, B)
    };
    return rd2(Q, B);
  }, "de_ModelTimeoutException_event");
  var YV6 = f1(async (A, B) => {
    let Q = {};
    let Z = await H5.parseJsonBody(A.body, B);
    Object.assign(Q, eV6(Z, B));
    return Q;
  }, "de_PayloadPart_event");
  var UF0 = f1(async (A, B) => {
    let Q = {
      ...A,
      body: await H5.parseJsonBody(A.body, B)
    };
    return od2(Q, B);
  }, "de_ServiceUnavailableException_event");
  var EF0 = f1(async (A, B) => {
    let Q = {
      ...A,
      body: await H5.parseJsonBody(A.body, B)
    };
    return td2(Q, B);
  }, "de_ThrottlingException_event");
  var $F0 = f1(async (A, B) => {
    let Q = {
      ...A,
      body: await H5.parseJsonBody(A.body, B)
    };
    return ed2(Q, B);
  }, "de_ValidationException_event");
  var IV6 = f1((A, B) => {
    return e1.take(A, {
      bytes: B.base64Encoder
    });
  }, "se_BidirectionalInputPayloadPart");
  var WV6 = f1((A, B) => {
    return qS1.visit(A, {
      cachePoint: f1(Q => ({
        cachePoint: e1._json(Q)
      }), "cachePoint"),
      document: f1(Q => ({
        document: Bc2(Q, B)
      }), "document"),
      guardContent: f1(Q => ({
        guardContent: Qc2(Q, B)
      }), "guardContent"),
      image: f1(Q => ({
        image: Zc2(Q, B)
      }), "image"),
      reasoningContent: f1(Q => ({
        reasoningContent: $V6(Q, B)
      }), "reasoningContent"),
      text: f1(Q => ({
        text: Q
      }), "text"),
      toolResult: f1(Q => ({
        toolResult: LV6(Q, B)
      }), "toolResult"),
      toolUse: f1(Q => ({
        toolUse: PV6(Q, B)
      }), "toolUse"),
      video: f1(Q => ({
        video: Jc2(Q, B)
      }), "video"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_ContentBlock");
  var JV6 = f1((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return WV6(Q, B);
    });
  }, "se_ContentBlocks");
  var Bc2 = f1((A, B) => {
    return e1.take(A, {
      format: [],
      name: [],
      source: f1(Q => XV6(Q, B), "source")
    });
  }, "se_DocumentBlock");
  var XV6 = f1((A, B) => {
    return zS1.visit(A, {
      bytes: f1(Q => ({
        bytes: B.base64Encoder(Q)
      }), "bytes"),
      s3Location: f1(Q => ({
        s3Location: e1._json(Q)
      }), "s3Location"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_DocumentSource");
  var FV6 = f1((A, B) => {
    return HS1.visit(A, {
      image: f1(Q => ({
        image: zV6(Q, B)
      }), "image"),
      text: f1(Q => ({
        text: e1._json(Q)
      }), "text"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_GuardrailContentBlock");
  var VV6 = f1((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return FV6(Q, B);
    });
  }, "se_GuardrailContentBlockList");
  var Qc2 = f1((A, B) => {
    return CS1.visit(A, {
      image: f1(Q => ({
        image: KV6(Q, B)
      }), "image"),
      text: f1(Q => ({
        text: e1._json(Q)
      }), "text"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_GuardrailConverseContentBlock");
  var KV6 = f1((A, B) => {
    return e1.take(A, {
      format: [],
      source: f1(Q => HV6(Q, B), "source")
    });
  }, "se_GuardrailConverseImageBlock");
  var HV6 = f1((A, B) => {
    return DS1.visit(A, {
      bytes: f1(Q => ({
        bytes: B.base64Encoder(Q)
      }), "bytes"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_GuardrailConverseImageSource");
  var zV6 = f1((A, B) => {
    return e1.take(A, {
      format: [],
      source: f1(Q => DV6(Q, B), "source")
    });
  }, "se_GuardrailImageBlock");
  var DV6 = f1((A, B) => {
    return KS1.visit(A, {
      bytes: f1(Q => ({
        bytes: B.base64Encoder(Q)
      }), "bytes"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_GuardrailImageSource");
  var Zc2 = f1((A, B) => {
    return e1.take(A, {
      format: [],
      source: f1(Q => CV6(Q, B), "source")
    });
  }, "se_ImageBlock");
  var CV6 = f1((A, B) => {
    return US1.visit(A, {
      bytes: f1(Q => ({
        bytes: B.base64Encoder(Q)
      }), "bytes"),
      s3Location: f1(Q => ({
        s3Location: e1._json(Q)
      }), "s3Location"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_ImageSource");
  var Gc2 = f1((A, B) => {
    return e1.take(A, {
      maxTokens: [],
      stopSequences: e1._json,
      temperature: e1.serializeFloat,
      topP: e1.serializeFloat
    });
  }, "se_InferenceConfiguration");
  var UV6 = f1((A, B) => {
    return e1.take(A, {
      content: f1(Q => JV6(Q, B), "content"),
      role: []
    });
  }, "se_Message");
  var Yc2 = f1((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return UV6(Q, B);
    });
  }, "se_Messages");
  var EV6 = f1((A, B) => {
    return A;
  }, "se_ModelInputPayload");
  var $V6 = f1((A, B) => {
    return ES1.visit(A, {
      reasoningText: f1(Q => ({
        reasoningText: e1._json(Q)
      }), "reasoningText"),
      redactedContent: f1(Q => ({
        redactedContent: B.base64Encoder(Q)
      }), "redactedContent"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_ReasoningContentBlock");
  var wV6 = f1((A, B) => {
    return NS1.visit(A, {
      cachePoint: f1(Q => ({
        cachePoint: e1._json(Q)
      }), "cachePoint"),
      guardContent: f1(Q => ({
        guardContent: Qc2(Q, B)
      }), "guardContent"),
      text: f1(Q => ({
        text: Q
      }), "text"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_SystemContentBlock");
  var Ic2 = f1((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return wV6(Q, B);
    });
  }, "se_SystemContentBlocks");
  var qV6 = f1((A, B) => {
    return MS1.visit(A, {
      cachePoint: f1(Q => ({
        cachePoint: e1._json(Q)
      }), "cachePoint"),
      toolSpec: f1(Q => ({
        toolSpec: TV6(Q, B)
      }), "toolSpec"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_Tool");
  var Wc2 = f1((A, B) => {
    return e1.take(A, {
      toolChoice: e1._json,
      tools: f1(Q => RV6(Q, B), "tools")
    });
  }, "se_ToolConfiguration");
  var NV6 = f1((A, B) => {
    return LS1.visit(A, {
      json: f1(Q => ({
        json: D31(Q, B)
      }), "json"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_ToolInputSchema");
  var LV6 = f1((A, B) => {
    return e1.take(A, {
      content: f1(Q => OV6(Q, B), "content"),
      status: [],
      toolUseId: []
    });
  }, "se_ToolResultBlock");
  var MV6 = f1((A, B) => {
    return wS1.visit(A, {
      document: f1(Q => ({
        document: Bc2(Q, B)
      }), "document"),
      image: f1(Q => ({
        image: Zc2(Q, B)
      }), "image"),
      json: f1(Q => ({
        json: D31(Q, B)
      }), "json"),
      text: f1(Q => ({
        text: Q
      }), "text"),
      video: f1(Q => ({
        video: Jc2(Q, B)
      }), "video"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_ToolResultContentBlock");
  var OV6 = f1((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return MV6(Q, B);
    });
  }, "se_ToolResultContentBlocks");
  var RV6 = f1((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return qV6(Q, B);
    });
  }, "se_Tools");
  var TV6 = f1((A, B) => {
    return e1.take(A, {
      description: [],
      inputSchema: f1(Q => NV6(Q, B), "inputSchema"),
      name: []
    });
  }, "se_ToolSpecification");
  var PV6 = f1((A, B) => {
    return e1.take(A, {
      input: f1(Q => D31(Q, B), "input"),
      name: [],
      toolUseId: []
    });
  }, "se_ToolUseBlock");
  var Jc2 = f1((A, B) => {
    return e1.take(A, {
      format: [],
      source: f1(Q => SV6(Q, B), "source")
    });
  }, "se_VideoBlock");
  var SV6 = f1((A, B) => {
    return $S1.visit(A, {
      bytes: f1(Q => ({
        bytes: B.base64Encoder(Q)
      }), "bytes"),
      s3Location: f1(Q => ({
        s3Location: e1._json(Q)
      }), "s3Location"),
      _: f1((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_VideoSource");
  var D31 = f1((A, B) => {
    return A;
  }, "se_Document");
  var jV6 = f1((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return yV6(Z, B);
    });
  }, "de_AsyncInvokeSummaries");
  var yV6 = f1((A, B) => {
    return e1.take(A, {
      clientRequestToken: e1.expectString,
      endTime: f1(Q => e1.expectNonNull(e1.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
      failureMessage: e1.expectString,
      invocationArn: e1.expectString,
      lastModifiedTime: f1(Q => e1.expectNonNull(e1.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
      modelArn: e1.expectString,
      outputDataConfig: f1(Q => e1._json(H5.awsExpectUnion(Q)), "outputDataConfig"),
      status: e1.expectString,
      submitTime: f1(Q => e1.expectNonNull(e1.parseRfc3339DateTimeWithOffset(Q)), "submitTime")
    });
  }, "de_AsyncInvokeSummary");
  var kV6 = f1((A, B) => {
    return e1.take(A, {
      bytes: B.base64Decoder
    });
  }, "de_BidirectionalOutputPayloadPart");
  var _V6 = f1((A, B) => {
    if (A.cachePoint != null) {
      return {
        cachePoint: e1._json(A.cachePoint)
      };
    }
    if (A.document != null) {
      return {
        document: Xc2(A.document, B)
      };
    }
    if (A.guardContent != null) {
      return {
        guardContent: nV6(H5.awsExpectUnion(A.guardContent), B)
      };
    }
    if (A.image != null) {
      return {
        image: Hc2(A.image, B)
      };
    }
    if (A.reasoningContent != null) {
      return {
        reasoningContent: AK6(H5.awsExpectUnion(A.reasoningContent), B)
      };
    }
    if (e1.expectString(A.text) !== undefined) {
      return {
        text: e1.expectString(A.text)
      };
    }
    if (A.toolResult != null) {
      return {
        toolResult: QK6(A.toolResult, B)
      };
    }
    if (A.toolUse != null) {
      return {
        toolUse: YK6(A.toolUse, B)
      };
    }
    if (A.video != null) {
      return {
        video: zc2(A.video, B)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_ContentBlock");
  var xV6 = f1((A, B) => {
    if (A.reasoningContent != null) {
      return {
        reasoningContent: BK6(H5.awsExpectUnion(A.reasoningContent), B)
      };
    }
    if (e1.expectString(A.text) !== undefined) {
      return {
        text: e1.expectString(A.text)
      };
    }
    if (A.toolUse != null) {
      return {
        toolUse: e1._json(A.toolUse)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_ContentBlockDelta");
  var vV6 = f1((A, B) => {
    return e1.take(A, {
      contentBlockIndex: e1.expectInt32,
      delta: f1(Q => xV6(H5.awsExpectUnion(Q), B), "delta")
    });
  }, "de_ContentBlockDeltaEvent");
  var bV6 = f1((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return _V6(H5.awsExpectUnion(Z), B);
    });
  }, "de_ContentBlocks");
  var fV6 = f1((A, B) => {
    if (A.message != null) {
      return {
        message: oV6(A.message, B)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_ConverseOutput");
  var hV6 = f1((A, B) => {
    return e1.take(A, {
      metrics: e1._json,
      performanceConfig: e1._json,
      trace: f1(Q => gV6(Q, B), "trace"),
      usage: e1._json
    });
  }, "de_ConverseStreamMetadataEvent");
  var gV6 = f1((A, B) => {
    return e1.take(A, {
      guardrail: f1(Q => Kc2(Q, B), "guardrail"),
      promptRouter: e1._json
    });
  }, "de_ConverseStreamTrace");
  var uV6 = f1((A, B) => {
    return e1.take(A, {
      guardrail: f1(Q => Kc2(Q, B), "guardrail"),
      promptRouter: e1._json
    });
  }, "de_ConverseTrace");
  var Xc2 = f1((A, B) => {
    return e1.take(A, {
      format: e1.expectString,
      name: e1.expectString,
      source: f1(Q => mV6(H5.awsExpectUnion(Q), B), "source")
    });
  }, "de_DocumentBlock");
  var mV6 = f1((A, B) => {
    if (A.bytes != null) {
      return {
        bytes: B.base64Decoder(A.bytes)
      };
    }
    if (A.s3Location != null) {
      return {
        s3Location: e1._json(A.s3Location)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_DocumentSource");
  var Fc2 = f1((A, B) => {
    return e1.take(A, {
      contentPolicy: e1._json,
      contextualGroundingPolicy: f1(Q => iV6(Q, B), "contextualGroundingPolicy"),
      invocationMetrics: e1._json,
      sensitiveInformationPolicy: e1._json,
      topicPolicy: e1._json,
      wordPolicy: e1._json
    });
  }, "de_GuardrailAssessment");
  var Vc2 = f1((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Fc2(Z, B);
    });
  }, "de_GuardrailAssessmentList");
  var dV6 = f1((A, B) => {
    return Object.entries(A).reduce((Q, [Z, G]) => {
      if (G === null) {
        return Q;
      }
      Q[Z] = Vc2(G, B);
      return Q;
    }, {});
  }, "de_GuardrailAssessmentListMap");
  var cV6 = f1((A, B) => {
    return Object.entries(A).reduce((Q, [Z, G]) => {
      if (G === null) {
        return Q;
      }
      Q[Z] = Fc2(G, B);
      return Q;
    }, {});
  }, "de_GuardrailAssessmentMap");
  var lV6 = f1((A, B) => {
    return e1.take(A, {
      action: e1.expectString,
      detected: e1.expectBoolean,
      score: e1.limitedParseDouble,
      threshold: e1.limitedParseDouble,
      type: e1.expectString
    });
  }, "de_GuardrailContextualGroundingFilter");
  var pV6 = f1((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return lV6(Z, B);
    });
  }, "de_GuardrailContextualGroundingFilters");
  var iV6 = f1((A, B) => {
    return e1.take(A, {
      filters: f1(Q => pV6(Q, B), "filters")
    });
  }, "de_GuardrailContextualGroundingPolicyAssessment");
  var nV6 = f1((A, B) => {
    if (A.image != null) {
      return {
        image: aV6(A.image, B)
      };
    }
    if (A.text != null) {
      return {
        text: e1._json(A.text)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_GuardrailConverseContentBlock");
  var aV6 = f1((A, B) => {
    return e1.take(A, {
      format: e1.expectString,
      source: f1(Q => sV6(H5.awsExpectUnion(Q), B), "source")
    });
  }, "de_GuardrailConverseImageBlock");
  var sV6 = f1((A, B) => {
    if (A.bytes != null) {
      return {
        bytes: B.base64Decoder(A.bytes)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_GuardrailConverseImageSource");
  var Kc2 = f1((A, B) => {
    return e1.take(A, {
      actionReason: e1.expectString,
      inputAssessment: f1(Q => cV6(Q, B), "inputAssessment"),
      modelOutput: e1._json,
      outputAssessments: f1(Q => dV6(Q, B), "outputAssessments")
    });
  }, "de_GuardrailTraceAssessment");
  var Hc2 = f1((A, B) => {
    return e1.take(A, {
      format: e1.expectString,
      source: f1(Q => rV6(H5.awsExpectUnion(Q), B), "source")
    });
  }, "de_ImageBlock");
  var rV6 = f1((A, B) => {
    if (A.bytes != null) {
      return {
        bytes: B.base64Decoder(A.bytes)
      };
    }
    if (A.s3Location != null) {
      return {
        s3Location: e1._json(A.s3Location)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_ImageSource");
  var oV6 = f1((A, B) => {
    return e1.take(A, {
      content: f1(Q => bV6(Q, B), "content"),
      role: e1.expectString
    });
  }, "de_Message");
  var tV6 = f1((A, B) => {
    return e1.take(A, {
      additionalModelResponseFields: f1(Q => PS1(Q, B), "additionalModelResponseFields"),
      stopReason: e1.expectString
    });
  }, "de_MessageStopEvent");
  var eV6 = f1((A, B) => {
    return e1.take(A, {
      bytes: B.base64Decoder
    });
  }, "de_PayloadPart");
  var AK6 = f1((A, B) => {
    if (A.reasoningText != null) {
      return {
        reasoningText: e1._json(A.reasoningText)
      };
    }
    if (A.redactedContent != null) {
      return {
        redactedContent: B.base64Decoder(A.redactedContent)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_ReasoningContentBlock");
  var BK6 = f1((A, B) => {
    if (A.redactedContent != null) {
      return {
        redactedContent: B.base64Decoder(A.redactedContent)
      };
    }
    if (e1.expectString(A.signature) !== undefined) {
      return {
        signature: e1.expectString(A.signature)
      };
    }
    if (e1.expectString(A.text) !== undefined) {
      return {
        text: e1.expectString(A.text)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_ReasoningContentBlockDelta");
  var QK6 = f1((A, B) => {
    return e1.take(A, {
      content: f1(Q => GK6(Q, B), "content"),
      status: e1.expectString,
      toolUseId: e1.expectString
    });
  }, "de_ToolResultBlock");
  var ZK6 = f1((A, B) => {
    if (A.document != null) {
      return {
        document: Xc2(A.document, B)
      };
    }
    if (A.image != null) {
      return {
        image: Hc2(A.image, B)
      };
    }
    if (A.json != null) {
      return {
        json: PS1(A.json, B)
      };
    }
    if (e1.expectString(A.text) !== undefined) {
      return {
        text: e1.expectString(A.text)
      };
    }
    if (A.video != null) {
      return {
        video: zc2(A.video, B)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_ToolResultContentBlock");
  var GK6 = f1((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return ZK6(H5.awsExpectUnion(Z), B);
    });
  }, "de_ToolResultContentBlocks");
  var YK6 = f1((A, B) => {
    return e1.take(A, {
      input: f1(Q => PS1(Q, B), "input"),
      name: e1.expectString,
      toolUseId: e1.expectString
    });
  }, "de_ToolUseBlock");
  var zc2 = f1((A, B) => {
    return e1.take(A, {
      format: e1.expectString,
      source: f1(Q => IK6(H5.awsExpectUnion(Q), B), "source")
    });
  }, "de_VideoBlock");
  var IK6 = f1((A, B) => {
    if (A.bytes != null) {
      return {
        bytes: B.base64Decoder(A.bytes)
      };
    }
    if (A.s3Location != null) {
      return {
        s3Location: e1._json(A.s3Location)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_VideoSource");
  var PS1 = f1((A, B) => {
    return A;
  }, "de_Document");
  var KY = f1(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var VF0 = "accept";
  var SS1 = "contentType";
  var wF0 = "content-type";
  var Dc2 = "guardrailIdentifier";
  var Cc2 = "guardrailVersion";
  var Wd2 = "maxResults";
  var Jd2 = "nextToken";
  var jS1 = "performanceConfigLatency";
  var Xd2 = "sortBy";
  var Fd2 = "statusEquals";
  var Vd2 = "sortOrder";
  var Kd2 = "submitTimeAfter";
  var Hd2 = "submitTimeBefore";
  var Uc2 = "trace";
  var WK6 = "x-amzn-bedrock-accept";
  var JK6 = "x-amzn-bedrock-content-type";
  var Ec2 = "x-amzn-bedrock-guardrailidentifier";
  var $c2 = "x-amzn-bedrock-guardrailversion";
  var yS1 = "x-amzn-bedrock-performanceconfig-latency";
  var wc2 = "x-amzn-bedrock-trace";
  var qc2 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockFrontendService", "ApplyGuardrail", {}).n("BedrockRuntimeClient", "ApplyGuardrailCommand").f(_d2, undefined).ser(NF6).de(yF6).build() {
    static {
      f1(this, "ApplyGuardrailCommand");
    }
  };
  var Nc2 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockFrontendService", "Converse", {}).n("BedrockRuntimeClient", "ConverseCommand").f(vd2, fd2).ser(LF6).de(kF6).build() {
    static {
      f1(this, "ConverseCommand");
    }
  };
  var Lc2 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockFrontendService", "ConverseStream", {
    eventStream: {
      output: true
    }
  }).n("BedrockRuntimeClient", "ConverseStreamCommand").f(hd2, md2).ser(MF6).de(_F6).build() {
    static {
      f1(this, "ConverseStreamCommand");
    }
  };
  var Mc2 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockFrontendService", "GetAsyncInvoke", {}).n("BedrockRuntimeClient", "GetAsyncInvokeCommand").f(undefined, Pd2).ser(OF6).de(xF6).build() {
    static {
      f1(this, "GetAsyncInvokeCommand");
    }
  };
  var Oc2 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockFrontendService", "InvokeModel", {}).n("BedrockRuntimeClient", "InvokeModelCommand").f(dd2, cd2).ser(RF6).de(vF6).build() {
    static {
      f1(this, "InvokeModelCommand");
    }
  };
  var Rc2 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions()), Dd2.getEventStreamPlugin(Q)];
  }).s("AmazonBedrockFrontendService", "InvokeModelWithBidirectionalStream", {
    eventStream: {
      input: true,
      output: true
    }
  }).n("BedrockRuntimeClient", "InvokeModelWithBidirectionalStreamCommand").f(ld2, pd2).ser(TF6).de(bF6).build() {
    static {
      f1(this, "InvokeModelWithBidirectionalStreamCommand");
    }
  };
  var Tc2 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockFrontendService", "InvokeModelWithResponseStream", {
    eventStream: {
      output: true
    }
  }).n("BedrockRuntimeClient", "InvokeModelWithResponseStreamCommand").f(id2, nd2).ser(PF6).de(fF6).build() {
    static {
      f1(this, "InvokeModelWithResponseStreamCommand");
    }
  };
  var qF0 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockFrontendService", "ListAsyncInvokes", {}).n("BedrockRuntimeClient", "ListAsyncInvokesCommand").f(undefined, jd2).ser(SF6).de(hF6).build() {
    static {
      f1(this, "ListAsyncInvokesCommand");
    }
  };
  var Pc2 = class extends e1.Command.classBuilder().ep($P).m(function (A, B, Q, Z) {
    return [wP.getSerdePlugin(Q, this.serialize, this.deserialize), AM.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockFrontendService", "StartAsyncInvoke", {}).n("BedrockRuntimeClient", "StartAsyncInvokeCommand").f(yd2, undefined).ser(jF6).de(gF6).build() {
    static {
      f1(this, "StartAsyncInvokeCommand");
    }
  };
  var XK6 = {
    ApplyGuardrailCommand: qc2,
    ConverseCommand: Nc2,
    ConverseStreamCommand: Lc2,
    GetAsyncInvokeCommand: Mc2,
    InvokeModelCommand: Oc2,
    InvokeModelWithBidirectionalStreamCommand: Rc2,
    InvokeModelWithResponseStreamCommand: Tc2,
    ListAsyncInvokesCommand: qF0,
    StartAsyncInvokeCommand: Pc2
  };
  var Sc2 = class extends KF0 {
    static {
      f1(this, "BedrockRuntime");
    }
  };
  e1.createAggregatedClient(XK6, Sc2);
  var FK6 = sz.createPaginator(KF0, qF0, "nextToken", "nextToken", "maxResults");
}