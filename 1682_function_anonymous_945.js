(mz8, l_A) => {
  var {
    defineProperty: cU1,
    getOwnPropertyDescriptor: vv9,
    getOwnPropertyNames: bv9
  } = Object;
  var fv9 = Object.prototype.hasOwnProperty;
  var r = (A, B) => cU1(A, "name", {
    value: B,
    configurable: true
  });
  var hv9 = (A, B) => {
    for (var Q in B) {
      cU1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var gv9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of bv9(B)) {
        if (!fv9.call(A, G) && G !== Q) {
          cU1(A, G, {
            get: () => B[G],
            enumerable: !(Z = vv9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var uv9 = A => gv9(cU1({}, "__esModule", {
    value: true
  }), A);
  var ZyA = {};
  hv9(ZyA, {
    AccessDeniedException: () => GyA,
    AgreementStatus: () => rv9,
    ApplicationType: () => Zb9,
    AttributeType: () => Jb9,
    AuthorizationStatus: () => pb9,
    AutomatedEvaluationConfigFilterSensitiveLog: () => LyA,
    AutomatedEvaluationCustomMetricConfigFilterSensitiveLog: () => qyA,
    AutomatedEvaluationCustomMetricSource: () => bU1,
    AutomatedEvaluationCustomMetricSourceFilterSensitiveLog: () => wyA,
    BatchDeleteEvaluationJobCommand: () => ckA,
    BatchDeleteEvaluationJobErrorFilterSensitiveLog: () => UyA,
    BatchDeleteEvaluationJobItemFilterSensitiveLog: () => EyA,
    BatchDeleteEvaluationJobRequestFilterSensitiveLog: () => CyA,
    BatchDeleteEvaluationJobResponseFilterSensitiveLog: () => $yA,
    Bedrock: () => c_A,
    BedrockClient: () => bK,
    BedrockServiceException: () => u$,
    ByteContentDocFilterSensitiveLog: () => jyA,
    CommitmentDuration: () => db9,
    ConflictException: () => XyA,
    CreateCustomModelCommand: () => lkA,
    CreateEvaluationJobCommand: () => pkA,
    CreateEvaluationJobRequestFilterSensitiveLog: () => jkA,
    CreateFoundationModelAgreementCommand: () => ikA,
    CreateGuardrailCommand: () => nkA,
    CreateGuardrailRequestFilterSensitiveLog: () => ayA,
    CreateGuardrailVersionCommand: () => akA,
    CreateGuardrailVersionRequestFilterSensitiveLog: () => syA,
    CreateInferenceProfileCommand: () => skA,
    CreateInferenceProfileRequestFilterSensitiveLog: () => VkA,
    CreateMarketplaceModelEndpointCommand: () => rkA,
    CreateModelCopyJobCommand: () => okA,
    CreateModelCustomizationJobCommand: () => tkA,
    CreateModelCustomizationJobRequestFilterSensitiveLog: () => NkA,
    CreateModelImportJobCommand: () => ekA,
    CreateModelInvocationJobCommand: () => A_A,
    CreatePromptRouterCommand: () => B_A,
    CreatePromptRouterRequestFilterSensitiveLog: () => EkA,
    CreateProvisionedModelThroughputCommand: () => Q_A,
    CustomMetricDefinitionFilterSensitiveLog: () => ib9,
    CustomizationConfig: () => g00,
    CustomizationType: () => tv9,
    DeleteCustomModelCommand: () => Z_A,
    DeleteFoundationModelAgreementCommand: () => G_A,
    DeleteGuardrailCommand: () => Y_A,
    DeleteImportedModelCommand: () => I_A,
    DeleteInferenceProfileCommand: () => W_A,
    DeleteMarketplaceModelEndpointCommand: () => J_A,
    DeleteModelInvocationLoggingConfigurationCommand: () => X_A,
    DeletePromptRouterCommand: () => F_A,
    DeleteProvisionedModelThroughputCommand: () => V_A,
    DeregisterMarketplaceModelEndpointCommand: () => K_A,
    EndpointConfig: () => f00,
    EntitlementAvailability: () => ab9,
    EvaluationBedrockModelFilterSensitiveLog: () => TyA,
    EvaluationConfig: () => fU1,
    EvaluationConfigFilterSensitiveLog: () => e00,
    EvaluationDatasetFilterSensitiveLog: () => NyA,
    EvaluationDatasetLocation: () => d00,
    EvaluationDatasetMetricConfigFilterSensitiveLog: () => t00,
    EvaluationInferenceConfig: () => mU1,
    EvaluationInferenceConfigFilterSensitiveLog: () => IA0,
    EvaluationJobStatus: () => Qb9,
    EvaluationJobType: () => Hb9,
    EvaluationModelConfig: () => l00,
    EvaluationModelConfigFilterSensitiveLog: () => PyA,
    EvaluationPrecomputedRagSourceConfig: () => i00,
    EvaluationTaskType: () => Gb9,
    EvaluatorModelConfig: () => c00,
    ExternalSourceFilterSensitiveLog: () => yyA,
    ExternalSourceType: () => Ib9,
    ExternalSourcesGenerationConfigurationFilterSensitiveLog: () => SyA,
    ExternalSourcesRetrieveAndGenerateConfigurationFilterSensitiveLog: () => kyA,
    FineTuningJobStatus: () => eb9,
    FoundationModelLifecycleStatus: () => gb9,
    GenerationConfigurationFilterSensitiveLog: () => _yA,
    GetCustomModelCommand: () => H_A,
    GetCustomModelResponseFilterSensitiveLog: () => DyA,
    GetEvaluationJobCommand: () => z_A,
    GetEvaluationJobRequestFilterSensitiveLog: () => gyA,
    GetEvaluationJobResponseFilterSensitiveLog: () => ykA,
    GetFoundationModelAvailabilityCommand: () => D_A,
    GetFoundationModelCommand: () => C_A,
    GetGuardrailCommand: () => U_A,
    GetGuardrailResponseFilterSensitiveLog: () => WkA,
    GetImportedModelCommand: () => E_A,
    GetInferenceProfileCommand: () => $_A,
    GetInferenceProfileResponseFilterSensitiveLog: () => KkA,
    GetMarketplaceModelEndpointCommand: () => w_A,
    GetModelCopyJobCommand: () => q_A,
    GetModelCustomizationJobCommand: () => N_A,
    GetModelCustomizationJobResponseFilterSensitiveLog: () => LkA,
    GetModelImportJobCommand: () => L_A,
    GetModelInvocationJobCommand: () => M_A,
    GetModelInvocationJobResponseFilterSensitiveLog: () => DkA,
    GetModelInvocationLoggingConfigurationCommand: () => O_A,
    GetPromptRouterCommand: () => R_A,
    GetPromptRouterResponseFilterSensitiveLog: () => $kA,
    GetProvisionedModelThroughputCommand: () => T_A,
    GetUseCaseForModelAccessCommand: () => P_A,
    GuardrailContentFilterAction: () => Db9,
    GuardrailContentFilterConfigFilterSensitiveLog: () => myA,
    GuardrailContentFilterFilterSensitiveLog: () => ryA,
    GuardrailContentFilterType: () => Eb9,
    GuardrailContentFiltersTierConfigFilterSensitiveLog: () => dyA,
    GuardrailContentFiltersTierFilterSensitiveLog: () => oyA,
    GuardrailContentFiltersTierName: () => $b9,
    GuardrailContentPolicyConfigFilterSensitiveLog: () => BA0,
    GuardrailContentPolicyFilterSensitiveLog: () => tyA,
    GuardrailContextualGroundingAction: () => wb9,
    GuardrailContextualGroundingFilterConfigFilterSensitiveLog: () => cyA,
    GuardrailContextualGroundingFilterFilterSensitiveLog: () => eyA,
    GuardrailContextualGroundingFilterType: () => qb9,
    GuardrailContextualGroundingPolicyConfigFilterSensitiveLog: () => QA0,
    GuardrailContextualGroundingPolicyFilterSensitiveLog: () => AkA,
    GuardrailFilterStrength: () => Ub9,
    GuardrailManagedWordsConfigFilterSensitiveLog: () => iyA,
    GuardrailManagedWordsFilterSensitiveLog: () => GkA,
    GuardrailManagedWordsType: () => Pb9,
    GuardrailModality: () => Cb9,
    GuardrailPiiEntityType: () => Lb9,
    GuardrailSensitiveInformationAction: () => Nb9,
    GuardrailStatus: () => Sb9,
    GuardrailSummaryFilterSensitiveLog: () => JkA,
    GuardrailTopicAction: () => Ob9,
    GuardrailTopicConfigFilterSensitiveLog: () => pyA,
    GuardrailTopicFilterSensitiveLog: () => QkA,
    GuardrailTopicPolicyConfigFilterSensitiveLog: () => ZA0,
    GuardrailTopicPolicyFilterSensitiveLog: () => ZkA,
    GuardrailTopicType: () => Rb9,
    GuardrailTopicsTierConfigFilterSensitiveLog: () => lyA,
    GuardrailTopicsTierFilterSensitiveLog: () => BkA,
    GuardrailTopicsTierName: () => Mb9,
    GuardrailWordAction: () => Tb9,
    GuardrailWordConfigFilterSensitiveLog: () => nyA,
    GuardrailWordFilterSensitiveLog: () => YkA,
    GuardrailWordPolicyConfigFilterSensitiveLog: () => GA0,
    GuardrailWordPolicyFilterSensitiveLog: () => IkA,
    HumanEvaluationConfigFilterSensitiveLog: () => RyA,
    HumanEvaluationCustomMetricFilterSensitiveLog: () => MyA,
    HumanWorkflowConfigFilterSensitiveLog: () => OyA,
    ImplicitFilterConfigurationFilterSensitiveLog: () => xyA,
    InferenceProfileModelSource: () => n00,
    InferenceProfileStatus: () => jb9,
    InferenceProfileSummaryFilterSensitiveLog: () => HkA,
    InferenceProfileType: () => yb9,
    InferenceType: () => fb9,
    InternalServerException: () => YyA,
    InvocationLogSource: () => u00,
    InvocationLogsConfigFilterSensitiveLog: () => zyA,
    JobStatusDetails: () => tb9,
    KnowledgeBaseConfig: () => gU1,
    KnowledgeBaseConfigFilterSensitiveLog: () => PkA,
    KnowledgeBaseRetrievalConfigurationFilterSensitiveLog: () => YA0,
    KnowledgeBaseRetrieveAndGenerateConfigurationFilterSensitiveLog: () => OkA,
    KnowledgeBaseVectorSearchConfigurationFilterSensitiveLog: () => MkA,
    ListCustomModelsCommand: () => XA0,
    ListEvaluationJobsCommand: () => FA0,
    ListFoundationModelAgreementOffersCommand: () => S_A,
    ListFoundationModelsCommand: () => j_A,
    ListGuardrailsCommand: () => VA0,
    ListGuardrailsResponseFilterSensitiveLog: () => XkA,
    ListImportedModelsCommand: () => KA0,
    ListInferenceProfilesCommand: () => HA0,
    ListInferenceProfilesResponseFilterSensitiveLog: () => zkA,
    ListMarketplaceModelEndpointsCommand: () => zA0,
    ListModelCopyJobsCommand: () => DA0,
    ListModelCustomizationJobsCommand: () => CA0,
    ListModelImportJobsCommand: () => UA0,
    ListModelInvocationJobsCommand: () => EA0,
    ListModelInvocationJobsResponseFilterSensitiveLog: () => UkA,
    ListPromptRoutersCommand: () => $A0,
    ListPromptRoutersResponseFilterSensitiveLog: () => qkA,
    ListProvisionedModelThroughputsCommand: () => wA0,
    ListTagsForResourceCommand: () => y_A,
    MetadataAttributeSchemaFilterSensitiveLog: () => nb9,
    MetadataConfigurationForRerankingFilterSensitiveLog: () => byA,
    ModelCopyJobStatus: () => kb9,
    ModelCustomization: () => bb9,
    ModelCustomizationJobStatus: () => ob9,
    ModelDataSource: () => h00,
    ModelImportJobStatus: () => _b9,
    ModelInvocationJobInputDataConfig: () => a00,
    ModelInvocationJobOutputDataConfig: () => s00,
    ModelInvocationJobStatus: () => vb9,
    ModelInvocationJobSummaryFilterSensitiveLog: () => CkA,
    ModelModality: () => hb9,
    ModelStatus: () => ev9,
    OfferType: () => rb9,
    PerformanceConfigLatency: () => Yb9,
    PromptRouterStatus: () => ub9,
    PromptRouterSummaryFilterSensitiveLog: () => wkA,
    PromptRouterType: () => mb9,
    PromptTemplateFilterSensitiveLog: () => AA0,
    ProvisionedModelStatus: () => cb9,
    PutModelInvocationLoggingConfigurationCommand: () => k_A,
    PutUseCaseForModelAccessCommand: () => __A,
    QueryTransformationType: () => Wb9,
    RAGConfig: () => uU1,
    RAGConfigFilterSensitiveLog: () => SkA,
    RatingScaleItemValue: () => vU1,
    RegionAvailability: () => sb9,
    RegisterMarketplaceModelEndpointCommand: () => x_A,
    RequestMetadataBaseFiltersFilterSensitiveLog: () => r00,
    RequestMetadataFilters: () => m00,
    RequestMetadataFiltersFilterSensitiveLog: () => HyA,
    RerankingMetadataSelectionMode: () => Fb9,
    RerankingMetadataSelectiveModeConfiguration: () => p00,
    RerankingMetadataSelectiveModeConfigurationFilterSensitiveLog: () => vyA,
    ResourceNotFoundException: () => IyA,
    RetrievalFilter: () => hU1,
    RetrievalFilterFilterSensitiveLog: () => Af9,
    RetrieveAndGenerateConfigurationFilterSensitiveLog: () => TkA,
    RetrieveAndGenerateType: () => Kb9,
    RetrieveConfigFilterSensitiveLog: () => RkA,
    S3InputFormat: () => xb9,
    SearchType: () => Xb9,
    ServiceQuotaExceededException: () => FyA,
    ServiceUnavailableException: () => VyA,
    SortByProvisionedModels: () => lb9,
    SortJobsBy: () => zb9,
    SortModelsBy: () => Ab9,
    SortOrder: () => Bb9,
    Status: () => ov9,
    StopEvaluationJobCommand: () => v_A,
    StopEvaluationJobRequestFilterSensitiveLog: () => uyA,
    StopModelCustomizationJobCommand: () => b_A,
    StopModelInvocationJobCommand: () => f_A,
    TagResourceCommand: () => h_A,
    ThrottlingException: () => WyA,
    TooManyTagsException: () => KyA,
    TrainingDataConfigFilterSensitiveLog: () => lU1,
    UntagResourceCommand: () => g_A,
    UpdateGuardrailCommand: () => u_A,
    UpdateGuardrailRequestFilterSensitiveLog: () => FkA,
    UpdateMarketplaceModelEndpointCommand: () => m_A,
    UpdateProvisionedModelThroughputCommand: () => d_A,
    ValidationException: () => JyA,
    VectorSearchBedrockRerankingConfigurationFilterSensitiveLog: () => fyA,
    VectorSearchRerankingConfigurationFilterSensitiveLog: () => hyA,
    VectorSearchRerankingConfigurationType: () => Vb9,
    __Client: () => v.Client,
    paginateListCustomModels: () => Om9,
    paginateListEvaluationJobs: () => Rm9,
    paginateListGuardrails: () => Tm9,
    paginateListImportedModels: () => Pm9,
    paginateListInferenceProfiles: () => Sm9,
    paginateListMarketplaceModelEndpoints: () => jm9,
    paginateListModelCopyJobs: () => ym9,
    paginateListModelCustomizationJobs: () => km9,
    paginateListModelImportJobs: () => _m9,
    paginateListModelInvocationJobs: () => xm9,
    paginateListPromptRouters: () => vm9,
    paginateListProvisionedModelThroughputs: () => bm9
  });
  l_A.exports = uv9(ZyA);
  var _jA = H91();
  var mv9 = z91();
  var dv9 = D91();
  var xjA = Dn();
  var cv9 = $4();
  var q2 = zB();
  var lv9 = aY();
  var NB = y6();
  var vjA = g4();
  var bjA = G10();
  var pv9 = r(A => {
    return Object.assign(A, {
      useDualstackEndpoint: A.useDualstackEndpoint ?? false,
      useFipsEndpoint: A.useFipsEndpoint ?? false,
      defaultSigningName: "bedrock"
    });
  }, "resolveClientEndpointParameters");
  var PB = {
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
  var iv9 = kjA();
  var fjA = p91();
  var hjA = jK();
  var v = V6();
  var nv9 = r(A => {
    let {
      httpAuthSchemes: B,
      httpAuthSchemeProvider: Q,
      credentials: Z,
      token: G
    } = A;
    return {
      setHttpAuthScheme(Y) {
        let I = B.findIndex(W => W.schemeId === Y.schemeId);
        if (I === -1) {
          B.push(Y);
        } else {
          B.splice(I, 1, Y);
        }
      },
      httpAuthSchemes() {
        return B;
      },
      setHttpAuthSchemeProvider(Y) {
        Q = Y;
      },
      httpAuthSchemeProvider() {
        return Q;
      },
      setCredentials(Y) {
        Z = Y;
      },
      credentials() {
        return Z;
      },
      setToken(Y) {
        G = Y;
      },
      token() {
        return G;
      }
    };
  }, "getHttpAuthExtensionConfiguration");
  var av9 = r(A => {
    return {
      httpAuthSchemes: A.httpAuthSchemes(),
      httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
      credentials: A.credentials(),
      token: A.token()
    };
  }, "resolveHttpAuthRuntimeConfig");
  var sv9 = r((A, B) => {
    let Q = Object.assign(fjA.getAwsRegionExtensionConfiguration(A), v.getDefaultExtensionConfiguration(A), hjA.getHttpHandlerExtensionConfiguration(A), nv9(A));
    B.forEach(Z => Z.configure(Q));
    return Object.assign(A, fjA.resolveAwsRegionExtensionConfiguration(Q), v.resolveDefaultRuntimeConfig(Q), hjA.resolveHttpHandlerRuntimeConfig(Q), av9(Q));
  }, "resolveRuntimeExtensions");
  var bK = class extends v.Client {
    static {
      r(this, "BedrockClient");
    }
    config;
    constructor(...[A]) {
      let B = iv9.getRuntimeConfig(A || {});
      super(B);
      this.initConfig = B;
      let Q = pv9(B);
      let Z = xjA.resolveUserAgentConfig(Q);
      let G = vjA.resolveRetryConfig(Z);
      let Y = cv9.resolveRegionConfig(G);
      let I = _jA.resolveHostHeaderConfig(Y);
      let W = NB.resolveEndpointConfig(I);
      let J = bjA.resolveHttpAuthSchemeConfig(W);
      let X = sv9(J, A?.extensions || []);
      this.config = X;
      this.middlewareStack.use(xjA.getUserAgentPlugin(this.config));
      this.middlewareStack.use(vjA.getRetryPlugin(this.config));
      this.middlewareStack.use(lv9.getContentLengthPlugin(this.config));
      this.middlewareStack.use(_jA.getHostHeaderPlugin(this.config));
      this.middlewareStack.use(mv9.getLoggerPlugin(this.config));
      this.middlewareStack.use(dv9.getRecursionDetectionPlugin(this.config));
      this.middlewareStack.use(q2.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
        httpAuthSchemeParametersProvider: bjA.defaultBedrockHttpAuthSchemeParametersProvider,
        identityProviderConfigProvider: r(async F => new q2.DefaultIdentityProviderConfig({
          "aws.auth#sigv4": F.credentials,
          "smithy.api#httpBearerAuth": F.token
        }), "identityProviderConfigProvider")
      }));
      this.middlewareStack.use(q2.getHttpSigningPlugin(this.config));
    }
    destroy() {
      super.destroy();
    }
  };
  var SB = S7();
  var u$ = class A extends v.ServiceException {
    static {
      r(this, "BedrockServiceException");
    }
    constructor(B) {
      super(B);
      Object.setPrototypeOf(this, A.prototype);
    }
  };
  var GyA = class A extends u$ {
    static {
      r(this, "AccessDeniedException");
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
  var rv9 = {
    AVAILABLE: "AVAILABLE",
    ERROR: "ERROR",
    NOT_AVAILABLE: "NOT_AVAILABLE",
    PENDING: "PENDING"
  };
  var YyA = class A extends u$ {
    static {
      r(this, "InternalServerException");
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
  var IyA = class A extends u$ {
    static {
      r(this, "ResourceNotFoundException");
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
  var WyA = class A extends u$ {
    static {
      r(this, "ThrottlingException");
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
  var JyA = class A extends u$ {
    static {
      r(this, "ValidationException");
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
  var XyA = class A extends u$ {
    static {
      r(this, "ConflictException");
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
  var f00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.sageMaker !== undefined) {
        return Q.sageMaker(B.sageMaker);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(f00 ||= {});
  var ov9 = {
    INCOMPATIBLE_ENDPOINT: "INCOMPATIBLE_ENDPOINT",
    REGISTERED: "REGISTERED"
  };
  var FyA = class A extends u$ {
    static {
      r(this, "ServiceQuotaExceededException");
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
  var VyA = class A extends u$ {
    static {
      r(this, "ServiceUnavailableException");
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
  var h00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.s3DataSource !== undefined) {
        return Q.s3DataSource(B.s3DataSource);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(h00 ||= {});
  var KyA = class A extends u$ {
    static {
      r(this, "TooManyTagsException");
    }
    name = "TooManyTagsException";
    $fault = "client";
    resourceName;
    constructor(B) {
      super({
        name: "TooManyTagsException",
        $fault: "client",
        ...B
      });
      Object.setPrototypeOf(this, A.prototype);
      this.resourceName = B.resourceName;
    }
  };
  var g00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.distillationConfig !== undefined) {
        return Q.distillationConfig(B.distillationConfig);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(g00 ||= {});
  var tv9 = {
    CONTINUED_PRE_TRAINING: "CONTINUED_PRE_TRAINING",
    DISTILLATION: "DISTILLATION",
    FINE_TUNING: "FINE_TUNING",
    IMPORTED: "IMPORTED"
  };
  var ev9 = {
    ACTIVE: "Active",
    CREATING: "Creating",
    FAILED: "Failed"
  };
  var u00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.s3Uri !== undefined) {
        return Q.s3Uri(B.s3Uri);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(u00 ||= {});
  var m00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.equals !== undefined) {
        return Q.equals(B.equals);
      }
      if (B.notEquals !== undefined) {
        return Q.notEquals(B.notEquals);
      }
      if (B.andAll !== undefined) {
        return Q.andAll(B.andAll);
      }
      if (B.orAll !== undefined) {
        return Q.orAll(B.orAll);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(m00 ||= {});
  var Ab9 = {
    CREATION_TIME: "CreationTime"
  };
  var Bb9 = {
    ASCENDING: "Ascending",
    DESCENDING: "Descending"
  };
  var Qb9 = {
    COMPLETED: "Completed",
    DELETING: "Deleting",
    FAILED: "Failed",
    IN_PROGRESS: "InProgress",
    STOPPED: "Stopped",
    STOPPING: "Stopping"
  };
  var Zb9 = {
    MODEL_EVALUATION: "ModelEvaluation",
    RAG_EVALUATION: "RagEvaluation"
  };
  var vU1;
  (A => {
    A.visit = r((B, Q) => {
      if (B.stringValue !== undefined) {
        return Q.stringValue(B.stringValue);
      }
      if (B.floatValue !== undefined) {
        return Q.floatValue(B.floatValue);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(vU1 ||= {});
  var bU1;
  (A => {
    A.visit = r((B, Q) => {
      if (B.customMetricDefinition !== undefined) {
        return Q.customMetricDefinition(B.customMetricDefinition);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(bU1 ||= {});
  var d00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.s3Uri !== undefined) {
        return Q.s3Uri(B.s3Uri);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(d00 ||= {});
  var Gb9 = {
    CLASSIFICATION: "Classification",
    CUSTOM: "Custom",
    GENERATION: "Generation",
    QUESTION_AND_ANSWER: "QuestionAndAnswer",
    SUMMARIZATION: "Summarization"
  };
  var c00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.bedrockEvaluatorModels !== undefined) {
        return Q.bedrockEvaluatorModels(B.bedrockEvaluatorModels);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(c00 ||= {});
  var fU1;
  (A => {
    A.visit = r((B, Q) => {
      if (B.automated !== undefined) {
        return Q.automated(B.automated);
      }
      if (B.human !== undefined) {
        return Q.human(B.human);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(fU1 ||= {});
  var Yb9 = {
    OPTIMIZED: "optimized",
    STANDARD: "standard"
  };
  var l00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.bedrockModel !== undefined) {
        return Q.bedrockModel(B.bedrockModel);
      }
      if (B.precomputedInferenceSource !== undefined) {
        return Q.precomputedInferenceSource(B.precomputedInferenceSource);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(l00 ||= {});
  var Ib9 = {
    BYTE_CONTENT: "BYTE_CONTENT",
    S3: "S3"
  };
  var Wb9 = {
    QUERY_DECOMPOSITION: "QUERY_DECOMPOSITION"
  };
  var Jb9 = {
    BOOLEAN: "BOOLEAN",
    NUMBER: "NUMBER",
    STRING: "STRING",
    STRING_LIST: "STRING_LIST"
  };
  var Xb9 = {
    HYBRID: "HYBRID",
    SEMANTIC: "SEMANTIC"
  };
  var Fb9 = {
    ALL: "ALL",
    SELECTIVE: "SELECTIVE"
  };
  var p00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.fieldsToInclude !== undefined) {
        return Q.fieldsToInclude(B.fieldsToInclude);
      }
      if (B.fieldsToExclude !== undefined) {
        return Q.fieldsToExclude(B.fieldsToExclude);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(p00 ||= {});
  var Vb9 = {
    BEDROCK_RERANKING_MODEL: "BEDROCK_RERANKING_MODEL"
  };
  var Kb9 = {
    EXTERNAL_SOURCES: "EXTERNAL_SOURCES",
    KNOWLEDGE_BASE: "KNOWLEDGE_BASE"
  };
  var i00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.retrieveSourceConfig !== undefined) {
        return Q.retrieveSourceConfig(B.retrieveSourceConfig);
      }
      if (B.retrieveAndGenerateSourceConfig !== undefined) {
        return Q.retrieveAndGenerateSourceConfig(B.retrieveAndGenerateSourceConfig);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(i00 ||= {});
  var Hb9 = {
    AUTOMATED: "Automated",
    HUMAN: "Human"
  };
  var zb9 = {
    CREATION_TIME: "CreationTime"
  };
  var Db9 = {
    BLOCK: "BLOCK",
    NONE: "NONE"
  };
  var Cb9 = {
    IMAGE: "IMAGE",
    TEXT: "TEXT"
  };
  var Ub9 = {
    HIGH: "HIGH",
    LOW: "LOW",
    MEDIUM: "MEDIUM",
    NONE: "NONE"
  };
  var Eb9 = {
    HATE: "HATE",
    INSULTS: "INSULTS",
    MISCONDUCT: "MISCONDUCT",
    PROMPT_ATTACK: "PROMPT_ATTACK",
    SEXUAL: "SEXUAL",
    VIOLENCE: "VIOLENCE"
  };
  var $b9 = {
    CLASSIC: "CLASSIC",
    STANDARD: "STANDARD"
  };
  var wb9 = {
    BLOCK: "BLOCK",
    NONE: "NONE"
  };
  var qb9 = {
    GROUNDING: "GROUNDING",
    RELEVANCE: "RELEVANCE"
  };
  var Nb9 = {
    ANONYMIZE: "ANONYMIZE",
    BLOCK: "BLOCK",
    NONE: "NONE"
  };
  var Lb9 = {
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
  var Mb9 = {
    CLASSIC: "CLASSIC",
    STANDARD: "STANDARD"
  };
  var Ob9 = {
    BLOCK: "BLOCK",
    NONE: "NONE"
  };
  var Rb9 = {
    DENY: "DENY"
  };
  var Tb9 = {
    BLOCK: "BLOCK",
    NONE: "NONE"
  };
  var Pb9 = {
    PROFANITY: "PROFANITY"
  };
  var Sb9 = {
    CREATING: "CREATING",
    DELETING: "DELETING",
    FAILED: "FAILED",
    READY: "READY",
    UPDATING: "UPDATING",
    VERSIONING: "VERSIONING"
  };
  var n00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.copyFrom !== undefined) {
        return Q.copyFrom(B.copyFrom);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(n00 ||= {});
  var jb9 = {
    ACTIVE: "ACTIVE"
  };
  var yb9 = {
    APPLICATION: "APPLICATION",
    SYSTEM_DEFINED: "SYSTEM_DEFINED"
  };
  var kb9 = {
    COMPLETED: "Completed",
    FAILED: "Failed",
    IN_PROGRESS: "InProgress"
  };
  var _b9 = {
    COMPLETED: "Completed",
    FAILED: "Failed",
    IN_PROGRESS: "InProgress"
  };
  var xb9 = {
    JSONL: "JSONL"
  };
  var a00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.s3InputDataConfig !== undefined) {
        return Q.s3InputDataConfig(B.s3InputDataConfig);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(a00 ||= {});
  var s00;
  (A => {
    A.visit = r((B, Q) => {
      if (B.s3OutputDataConfig !== undefined) {
        return Q.s3OutputDataConfig(B.s3OutputDataConfig);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(s00 ||= {});
  var vb9 = {
    COMPLETED: "Completed",
    EXPIRED: "Expired",
    FAILED: "Failed",
    IN_PROGRESS: "InProgress",
    PARTIALLY_COMPLETED: "PartiallyCompleted",
    SCHEDULED: "Scheduled",
    STOPPED: "Stopped",
    STOPPING: "Stopping",
    SUBMITTED: "Submitted",
    VALIDATING: "Validating"
  };
  var bb9 = {
    CONTINUED_PRE_TRAINING: "CONTINUED_PRE_TRAINING",
    DISTILLATION: "DISTILLATION",
    FINE_TUNING: "FINE_TUNING"
  };
  var fb9 = {
    ON_DEMAND: "ON_DEMAND",
    PROVISIONED: "PROVISIONED"
  };
  var hb9 = {
    EMBEDDING: "EMBEDDING",
    IMAGE: "IMAGE",
    TEXT: "TEXT"
  };
  var gb9 = {
    ACTIVE: "ACTIVE",
    LEGACY: "LEGACY"
  };
  var ub9 = {
    AVAILABLE: "AVAILABLE"
  };
  var mb9 = {
    CUSTOM: "custom",
    DEFAULT: "default"
  };
  var db9 = {
    ONE_MONTH: "OneMonth",
    SIX_MONTHS: "SixMonths"
  };
  var cb9 = {
    CREATING: "Creating",
    FAILED: "Failed",
    IN_SERVICE: "InService",
    UPDATING: "Updating"
  };
  var lb9 = {
    CREATION_TIME: "CreationTime"
  };
  var pb9 = {
    AUTHORIZED: "AUTHORIZED",
    NOT_AUTHORIZED: "NOT_AUTHORIZED"
  };
  var r00 = r(A => ({
    ...A,
    ...(A.equals && {
      equals: v.SENSITIVE_STRING
    }),
    ...(A.notEquals && {
      notEquals: v.SENSITIVE_STRING
    })
  }), "RequestMetadataBaseFiltersFilterSensitiveLog");
  var HyA = r(A => {
    if (A.equals !== undefined) {
      return {
        equals: v.SENSITIVE_STRING
      };
    }
    if (A.notEquals !== undefined) {
      return {
        notEquals: v.SENSITIVE_STRING
      };
    }
    if (A.andAll !== undefined) {
      return {
        andAll: A.andAll.map(B => r00(B))
      };
    }
    if (A.orAll !== undefined) {
      return {
        orAll: A.orAll.map(B => r00(B))
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "RequestMetadataFiltersFilterSensitiveLog");
  var zyA = r(A => ({
    ...A,
    ...(A.invocationLogSource && {
      invocationLogSource: A.invocationLogSource
    }),
    ...(A.requestMetadataFilters && {
      requestMetadataFilters: HyA(A.requestMetadataFilters)
    })
  }), "InvocationLogsConfigFilterSensitiveLog");
  var lU1 = r(A => ({
    ...A,
    ...(A.invocationLogsConfig && {
      invocationLogsConfig: zyA(A.invocationLogsConfig)
    })
  }), "TrainingDataConfigFilterSensitiveLog");
  var DyA = r(A => ({
    ...A,
    ...(A.trainingDataConfig && {
      trainingDataConfig: lU1(A.trainingDataConfig)
    }),
    ...(A.customizationConfig && {
      customizationConfig: A.customizationConfig
    })
  }), "GetCustomModelResponseFilterSensitiveLog");
  var CyA = r(A => ({
    ...A,
    ...(A.jobIdentifiers && {
      jobIdentifiers: v.SENSITIVE_STRING
    })
  }), "BatchDeleteEvaluationJobRequestFilterSensitiveLog");
  var UyA = r(A => ({
    ...A,
    ...(A.jobIdentifier && {
      jobIdentifier: v.SENSITIVE_STRING
    })
  }), "BatchDeleteEvaluationJobErrorFilterSensitiveLog");
  var EyA = r(A => ({
    ...A,
    ...(A.jobIdentifier && {
      jobIdentifier: v.SENSITIVE_STRING
    })
  }), "BatchDeleteEvaluationJobItemFilterSensitiveLog");
  var $yA = r(A => ({
    ...A,
    ...(A.errors && {
      errors: A.errors.map(B => UyA(B))
    }),
    ...(A.evaluationJobs && {
      evaluationJobs: A.evaluationJobs.map(B => EyA(B))
    })
  }), "BatchDeleteEvaluationJobResponseFilterSensitiveLog");
  var ib9 = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.ratingScale && {
      ratingScale: A.ratingScale.map(B => B)
    })
  }), "CustomMetricDefinitionFilterSensitiveLog");
  var wyA = r(A => {
    if (A.customMetricDefinition !== undefined) {
      return {
        customMetricDefinition: v.SENSITIVE_STRING
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "AutomatedEvaluationCustomMetricSourceFilterSensitiveLog");
  var qyA = r(A => ({
    ...A,
    ...(A.customMetrics && {
      customMetrics: A.customMetrics.map(B => wyA(B))
    })
  }), "AutomatedEvaluationCustomMetricConfigFilterSensitiveLog");
  var NyA = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.datasetLocation && {
      datasetLocation: A.datasetLocation
    })
  }), "EvaluationDatasetFilterSensitiveLog");
  var t00 = r(A => ({
    ...A,
    ...(A.dataset && {
      dataset: NyA(A.dataset)
    }),
    ...(A.metricNames && {
      metricNames: v.SENSITIVE_STRING
    })
  }), "EvaluationDatasetMetricConfigFilterSensitiveLog");
  var LyA = r(A => ({
    ...A,
    ...(A.datasetMetricConfigs && {
      datasetMetricConfigs: A.datasetMetricConfigs.map(B => t00(B))
    }),
    ...(A.evaluatorModelConfig && {
      evaluatorModelConfig: A.evaluatorModelConfig
    }),
    ...(A.customMetricConfig && {
      customMetricConfig: qyA(A.customMetricConfig)
    })
  }), "AutomatedEvaluationConfigFilterSensitiveLog");
  var MyA = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.description && {
      description: v.SENSITIVE_STRING
    })
  }), "HumanEvaluationCustomMetricFilterSensitiveLog");
  var OyA = r(A => ({
    ...A,
    ...(A.instructions && {
      instructions: v.SENSITIVE_STRING
    })
  }), "HumanWorkflowConfigFilterSensitiveLog");
  var RyA = r(A => ({
    ...A,
    ...(A.humanWorkflowConfig && {
      humanWorkflowConfig: OyA(A.humanWorkflowConfig)
    }),
    ...(A.customMetrics && {
      customMetrics: A.customMetrics.map(B => MyA(B))
    }),
    ...(A.datasetMetricConfigs && {
      datasetMetricConfigs: A.datasetMetricConfigs.map(B => t00(B))
    })
  }), "HumanEvaluationConfigFilterSensitiveLog");
  var e00 = r(A => {
    if (A.automated !== undefined) {
      return {
        automated: LyA(A.automated)
      };
    }
    if (A.human !== undefined) {
      return {
        human: RyA(A.human)
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "EvaluationConfigFilterSensitiveLog");
  var TyA = r(A => ({
    ...A,
    ...(A.inferenceParams && {
      inferenceParams: v.SENSITIVE_STRING
    })
  }), "EvaluationBedrockModelFilterSensitiveLog");
  var PyA = r(A => {
    if (A.bedrockModel !== undefined) {
      return {
        bedrockModel: TyA(A.bedrockModel)
      };
    }
    if (A.precomputedInferenceSource !== undefined) {
      return {
        precomputedInferenceSource: A.precomputedInferenceSource
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "EvaluationModelConfigFilterSensitiveLog");
  var AA0 = r(A => ({
    ...A,
    ...(A.textPromptTemplate && {
      textPromptTemplate: v.SENSITIVE_STRING
    })
  }), "PromptTemplateFilterSensitiveLog");
  var SyA = r(A => ({
    ...A,
    ...(A.promptTemplate && {
      promptTemplate: AA0(A.promptTemplate)
    })
  }), "ExternalSourcesGenerationConfigurationFilterSensitiveLog");
  var jyA = r(A => ({
    ...A,
    ...(A.identifier && {
      identifier: v.SENSITIVE_STRING
    }),
    ...(A.data && {
      data: v.SENSITIVE_STRING
    })
  }), "ByteContentDocFilterSensitiveLog");
  var yyA = r(A => ({
    ...A,
    ...(A.byteContent && {
      byteContent: jyA(A.byteContent)
    })
  }), "ExternalSourceFilterSensitiveLog");
  var kyA = r(A => ({
    ...A,
    ...(A.sources && {
      sources: A.sources.map(B => yyA(B))
    }),
    ...(A.generationConfiguration && {
      generationConfiguration: SyA(A.generationConfiguration)
    })
  }), "ExternalSourcesRetrieveAndGenerateConfigurationFilterSensitiveLog");
  var _yA = r(A => ({
    ...A,
    ...(A.promptTemplate && {
      promptTemplate: AA0(A.promptTemplate)
    })
  }), "GenerationConfigurationFilterSensitiveLog");
  var nb9 = r(A => ({
    ...A
  }), "MetadataAttributeSchemaFilterSensitiveLog");
  var xyA = r(A => ({
    ...A,
    ...(A.metadataAttributes && {
      metadataAttributes: v.SENSITIVE_STRING
    })
  }), "ImplicitFilterConfigurationFilterSensitiveLog");
  var vyA = r(A => {
    if (A.fieldsToInclude !== undefined) {
      return {
        fieldsToInclude: v.SENSITIVE_STRING
      };
    }
    if (A.fieldsToExclude !== undefined) {
      return {
        fieldsToExclude: v.SENSITIVE_STRING
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "RerankingMetadataSelectiveModeConfigurationFilterSensitiveLog");
  var byA = r(A => ({
    ...A,
    ...(A.selectiveModeConfiguration && {
      selectiveModeConfiguration: vyA(A.selectiveModeConfiguration)
    })
  }), "MetadataConfigurationForRerankingFilterSensitiveLog");
  var fyA = r(A => ({
    ...A,
    ...(A.metadataConfiguration && {
      metadataConfiguration: byA(A.metadataConfiguration)
    })
  }), "VectorSearchBedrockRerankingConfigurationFilterSensitiveLog");
  var hyA = r(A => ({
    ...A,
    ...(A.bedrockRerankingConfiguration && {
      bedrockRerankingConfiguration: fyA(A.bedrockRerankingConfiguration)
    })
  }), "VectorSearchRerankingConfigurationFilterSensitiveLog");
  var gyA = r(A => ({
    ...A,
    ...(A.jobIdentifier && {
      jobIdentifier: v.SENSITIVE_STRING
    })
  }), "GetEvaluationJobRequestFilterSensitiveLog");
  var uyA = r(A => ({
    ...A,
    ...(A.jobIdentifier && {
      jobIdentifier: v.SENSITIVE_STRING
    })
  }), "StopEvaluationJobRequestFilterSensitiveLog");
  var myA = r(A => ({
    ...A,
    ...(A.inputModalities && {
      inputModalities: v.SENSITIVE_STRING
    }),
    ...(A.outputModalities && {
      outputModalities: v.SENSITIVE_STRING
    }),
    ...(A.inputAction && {
      inputAction: v.SENSITIVE_STRING
    }),
    ...(A.outputAction && {
      outputAction: v.SENSITIVE_STRING
    })
  }), "GuardrailContentFilterConfigFilterSensitiveLog");
  var dyA = r(A => ({
    ...A,
    ...(A.tierName && {
      tierName: v.SENSITIVE_STRING
    })
  }), "GuardrailContentFiltersTierConfigFilterSensitiveLog");
  var BA0 = r(A => ({
    ...A,
    ...(A.filtersConfig && {
      filtersConfig: A.filtersConfig.map(B => myA(B))
    }),
    ...(A.tierConfig && {
      tierConfig: dyA(A.tierConfig)
    })
  }), "GuardrailContentPolicyConfigFilterSensitiveLog");
  var cyA = r(A => ({
    ...A,
    ...(A.action && {
      action: v.SENSITIVE_STRING
    })
  }), "GuardrailContextualGroundingFilterConfigFilterSensitiveLog");
  var QA0 = r(A => ({
    ...A,
    ...(A.filtersConfig && {
      filtersConfig: A.filtersConfig.map(B => cyA(B))
    })
  }), "GuardrailContextualGroundingPolicyConfigFilterSensitiveLog");
  var lyA = r(A => ({
    ...A,
    ...(A.tierName && {
      tierName: v.SENSITIVE_STRING
    })
  }), "GuardrailTopicsTierConfigFilterSensitiveLog");
  var pyA = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.definition && {
      definition: v.SENSITIVE_STRING
    }),
    ...(A.examples && {
      examples: v.SENSITIVE_STRING
    }),
    ...(A.inputAction && {
      inputAction: v.SENSITIVE_STRING
    }),
    ...(A.outputAction && {
      outputAction: v.SENSITIVE_STRING
    })
  }), "GuardrailTopicConfigFilterSensitiveLog");
  var ZA0 = r(A => ({
    ...A,
    ...(A.topicsConfig && {
      topicsConfig: A.topicsConfig.map(B => pyA(B))
    }),
    ...(A.tierConfig && {
      tierConfig: lyA(A.tierConfig)
    })
  }), "GuardrailTopicPolicyConfigFilterSensitiveLog");
  var iyA = r(A => ({
    ...A,
    ...(A.inputAction && {
      inputAction: v.SENSITIVE_STRING
    }),
    ...(A.outputAction && {
      outputAction: v.SENSITIVE_STRING
    })
  }), "GuardrailManagedWordsConfigFilterSensitiveLog");
  var nyA = r(A => ({
    ...A,
    ...(A.inputAction && {
      inputAction: v.SENSITIVE_STRING
    }),
    ...(A.outputAction && {
      outputAction: v.SENSITIVE_STRING
    })
  }), "GuardrailWordConfigFilterSensitiveLog");
  var GA0 = r(A => ({
    ...A,
    ...(A.wordsConfig && {
      wordsConfig: A.wordsConfig.map(B => nyA(B))
    }),
    ...(A.managedWordListsConfig && {
      managedWordListsConfig: A.managedWordListsConfig.map(B => iyA(B))
    })
  }), "GuardrailWordPolicyConfigFilterSensitiveLog");
  var ayA = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.description && {
      description: v.SENSITIVE_STRING
    }),
    ...(A.topicPolicyConfig && {
      topicPolicyConfig: ZA0(A.topicPolicyConfig)
    }),
    ...(A.contentPolicyConfig && {
      contentPolicyConfig: BA0(A.contentPolicyConfig)
    }),
    ...(A.wordPolicyConfig && {
      wordPolicyConfig: GA0(A.wordPolicyConfig)
    }),
    ...(A.contextualGroundingPolicyConfig && {
      contextualGroundingPolicyConfig: QA0(A.contextualGroundingPolicyConfig)
    }),
    ...(A.blockedInputMessaging && {
      blockedInputMessaging: v.SENSITIVE_STRING
    }),
    ...(A.blockedOutputsMessaging && {
      blockedOutputsMessaging: v.SENSITIVE_STRING
    })
  }), "CreateGuardrailRequestFilterSensitiveLog");
  var syA = r(A => ({
    ...A,
    ...(A.description && {
      description: v.SENSITIVE_STRING
    })
  }), "CreateGuardrailVersionRequestFilterSensitiveLog");
  var ryA = r(A => ({
    ...A,
    ...(A.inputModalities && {
      inputModalities: v.SENSITIVE_STRING
    }),
    ...(A.outputModalities && {
      outputModalities: v.SENSITIVE_STRING
    }),
    ...(A.inputAction && {
      inputAction: v.SENSITIVE_STRING
    }),
    ...(A.outputAction && {
      outputAction: v.SENSITIVE_STRING
    })
  }), "GuardrailContentFilterFilterSensitiveLog");
  var oyA = r(A => ({
    ...A,
    ...(A.tierName && {
      tierName: v.SENSITIVE_STRING
    })
  }), "GuardrailContentFiltersTierFilterSensitiveLog");
  var tyA = r(A => ({
    ...A,
    ...(A.filters && {
      filters: A.filters.map(B => ryA(B))
    }),
    ...(A.tier && {
      tier: oyA(A.tier)
    })
  }), "GuardrailContentPolicyFilterSensitiveLog");
  var eyA = r(A => ({
    ...A,
    ...(A.action && {
      action: v.SENSITIVE_STRING
    })
  }), "GuardrailContextualGroundingFilterFilterSensitiveLog");
  var AkA = r(A => ({
    ...A,
    ...(A.filters && {
      filters: A.filters.map(B => eyA(B))
    })
  }), "GuardrailContextualGroundingPolicyFilterSensitiveLog");
  var BkA = r(A => ({
    ...A,
    ...(A.tierName && {
      tierName: v.SENSITIVE_STRING
    })
  }), "GuardrailTopicsTierFilterSensitiveLog");
  var QkA = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.definition && {
      definition: v.SENSITIVE_STRING
    }),
    ...(A.examples && {
      examples: v.SENSITIVE_STRING
    }),
    ...(A.inputAction && {
      inputAction: v.SENSITIVE_STRING
    }),
    ...(A.outputAction && {
      outputAction: v.SENSITIVE_STRING
    })
  }), "GuardrailTopicFilterSensitiveLog");
  var ZkA = r(A => ({
    ...A,
    ...(A.topics && {
      topics: A.topics.map(B => QkA(B))
    }),
    ...(A.tier && {
      tier: BkA(A.tier)
    })
  }), "GuardrailTopicPolicyFilterSensitiveLog");
  var GkA = r(A => ({
    ...A,
    ...(A.inputAction && {
      inputAction: v.SENSITIVE_STRING
    }),
    ...(A.outputAction && {
      outputAction: v.SENSITIVE_STRING
    })
  }), "GuardrailManagedWordsFilterSensitiveLog");
  var YkA = r(A => ({
    ...A,
    ...(A.inputAction && {
      inputAction: v.SENSITIVE_STRING
    }),
    ...(A.outputAction && {
      outputAction: v.SENSITIVE_STRING
    })
  }), "GuardrailWordFilterSensitiveLog");
  var IkA = r(A => ({
    ...A,
    ...(A.words && {
      words: A.words.map(B => YkA(B))
    }),
    ...(A.managedWordLists && {
      managedWordLists: A.managedWordLists.map(B => GkA(B))
    })
  }), "GuardrailWordPolicyFilterSensitiveLog");
  var WkA = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.description && {
      description: v.SENSITIVE_STRING
    }),
    ...(A.topicPolicy && {
      topicPolicy: ZkA(A.topicPolicy)
    }),
    ...(A.contentPolicy && {
      contentPolicy: tyA(A.contentPolicy)
    }),
    ...(A.wordPolicy && {
      wordPolicy: IkA(A.wordPolicy)
    }),
    ...(A.contextualGroundingPolicy && {
      contextualGroundingPolicy: AkA(A.contextualGroundingPolicy)
    }),
    ...(A.statusReasons && {
      statusReasons: v.SENSITIVE_STRING
    }),
    ...(A.failureRecommendations && {
      failureRecommendations: v.SENSITIVE_STRING
    }),
    ...(A.blockedInputMessaging && {
      blockedInputMessaging: v.SENSITIVE_STRING
    }),
    ...(A.blockedOutputsMessaging && {
      blockedOutputsMessaging: v.SENSITIVE_STRING
    })
  }), "GetGuardrailResponseFilterSensitiveLog");
  var JkA = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.description && {
      description: v.SENSITIVE_STRING
    })
  }), "GuardrailSummaryFilterSensitiveLog");
  var XkA = r(A => ({
    ...A,
    ...(A.guardrails && {
      guardrails: A.guardrails.map(B => JkA(B))
    })
  }), "ListGuardrailsResponseFilterSensitiveLog");
  var FkA = r(A => ({
    ...A,
    ...(A.name && {
      name: v.SENSITIVE_STRING
    }),
    ...(A.description && {
      description: v.SENSITIVE_STRING
    }),
    ...(A.topicPolicyConfig && {
      topicPolicyConfig: ZA0(A.topicPolicyConfig)
    }),
    ...(A.contentPolicyConfig && {
      contentPolicyConfig: BA0(A.contentPolicyConfig)
    }),
    ...(A.wordPolicyConfig && {
      wordPolicyConfig: GA0(A.wordPolicyConfig)
    }),
    ...(A.contextualGroundingPolicyConfig && {
      contextualGroundingPolicyConfig: QA0(A.contextualGroundingPolicyConfig)
    }),
    ...(A.blockedInputMessaging && {
      blockedInputMessaging: v.SENSITIVE_STRING
    }),
    ...(A.blockedOutputsMessaging && {
      blockedOutputsMessaging: v.SENSITIVE_STRING
    })
  }), "UpdateGuardrailRequestFilterSensitiveLog");
  var VkA = r(A => ({
    ...A,
    ...(A.description && {
      description: v.SENSITIVE_STRING
    }),
    ...(A.modelSource && {
      modelSource: A.modelSource
    })
  }), "CreateInferenceProfileRequestFilterSensitiveLog");
  var KkA = r(A => ({
    ...A,
    ...(A.description && {
      description: v.SENSITIVE_STRING
    })
  }), "GetInferenceProfileResponseFilterSensitiveLog");
  var HkA = r(A => ({
    ...A,
    ...(A.description && {
      description: v.SENSITIVE_STRING
    })
  }), "InferenceProfileSummaryFilterSensitiveLog");
  var zkA = r(A => ({
    ...A,
    ...(A.inferenceProfileSummaries && {
      inferenceProfileSummaries: A.inferenceProfileSummaries.map(B => HkA(B))
    })
  }), "ListInferenceProfilesResponseFilterSensitiveLog");
  var DkA = r(A => ({
    ...A,
    ...(A.message && {
      message: v.SENSITIVE_STRING
    }),
    ...(A.inputDataConfig && {
      inputDataConfig: A.inputDataConfig
    }),
    ...(A.outputDataConfig && {
      outputDataConfig: A.outputDataConfig
    })
  }), "GetModelInvocationJobResponseFilterSensitiveLog");
  var CkA = r(A => ({
    ...A,
    ...(A.message && {
      message: v.SENSITIVE_STRING
    }),
    ...(A.inputDataConfig && {
      inputDataConfig: A.inputDataConfig
    }),
    ...(A.outputDataConfig && {
      outputDataConfig: A.outputDataConfig
    })
  }), "ModelInvocationJobSummaryFilterSensitiveLog");
  var UkA = r(A => ({
    ...A,
    ...(A.invocationJobSummaries && {
      invocationJobSummaries: A.invocationJobSummaries.map(B => CkA(B))
    })
  }), "ListModelInvocationJobsResponseFilterSensitiveLog");
  var EkA = r(A => ({
    ...A,
    ...(A.description && {
      description: v.SENSITIVE_STRING
    })
  }), "CreatePromptRouterRequestFilterSensitiveLog");
  var $kA = r(A => ({
    ...A,
    ...(A.description && {
      description: v.SENSITIVE_STRING
    })
  }), "GetPromptRouterResponseFilterSensitiveLog");
  var wkA = r(A => ({
    ...A,
    ...(A.description && {
      description: v.SENSITIVE_STRING
    })
  }), "PromptRouterSummaryFilterSensitiveLog");
  var qkA = r(A => ({
    ...A,
    ...(A.promptRouterSummaries && {
      promptRouterSummaries: A.promptRouterSummaries.map(B => wkA(B))
    })
  }), "ListPromptRoutersResponseFilterSensitiveLog");
  var KB = MW();
  var TC = u91();
  var ab9 = {
    AVAILABLE: "AVAILABLE",
    NOT_AVAILABLE: "NOT_AVAILABLE"
  };
  var sb9 = {
    AVAILABLE: "AVAILABLE",
    NOT_AVAILABLE: "NOT_AVAILABLE"
  };
  var rb9 = {
    ALL: "ALL",
    PUBLIC: "PUBLIC"
  };
  var ob9 = {
    COMPLETED: "Completed",
    FAILED: "Failed",
    IN_PROGRESS: "InProgress",
    STOPPED: "Stopped",
    STOPPING: "Stopping"
  };
  var tb9 = {
    COMPLETED: "Completed",
    FAILED: "Failed",
    IN_PROGRESS: "InProgress",
    NOT_STARTED: "NotStarted",
    STOPPED: "Stopped",
    STOPPING: "Stopping"
  };
  var eb9 = {
    COMPLETED: "Completed",
    FAILED: "Failed",
    IN_PROGRESS: "InProgress",
    STOPPED: "Stopped",
    STOPPING: "Stopping"
  };
  var hU1;
  (A => {
    A.visit = r((B, Q) => {
      if (B.equals !== undefined) {
        return Q.equals(B.equals);
      }
      if (B.notEquals !== undefined) {
        return Q.notEquals(B.notEquals);
      }
      if (B.greaterThan !== undefined) {
        return Q.greaterThan(B.greaterThan);
      }
      if (B.greaterThanOrEquals !== undefined) {
        return Q.greaterThanOrEquals(B.greaterThanOrEquals);
      }
      if (B.lessThan !== undefined) {
        return Q.lessThan(B.lessThan);
      }
      if (B.lessThanOrEquals !== undefined) {
        return Q.lessThanOrEquals(B.lessThanOrEquals);
      }
      if (B.in !== undefined) {
        return Q.in(B.in);
      }
      if (B.notIn !== undefined) {
        return Q.notIn(B.notIn);
      }
      if (B.startsWith !== undefined) {
        return Q.startsWith(B.startsWith);
      }
      if (B.listContains !== undefined) {
        return Q.listContains(B.listContains);
      }
      if (B.stringContains !== undefined) {
        return Q.stringContains(B.stringContains);
      }
      if (B.andAll !== undefined) {
        return Q.andAll(B.andAll);
      }
      if (B.orAll !== undefined) {
        return Q.orAll(B.orAll);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(hU1 ||= {});
  var gU1;
  (A => {
    A.visit = r((B, Q) => {
      if (B.retrieveConfig !== undefined) {
        return Q.retrieveConfig(B.retrieveConfig);
      }
      if (B.retrieveAndGenerateConfig !== undefined) {
        return Q.retrieveAndGenerateConfig(B.retrieveAndGenerateConfig);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(gU1 ||= {});
  var uU1;
  (A => {
    A.visit = r((B, Q) => {
      if (B.knowledgeBaseConfig !== undefined) {
        return Q.knowledgeBaseConfig(B.knowledgeBaseConfig);
      }
      if (B.precomputedRagSourceConfig !== undefined) {
        return Q.precomputedRagSourceConfig(B.precomputedRagSourceConfig);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(uU1 ||= {});
  var mU1;
  (A => {
    A.visit = r((B, Q) => {
      if (B.models !== undefined) {
        return Q.models(B.models);
      }
      if (B.ragConfigs !== undefined) {
        return Q.ragConfigs(B.ragConfigs);
      }
      return Q._(B.$unknown[0], B.$unknown[1]);
    }, "visit");
  })(mU1 ||= {});
  var NkA = r(A => ({
    ...A,
    ...(A.trainingDataConfig && {
      trainingDataConfig: lU1(A.trainingDataConfig)
    }),
    ...(A.customizationConfig && {
      customizationConfig: A.customizationConfig
    })
  }), "CreateModelCustomizationJobRequestFilterSensitiveLog");
  var LkA = r(A => ({
    ...A,
    ...(A.trainingDataConfig && {
      trainingDataConfig: lU1(A.trainingDataConfig)
    }),
    ...(A.customizationConfig && {
      customizationConfig: A.customizationConfig
    })
  }), "GetModelCustomizationJobResponseFilterSensitiveLog");
  var Af9 = r(A => {
    if (A.equals !== undefined) {
      return {
        equals: A.equals
      };
    }
    if (A.notEquals !== undefined) {
      return {
        notEquals: A.notEquals
      };
    }
    if (A.greaterThan !== undefined) {
      return {
        greaterThan: A.greaterThan
      };
    }
    if (A.greaterThanOrEquals !== undefined) {
      return {
        greaterThanOrEquals: A.greaterThanOrEquals
      };
    }
    if (A.lessThan !== undefined) {
      return {
        lessThan: A.lessThan
      };
    }
    if (A.lessThanOrEquals !== undefined) {
      return {
        lessThanOrEquals: A.lessThanOrEquals
      };
    }
    if (A.in !== undefined) {
      return {
        in: A.in
      };
    }
    if (A.notIn !== undefined) {
      return {
        notIn: A.notIn
      };
    }
    if (A.startsWith !== undefined) {
      return {
        startsWith: A.startsWith
      };
    }
    if (A.listContains !== undefined) {
      return {
        listContains: A.listContains
      };
    }
    if (A.stringContains !== undefined) {
      return {
        stringContains: A.stringContains
      };
    }
    if (A.andAll !== undefined) {
      return {
        andAll: v.SENSITIVE_STRING
      };
    }
    if (A.orAll !== undefined) {
      return {
        orAll: v.SENSITIVE_STRING
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "RetrievalFilterFilterSensitiveLog");
  var MkA = r(A => ({
    ...A,
    ...(A.filter && {
      filter: v.SENSITIVE_STRING
    }),
    ...(A.implicitFilterConfiguration && {
      implicitFilterConfiguration: xyA(A.implicitFilterConfiguration)
    }),
    ...(A.rerankingConfiguration && {
      rerankingConfiguration: hyA(A.rerankingConfiguration)
    })
  }), "KnowledgeBaseVectorSearchConfigurationFilterSensitiveLog");
  var YA0 = r(A => ({
    ...A,
    ...(A.vectorSearchConfiguration && {
      vectorSearchConfiguration: MkA(A.vectorSearchConfiguration)
    })
  }), "KnowledgeBaseRetrievalConfigurationFilterSensitiveLog");
  var OkA = r(A => ({
    ...A,
    ...(A.retrievalConfiguration && {
      retrievalConfiguration: YA0(A.retrievalConfiguration)
    }),
    ...(A.generationConfiguration && {
      generationConfiguration: _yA(A.generationConfiguration)
    })
  }), "KnowledgeBaseRetrieveAndGenerateConfigurationFilterSensitiveLog");
  var RkA = r(A => ({
    ...A,
    ...(A.knowledgeBaseRetrievalConfiguration && {
      knowledgeBaseRetrievalConfiguration: YA0(A.knowledgeBaseRetrievalConfiguration)
    })
  }), "RetrieveConfigFilterSensitiveLog");
  var TkA = r(A => ({
    ...A,
    ...(A.knowledgeBaseConfiguration && {
      knowledgeBaseConfiguration: OkA(A.knowledgeBaseConfiguration)
    }),
    ...(A.externalSourcesConfiguration && {
      externalSourcesConfiguration: kyA(A.externalSourcesConfiguration)
    })
  }), "RetrieveAndGenerateConfigurationFilterSensitiveLog");
  var PkA = r(A => {
    if (A.retrieveConfig !== undefined) {
      return {
        retrieveConfig: RkA(A.retrieveConfig)
      };
    }
    if (A.retrieveAndGenerateConfig !== undefined) {
      return {
        retrieveAndGenerateConfig: TkA(A.retrieveAndGenerateConfig)
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "KnowledgeBaseConfigFilterSensitiveLog");
  var SkA = r(A => {
    if (A.knowledgeBaseConfig !== undefined) {
      return {
        knowledgeBaseConfig: PkA(A.knowledgeBaseConfig)
      };
    }
    if (A.precomputedRagSourceConfig !== undefined) {
      return {
        precomputedRagSourceConfig: A.precomputedRagSourceConfig
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "RAGConfigFilterSensitiveLog");
  var IA0 = r(A => {
    if (A.models !== undefined) {
      return {
        models: A.models.map(B => PyA(B))
      };
    }
    if (A.ragConfigs !== undefined) {
      return {
        ragConfigs: A.ragConfigs.map(B => SkA(B))
      };
    }
    if (A.$unknown !== undefined) {
      return {
        [A.$unknown[0]]: "UNKNOWN"
      };
    }
  }, "EvaluationInferenceConfigFilterSensitiveLog");
  var jkA = r(A => ({
    ...A,
    ...(A.jobDescription && {
      jobDescription: v.SENSITIVE_STRING
    }),
    ...(A.evaluationConfig && {
      evaluationConfig: e00(A.evaluationConfig)
    }),
    ...(A.inferenceConfig && {
      inferenceConfig: IA0(A.inferenceConfig)
    })
  }), "CreateEvaluationJobRequestFilterSensitiveLog");
  var ykA = r(A => ({
    ...A,
    ...(A.jobDescription && {
      jobDescription: v.SENSITIVE_STRING
    }),
    ...(A.evaluationConfig && {
      evaluationConfig: e00(A.evaluationConfig)
    }),
    ...(A.inferenceConfig && {
      inferenceConfig: IA0(A.inferenceConfig)
    })
  }), "GetEvaluationJobResponseFilterSensitiveLog");
  var Bf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/evaluation-jobs/batch-delete");
    let G;
    G = JSON.stringify(v.take(A, {
      jobIdentifiers: r(Y => v._json(Y), "jobIdentifiers")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_BatchDeleteEvaluationJobCommand");
  var Qf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/custom-models/create-custom-model");
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      modelKmsKeyArn: [],
      modelName: [],
      modelSourceConfig: r(Y => v._json(Y), "modelSourceConfig"),
      modelTags: r(Y => v._json(Y), "modelTags"),
      roleArn: []
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateCustomModelCommand");
  var Zf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/evaluation-jobs");
    let G;
    G = JSON.stringify(v.take(A, {
      applicationType: [],
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      customerEncryptionKeyId: [],
      evaluationConfig: r(Y => dg9(Y, B), "evaluationConfig"),
      inferenceConfig: r(Y => cg9(Y, B), "inferenceConfig"),
      jobDescription: [],
      jobName: [],
      jobTags: r(Y => v._json(Y), "jobTags"),
      outputDataConfig: r(Y => v._json(Y), "outputDataConfig"),
      roleArn: []
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateEvaluationJobCommand");
  var Gf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/create-foundation-model-agreement");
    let G;
    G = JSON.stringify(v.take(A, {
      modelId: [],
      offerToken: []
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateFoundationModelAgreementCommand");
  var Yf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/guardrails");
    let G;
    G = JSON.stringify(v.take(A, {
      blockedInputMessaging: [],
      blockedOutputsMessaging: [],
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      contentPolicyConfig: r(Y => v._json(Y), "contentPolicyConfig"),
      contextualGroundingPolicyConfig: r(Y => kkA(Y, B), "contextualGroundingPolicyConfig"),
      crossRegionConfig: r(Y => v._json(Y), "crossRegionConfig"),
      description: [],
      kmsKeyId: [],
      name: [],
      sensitiveInformationPolicyConfig: r(Y => v._json(Y), "sensitiveInformationPolicyConfig"),
      tags: r(Y => v._json(Y), "tags"),
      topicPolicyConfig: r(Y => v._json(Y), "topicPolicyConfig"),
      wordPolicyConfig: r(Y => v._json(Y), "wordPolicyConfig")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateGuardrailCommand");
  var If9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/guardrails/{guardrailIdentifier}");
    Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", false);
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      description: []
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateGuardrailVersionCommand");
  var Wf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/inference-profiles");
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      description: [],
      inferenceProfileName: [],
      modelSource: r(Y => v._json(Y), "modelSource"),
      tags: r(Y => v._json(Y), "tags")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateInferenceProfileCommand");
  var Jf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/marketplace-model/endpoints");
    let G;
    G = JSON.stringify(v.take(A, {
      acceptEula: [],
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      endpointConfig: r(Y => v._json(Y), "endpointConfig"),
      endpointName: [],
      modelSourceIdentifier: [],
      tags: r(Y => v._json(Y), "tags")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateMarketplaceModelEndpointCommand");
  var Xf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/model-copy-jobs");
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      modelKmsKeyId: [],
      sourceModelArn: [],
      targetModelName: [],
      targetModelTags: r(Y => v._json(Y), "targetModelTags")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateModelCopyJobCommand");
  var Ff9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/model-customization-jobs");
    let G;
    G = JSON.stringify(v.take(A, {
      baseModelIdentifier: [],
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      customModelKmsKeyId: [],
      customModelName: [],
      customModelTags: r(Y => v._json(Y), "customModelTags"),
      customizationConfig: r(Y => v._json(Y), "customizationConfig"),
      customizationType: [],
      hyperParameters: r(Y => v._json(Y), "hyperParameters"),
      jobName: [],
      jobTags: r(Y => v._json(Y), "jobTags"),
      outputDataConfig: r(Y => v._json(Y), "outputDataConfig"),
      roleArn: [],
      trainingDataConfig: r(Y => v._json(Y), "trainingDataConfig"),
      validationDataConfig: r(Y => v._json(Y), "validationDataConfig"),
      vpcConfig: r(Y => v._json(Y), "vpcConfig")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateModelCustomizationJobCommand");
  var Vf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/model-import-jobs");
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [],
      importedModelKmsKeyId: [],
      importedModelName: [],
      importedModelTags: r(Y => v._json(Y), "importedModelTags"),
      jobName: [],
      jobTags: r(Y => v._json(Y), "jobTags"),
      modelDataSource: r(Y => v._json(Y), "modelDataSource"),
      roleArn: [],
      vpcConfig: r(Y => v._json(Y), "vpcConfig")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateModelImportJobCommand");
  var Kf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/model-invocation-job");
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      inputDataConfig: r(Y => v._json(Y), "inputDataConfig"),
      jobName: [],
      modelId: [],
      outputDataConfig: r(Y => v._json(Y), "outputDataConfig"),
      roleArn: [],
      tags: r(Y => v._json(Y), "tags"),
      timeoutDurationInHours: [],
      vpcConfig: r(Y => v._json(Y), "vpcConfig")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateModelInvocationJobCommand");
  var Hf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/prompt-routers");
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      description: [],
      fallbackModel: r(Y => v._json(Y), "fallbackModel"),
      models: r(Y => v._json(Y), "models"),
      promptRouterName: [],
      routingCriteria: r(Y => Ju9(Y, B), "routingCriteria"),
      tags: r(Y => v._json(Y), "tags")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreatePromptRouterCommand");
  var zf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/provisioned-model-throughput");
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      commitmentDuration: [],
      modelId: [],
      modelUnits: [],
      provisionedModelName: [],
      tags: r(Y => v._json(Y), "tags")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_CreateProvisionedModelThroughputCommand");
  var Df9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/custom-models/{modelIdentifier}");
    Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", false);
    let G;
    Q.m("DELETE").h(Z).b(G);
    return Q.build();
  }, "se_DeleteCustomModelCommand");
  var Cf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/delete-foundation-model-agreement");
    let G;
    G = JSON.stringify(v.take(A, {
      modelId: []
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_DeleteFoundationModelAgreementCommand");
  var Uf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/guardrails/{guardrailIdentifier}");
    Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", false);
    let G = v.map({
      [dU1]: [, A[dU1]]
    });
    let Y;
    Q.m("DELETE").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_DeleteGuardrailCommand");
  var Ef9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/imported-models/{modelIdentifier}");
    Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", false);
    let G;
    Q.m("DELETE").h(Z).b(G);
    return Q.build();
  }, "se_DeleteImportedModelCommand");
  var $f9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/inference-profiles/{inferenceProfileIdentifier}");
    Q.p("inferenceProfileIdentifier", () => A.inferenceProfileIdentifier, "{inferenceProfileIdentifier}", false);
    let G;
    Q.m("DELETE").h(Z).b(G);
    return Q.build();
  }, "se_DeleteInferenceProfileCommand");
  var wf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/marketplace-model/endpoints/{endpointArn}");
    Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", false);
    let G;
    Q.m("DELETE").h(Z).b(G);
    return Q.build();
  }, "se_DeleteMarketplaceModelEndpointCommand");
  var qf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/logging/modelinvocations");
    let G;
    Q.m("DELETE").h(Z).b(G);
    return Q.build();
  }, "se_DeleteModelInvocationLoggingConfigurationCommand");
  var Nf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/prompt-routers/{promptRouterArn}");
    Q.p("promptRouterArn", () => A.promptRouterArn, "{promptRouterArn}", false);
    let G;
    Q.m("DELETE").h(Z).b(G);
    return Q.build();
  }, "se_DeletePromptRouterCommand");
  var Lf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/provisioned-model-throughput/{provisionedModelId}");
    Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", false);
    let G;
    Q.m("DELETE").h(Z).b(G);
    return Q.build();
  }, "se_DeleteProvisionedModelThroughputCommand");
  var Mf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/marketplace-model/endpoints/{endpointArn}/registration");
    Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", false);
    let G;
    Q.m("DELETE").h(Z).b(G);
    return Q.build();
  }, "se_DeregisterMarketplaceModelEndpointCommand");
  var Of9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/custom-models/{modelIdentifier}");
    Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetCustomModelCommand");
  var Rf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/evaluation-jobs/{jobIdentifier}");
    Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetEvaluationJobCommand");
  var Tf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/foundation-models/{modelIdentifier}");
    Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetFoundationModelCommand");
  var Pf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/foundation-model-availability/{modelId}");
    Q.p("modelId", () => A.modelId, "{modelId}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetFoundationModelAvailabilityCommand");
  var Sf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/guardrails/{guardrailIdentifier}");
    Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", false);
    let G = v.map({
      [dU1]: [, A[dU1]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_GetGuardrailCommand");
  var jf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/imported-models/{modelIdentifier}");
    Q.p("modelIdentifier", () => A.modelIdentifier, "{modelIdentifier}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetImportedModelCommand");
  var yf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/inference-profiles/{inferenceProfileIdentifier}");
    Q.p("inferenceProfileIdentifier", () => A.inferenceProfileIdentifier, "{inferenceProfileIdentifier}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetInferenceProfileCommand");
  var kf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/marketplace-model/endpoints/{endpointArn}");
    Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetMarketplaceModelEndpointCommand");
  var _f9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-copy-jobs/{jobArn}");
    Q.p("jobArn", () => A.jobArn, "{jobArn}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetModelCopyJobCommand");
  var xf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-customization-jobs/{jobIdentifier}");
    Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetModelCustomizationJobCommand");
  var vf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-import-jobs/{jobIdentifier}");
    Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetModelImportJobCommand");
  var bf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-invocation-job/{jobIdentifier}");
    Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetModelInvocationJobCommand");
  var ff9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/logging/modelinvocations");
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetModelInvocationLoggingConfigurationCommand");
  var hf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/prompt-routers/{promptRouterArn}");
    Q.p("promptRouterArn", () => A.promptRouterArn, "{promptRouterArn}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetPromptRouterCommand");
  var gf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/provisioned-model-throughput/{provisionedModelId}");
    Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", false);
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetProvisionedModelThroughputCommand");
  var uf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/use-case-for-model-access");
    let G;
    Q.m("GET").h(Z).b(G);
    return Q.build();
  }, "se_GetUseCaseForModelAccessCommand");
  var mf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/custom-models");
    let G = v.map({
      [xK]: [() => A.creationTimeBefore !== undefined, () => v.serializeDateTime(A[xK]).toString()],
      [_K]: [() => A.creationTimeAfter !== undefined, () => v.serializeDateTime(A[_K]).toString()],
      [vK]: [, A[vK]],
      [ljA]: [, A[ljA]],
      [njA]: [, A[njA]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [lX]: [, A[lX]],
      [pX]: [, A[pX]],
      [sjA]: [() => A.isOwned !== undefined, () => A[sjA].toString()],
      [ojA]: [, A[ojA]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListCustomModelsCommand");
  var df9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/evaluation-jobs");
    let G = v.map({
      [_K]: [() => A.creationTimeAfter !== undefined, () => v.serializeDateTime(A[_K]).toString()],
      [xK]: [() => A.creationTimeBefore !== undefined, () => v.serializeDateTime(A[xK]).toString()],
      [RC]: [, A[RC]],
      [mjA]: [, A[mjA]],
      [vK]: [, A[vK]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [lX]: [, A[lX]],
      [pX]: [, A[pX]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListEvaluationJobsCommand");
  var cf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/list-foundation-model-agreement-offers/{modelId}");
    Q.p("modelId", () => A.modelId, "{modelId}", false);
    let G = v.map({
      [tjA]: [, A[tjA]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListFoundationModelAgreementOffersCommand");
  var lf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/foundation-models");
    let G = v.map({
      [ijA]: [, A[ijA]],
      [djA]: [, A[djA]],
      [pjA]: [, A[pjA]],
      [cjA]: [, A[cjA]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListFoundationModelsCommand");
  var pf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/guardrails");
    let G = v.map({
      [ajA]: [, A[ajA]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListGuardrailsCommand");
  var if9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/imported-models");
    let G = v.map({
      [xK]: [() => A.creationTimeBefore !== undefined, () => v.serializeDateTime(A[xK]).toString()],
      [_K]: [() => A.creationTimeAfter !== undefined, () => v.serializeDateTime(A[_K]).toString()],
      [vK]: [, A[vK]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [lX]: [, A[lX]],
      [pX]: [, A[pX]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListImportedModelsCommand");
  var nf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/inference-profiles");
    let G = v.map({
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [o00]: [, A[Nm9]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListInferenceProfilesCommand");
  var af9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/marketplace-model/endpoints");
    let G = v.map({
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [wm9]: [, A[$m9]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListMarketplaceModelEndpointsCommand");
  var sf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-copy-jobs");
    let G = v.map({
      [_K]: [() => A.creationTimeAfter !== undefined, () => v.serializeDateTime(A[_K]).toString()],
      [xK]: [() => A.creationTimeBefore !== undefined, () => v.serializeDateTime(A[xK]).toString()],
      [RC]: [, A[RC]],
      [ejA]: [, A[ejA]],
      [AyA]: [, A[AyA]],
      [qm9]: [, A[Lm9]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [lX]: [, A[lX]],
      [pX]: [, A[pX]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListModelCopyJobsCommand");
  var rf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-customization-jobs");
    let G = v.map({
      [_K]: [() => A.creationTimeAfter !== undefined, () => v.serializeDateTime(A[_K]).toString()],
      [xK]: [() => A.creationTimeBefore !== undefined, () => v.serializeDateTime(A[xK]).toString()],
      [RC]: [, A[RC]],
      [vK]: [, A[vK]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [lX]: [, A[lX]],
      [pX]: [, A[pX]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListModelCustomizationJobsCommand");
  var of9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-import-jobs");
    let G = v.map({
      [_K]: [() => A.creationTimeAfter !== undefined, () => v.serializeDateTime(A[_K]).toString()],
      [xK]: [() => A.creationTimeBefore !== undefined, () => v.serializeDateTime(A[xK]).toString()],
      [RC]: [, A[RC]],
      [vK]: [, A[vK]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [lX]: [, A[lX]],
      [pX]: [, A[pX]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListModelImportJobsCommand");
  var tf9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-invocation-jobs");
    let G = v.map({
      [ByA]: [() => A.submitTimeAfter !== undefined, () => v.serializeDateTime(A[ByA]).toString()],
      [QyA]: [() => A.submitTimeBefore !== undefined, () => v.serializeDateTime(A[QyA]).toString()],
      [RC]: [, A[RC]],
      [vK]: [, A[vK]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [lX]: [, A[lX]],
      [pX]: [, A[pX]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListModelInvocationJobsCommand");
  var ef9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/prompt-routers");
    let G = v.map({
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [o00]: [, A[o00]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListPromptRoutersCommand");
  var Ah9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/provisioned-model-throughputs");
    let G = v.map({
      [_K]: [() => A.creationTimeAfter !== undefined, () => v.serializeDateTime(A[_K]).toString()],
      [xK]: [() => A.creationTimeBefore !== undefined, () => v.serializeDateTime(A[xK]).toString()],
      [RC]: [, A[RC]],
      [rjA]: [, A[rjA]],
      [vK]: [, A[vK]],
      [JZ]: [() => A.maxResults !== undefined, () => A[JZ].toString()],
      [XZ]: [, A[XZ]],
      [lX]: [, A[lX]],
      [pX]: [, A[pX]]
    });
    let Y;
    Q.m("GET").h(Z).q(G).b(Y);
    return Q.build();
  }, "se_ListProvisionedModelThroughputsCommand");
  var Bh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/listTagsForResource");
    let G;
    G = JSON.stringify(v.take(A, {
      resourceARN: []
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_ListTagsForResourceCommand");
  var Qh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/logging/modelinvocations");
    let G;
    G = JSON.stringify(v.take(A, {
      loggingConfig: r(Y => v._json(Y), "loggingConfig")
    }));
    Q.m("PUT").h(Z).b(G);
    return Q.build();
  }, "se_PutModelInvocationLoggingConfigurationCommand");
  var Zh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/use-case-for-model-access");
    let G;
    G = JSON.stringify(v.take(A, {
      formData: r(Y => B.base64Encoder(Y), "formData")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_PutUseCaseForModelAccessCommand");
  var Gh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/marketplace-model/endpoints/{endpointIdentifier}/registration");
    Q.p("endpointIdentifier", () => A.endpointIdentifier, "{endpointIdentifier}", false);
    let G;
    G = JSON.stringify(v.take(A, {
      modelSourceIdentifier: []
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_RegisterMarketplaceModelEndpointCommand");
  var Yh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/evaluation-job/{jobIdentifier}/stop");
    Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", false);
    let G;
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_StopEvaluationJobCommand");
  var Ih9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-customization-jobs/{jobIdentifier}/stop");
    Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", false);
    let G;
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_StopModelCustomizationJobCommand");
  var Wh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {};
    Q.bp("/model-invocation-job/{jobIdentifier}/stop");
    Q.p("jobIdentifier", () => A.jobIdentifier, "{jobIdentifier}", false);
    let G;
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_StopModelInvocationJobCommand");
  var Jh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/tagResource");
    let G;
    G = JSON.stringify(v.take(A, {
      resourceARN: [],
      tags: r(Y => v._json(Y), "tags")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_TagResourceCommand");
  var Xh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/untagResource");
    let G;
    G = JSON.stringify(v.take(A, {
      resourceARN: [],
      tagKeys: r(Y => v._json(Y), "tagKeys")
    }));
    Q.m("POST").h(Z).b(G);
    return Q.build();
  }, "se_UntagResourceCommand");
  var Fh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/guardrails/{guardrailIdentifier}");
    Q.p("guardrailIdentifier", () => A.guardrailIdentifier, "{guardrailIdentifier}", false);
    let G;
    G = JSON.stringify(v.take(A, {
      blockedInputMessaging: [],
      blockedOutputsMessaging: [],
      contentPolicyConfig: r(Y => v._json(Y), "contentPolicyConfig"),
      contextualGroundingPolicyConfig: r(Y => kkA(Y, B), "contextualGroundingPolicyConfig"),
      crossRegionConfig: r(Y => v._json(Y), "crossRegionConfig"),
      description: [],
      kmsKeyId: [],
      name: [],
      sensitiveInformationPolicyConfig: r(Y => v._json(Y), "sensitiveInformationPolicyConfig"),
      topicPolicyConfig: r(Y => v._json(Y), "topicPolicyConfig"),
      wordPolicyConfig: r(Y => v._json(Y), "wordPolicyConfig")
    }));
    Q.m("PUT").h(Z).b(G);
    return Q.build();
  }, "se_UpdateGuardrailCommand");
  var Vh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/marketplace-model/endpoints/{endpointArn}");
    Q.p("endpointArn", () => A.endpointArn, "{endpointArn}", false);
    let G;
    G = JSON.stringify(v.take(A, {
      clientRequestToken: [true, Y => Y ?? TC.v4()],
      endpointConfig: r(Y => v._json(Y), "endpointConfig")
    }));
    Q.m("PATCH").h(Z).b(G);
    return Q.build();
  }, "se_UpdateMarketplaceModelEndpointCommand");
  var Kh9 = r(async (A, B) => {
    let Q = q2.requestBuilder(A, B);
    let Z = {
      "content-type": "application/json"
    };
    Q.bp("/provisioned-model-throughput/{provisionedModelId}");
    Q.p("provisionedModelId", () => A.provisionedModelId, "{provisionedModelId}", false);
    let G;
    G = JSON.stringify(v.take(A, {
      desiredModelId: [],
      desiredProvisionedModelName: []
    }));
    Q.m("PATCH").h(Z).b(G);
    return Q.build();
  }, "se_UpdateProvisionedModelThroughputCommand");
  var Hh9 = r(async (A, B) => {
    if (A.statusCode !== 202 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      errors: v._json,
      evaluationJobs: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_BatchDeleteEvaluationJobCommand");
  var zh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelArn: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateCustomModelCommand");
  var Dh9 = r(async (A, B) => {
    if (A.statusCode !== 202 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      jobArn: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateEvaluationJobCommand");
  var Ch9 = r(async (A, B) => {
    if (A.statusCode !== 202 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelId: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateFoundationModelAgreementCommand");
  var Uh9 = r(async (A, B) => {
    if (A.statusCode !== 202 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      createdAt: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "createdAt"),
      guardrailArn: v.expectString,
      guardrailId: v.expectString,
      version: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateGuardrailCommand");
  var Eh9 = r(async (A, B) => {
    if (A.statusCode !== 202 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      guardrailId: v.expectString,
      version: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateGuardrailVersionCommand");
  var $h9 = r(async (A, B) => {
    if (A.statusCode !== 201 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      inferenceProfileArn: v.expectString,
      status: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateInferenceProfileCommand");
  var wh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      marketplaceModelEndpoint: r(Y => pU1(Y, B), "marketplaceModelEndpoint")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateMarketplaceModelEndpointCommand");
  var qh9 = r(async (A, B) => {
    if (A.statusCode !== 201 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      jobArn: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateModelCopyJobCommand");
  var Nh9 = r(async (A, B) => {
    if (A.statusCode !== 201 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      jobArn: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateModelCustomizationJobCommand");
  var Lh9 = r(async (A, B) => {
    if (A.statusCode !== 201 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      jobArn: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateModelImportJobCommand");
  var Mh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      jobArn: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateModelInvocationJobCommand");
  var Oh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      promptRouterArn: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreatePromptRouterCommand");
  var Rh9 = r(async (A, B) => {
    if (A.statusCode !== 201 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      provisionedModelArn: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_CreateProvisionedModelThroughputCommand");
  var Th9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeleteCustomModelCommand");
  var Ph9 = r(async (A, B) => {
    if (A.statusCode !== 202 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeleteFoundationModelAgreementCommand");
  var Sh9 = r(async (A, B) => {
    if (A.statusCode !== 202 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeleteGuardrailCommand");
  var jh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeleteImportedModelCommand");
  var yh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeleteInferenceProfileCommand");
  var kh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeleteMarketplaceModelEndpointCommand");
  var _h9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeleteModelInvocationLoggingConfigurationCommand");
  var xh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeletePromptRouterCommand");
  var vh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeleteProvisionedModelThroughputCommand");
  var bh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_DeregisterMarketplaceModelEndpointCommand");
  var fh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      baseModelArn: v.expectString,
      creationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "creationTime"),
      customizationConfig: r(Y => v._json(KB.awsExpectUnion(Y)), "customizationConfig"),
      customizationType: v.expectString,
      failureMessage: v.expectString,
      hyperParameters: v._json,
      jobArn: v.expectString,
      jobName: v.expectString,
      modelArn: v.expectString,
      modelKmsKeyArn: v.expectString,
      modelName: v.expectString,
      modelStatus: v.expectString,
      outputDataConfig: v._json,
      trainingDataConfig: v._json,
      trainingMetrics: r(Y => mkA(Y, B), "trainingMetrics"),
      validationDataConfig: v._json,
      validationMetrics: r(Y => dkA(Y, B), "validationMetrics")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetCustomModelCommand");
  var hh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      applicationType: v.expectString,
      creationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "creationTime"),
      customerEncryptionKeyId: v.expectString,
      evaluationConfig: r(Y => Lu9(KB.awsExpectUnion(Y), B), "evaluationConfig"),
      failureMessages: v._json,
      inferenceConfig: r(Y => Mu9(KB.awsExpectUnion(Y), B), "inferenceConfig"),
      jobArn: v.expectString,
      jobDescription: v.expectString,
      jobName: v.expectString,
      jobType: v.expectString,
      lastModifiedTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "lastModifiedTime"),
      outputDataConfig: v._json,
      roleArn: v.expectString,
      status: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetEvaluationJobCommand");
  var gh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelDetails: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetFoundationModelCommand");
  var uh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      agreementAvailability: v._json,
      authorizationStatus: v.expectString,
      entitlementAvailability: v.expectString,
      modelId: v.expectString,
      regionAvailability: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetFoundationModelAvailabilityCommand");
  var mh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      blockedInputMessaging: v.expectString,
      blockedOutputsMessaging: v.expectString,
      contentPolicy: v._json,
      contextualGroundingPolicy: r(Y => vu9(Y, B), "contextualGroundingPolicy"),
      createdAt: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "createdAt"),
      crossRegionDetails: v._json,
      description: v.expectString,
      failureRecommendations: v._json,
      guardrailArn: v.expectString,
      guardrailId: v.expectString,
      kmsKeyArn: v.expectString,
      name: v.expectString,
      sensitiveInformationPolicy: v._json,
      status: v.expectString,
      statusReasons: v._json,
      topicPolicy: v._json,
      updatedAt: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "updatedAt"),
      version: v.expectString,
      wordPolicy: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetGuardrailCommand");
  var dh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      creationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "creationTime"),
      customModelUnits: v._json,
      instructSupported: v.expectBoolean,
      jobArn: v.expectString,
      jobName: v.expectString,
      modelArchitecture: v.expectString,
      modelArn: v.expectString,
      modelDataSource: r(Y => v._json(KB.awsExpectUnion(Y)), "modelDataSource"),
      modelKmsKeyArn: v.expectString,
      modelName: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetImportedModelCommand");
  var ch9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      createdAt: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "createdAt"),
      description: v.expectString,
      inferenceProfileArn: v.expectString,
      inferenceProfileId: v.expectString,
      inferenceProfileName: v.expectString,
      models: v._json,
      status: v.expectString,
      type: v.expectString,
      updatedAt: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "updatedAt")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetInferenceProfileCommand");
  var lh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      marketplaceModelEndpoint: r(Y => pU1(Y, B), "marketplaceModelEndpoint")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetMarketplaceModelEndpointCommand");
  var ph9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      creationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "creationTime"),
      failureMessage: v.expectString,
      jobArn: v.expectString,
      sourceAccountId: v.expectString,
      sourceModelArn: v.expectString,
      sourceModelName: v.expectString,
      status: v.expectString,
      targetModelArn: v.expectString,
      targetModelKmsKeyArn: v.expectString,
      targetModelName: v.expectString,
      targetModelTags: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetModelCopyJobCommand");
  var ih9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      baseModelArn: v.expectString,
      clientRequestToken: v.expectString,
      creationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "creationTime"),
      customizationConfig: r(Y => v._json(KB.awsExpectUnion(Y)), "customizationConfig"),
      customizationType: v.expectString,
      endTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "endTime"),
      failureMessage: v.expectString,
      hyperParameters: v._json,
      jobArn: v.expectString,
      jobName: v.expectString,
      lastModifiedTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "lastModifiedTime"),
      outputDataConfig: v._json,
      outputModelArn: v.expectString,
      outputModelKmsKeyArn: v.expectString,
      outputModelName: v.expectString,
      roleArn: v.expectString,
      status: v.expectString,
      statusDetails: r(Y => ukA(Y, B), "statusDetails"),
      trainingDataConfig: v._json,
      trainingMetrics: r(Y => mkA(Y, B), "trainingMetrics"),
      validationDataConfig: v._json,
      validationMetrics: r(Y => dkA(Y, B), "validationMetrics"),
      vpcConfig: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetModelCustomizationJobCommand");
  var nh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      creationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "creationTime"),
      endTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "endTime"),
      failureMessage: v.expectString,
      importedModelArn: v.expectString,
      importedModelKmsKeyArn: v.expectString,
      importedModelName: v.expectString,
      jobArn: v.expectString,
      jobName: v.expectString,
      lastModifiedTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "lastModifiedTime"),
      modelDataSource: r(Y => v._json(KB.awsExpectUnion(Y)), "modelDataSource"),
      roleArn: v.expectString,
      status: v.expectString,
      vpcConfig: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetModelImportJobCommand");
  var ah9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      clientRequestToken: v.expectString,
      endTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "endTime"),
      inputDataConfig: r(Y => v._json(KB.awsExpectUnion(Y)), "inputDataConfig"),
      jobArn: v.expectString,
      jobExpirationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "jobExpirationTime"),
      jobName: v.expectString,
      lastModifiedTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "lastModifiedTime"),
      message: v.expectString,
      modelId: v.expectString,
      outputDataConfig: r(Y => v._json(KB.awsExpectUnion(Y)), "outputDataConfig"),
      roleArn: v.expectString,
      status: v.expectString,
      submitTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "submitTime"),
      timeoutDurationInHours: v.expectInt32,
      vpcConfig: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetModelInvocationJobCommand");
  var sh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      loggingConfig: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetModelInvocationLoggingConfigurationCommand");
  var rh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      createdAt: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "createdAt"),
      description: v.expectString,
      fallbackModel: v._json,
      models: v._json,
      promptRouterArn: v.expectString,
      promptRouterName: v.expectString,
      routingCriteria: r(Y => gkA(Y, B), "routingCriteria"),
      status: v.expectString,
      type: v.expectString,
      updatedAt: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "updatedAt")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetPromptRouterCommand");
  var oh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      commitmentDuration: v.expectString,
      commitmentExpirationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "commitmentExpirationTime"),
      creationTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "creationTime"),
      desiredModelArn: v.expectString,
      desiredModelUnits: v.expectInt32,
      failureMessage: v.expectString,
      foundationModelArn: v.expectString,
      lastModifiedTime: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "lastModifiedTime"),
      modelArn: v.expectString,
      modelUnits: v.expectInt32,
      provisionedModelArn: v.expectString,
      provisionedModelName: v.expectString,
      status: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetProvisionedModelThroughputCommand");
  var th9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      formData: B.base64Decoder
    });
    Object.assign(Q, G);
    return Q;
  }, "de_GetUseCaseForModelAccessCommand");
  var eh9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelSummaries: r(Y => qu9(Y, B), "modelSummaries"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListCustomModelsCommand");
  var Ag9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      jobSummaries: r(Y => Ou9(Y, B), "jobSummaries"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListEvaluationJobsCommand");
  var Bg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelId: v.expectString,
      offers: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListFoundationModelAgreementOffersCommand");
  var Qg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelSummaries: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListFoundationModelsCommand");
  var Zg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      guardrails: r(Y => bu9(Y, B), "guardrails"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListGuardrailsCommand");
  var Gg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelSummaries: r(Y => gu9(Y, B), "modelSummaries"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListImportedModelsCommand");
  var Yg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      inferenceProfileSummaries: r(Y => uu9(Y, B), "inferenceProfileSummaries"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListInferenceProfilesCommand");
  var Ig9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      marketplaceModelEndpoints: r(Y => pu9(Y, B), "marketplaceModelEndpoints"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListMarketplaceModelEndpointsCommand");
  var Wg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelCopyJobSummaries: r(Y => nu9(Y, B), "modelCopyJobSummaries"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListModelCopyJobsCommand");
  var Jg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelCustomizationJobSummaries: r(Y => su9(Y, B), "modelCustomizationJobSummaries"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListModelCustomizationJobsCommand");
  var Xg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      modelImportJobSummaries: r(Y => ou9(Y, B), "modelImportJobSummaries"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListModelImportJobsCommand");
  var Fg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      invocationJobSummaries: r(Y => eu9(Y, B), "invocationJobSummaries"),
      nextToken: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListModelInvocationJobsCommand");
  var Vg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      nextToken: v.expectString,
      promptRouterSummaries: r(Y => Bm9(Y, B), "promptRouterSummaries")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListPromptRoutersCommand");
  var Kg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      nextToken: v.expectString,
      provisionedModelSummaries: r(Y => Zm9(Y, B), "provisionedModelSummaries")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListProvisionedModelThroughputsCommand");
  var Hg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      tags: v._json
    });
    Object.assign(Q, G);
    return Q;
  }, "de_ListTagsForResourceCommand");
  var zg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_PutModelInvocationLoggingConfigurationCommand");
  var Dg9 = r(async (A, B) => {
    if (A.statusCode !== 201 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_PutUseCaseForModelAccessCommand");
  var Cg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      marketplaceModelEndpoint: r(Y => pU1(Y, B), "marketplaceModelEndpoint")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_RegisterMarketplaceModelEndpointCommand");
  var Ug9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_StopEvaluationJobCommand");
  var Eg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_StopModelCustomizationJobCommand");
  var $g9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_StopModelInvocationJobCommand");
  var wg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_TagResourceCommand");
  var qg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_UntagResourceCommand");
  var Ng9 = r(async (A, B) => {
    if (A.statusCode !== 202 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      guardrailArn: v.expectString,
      guardrailId: v.expectString,
      updatedAt: r(Y => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Y)), "updatedAt"),
      version: v.expectString
    });
    Object.assign(Q, G);
    return Q;
  }, "de_UpdateGuardrailCommand");
  var Lg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    let Z = v.expectNonNull(v.expectObject(await KB.parseJsonBody(A.body, B)), "body");
    let G = v.take(Z, {
      marketplaceModelEndpoint: r(Y => pU1(Y, B), "marketplaceModelEndpoint")
    });
    Object.assign(Q, G);
    return Q;
  }, "de_UpdateMarketplaceModelEndpointCommand");
  var Mg9 = r(async (A, B) => {
    if (A.statusCode !== 200 && A.statusCode >= 300) {
      return jB(A, B);
    }
    let Q = v.map({
      $metadata: l2(A)
    });
    await v.collectBody(A.body, B);
    return Q;
  }, "de_UpdateProvisionedModelThroughputCommand");
  var jB = r(async (A, B) => {
    let Q = {
      ...A,
      body: await KB.parseJsonErrorBody(A.body, B)
    };
    let Z = KB.loadRestJsonErrorCode(A, Q.body);
    switch (Z) {
      case "AccessDeniedException":
      case "com.amazonaws.bedrock#AccessDeniedException":
        throw await Rg9(Q, B);
      case "ConflictException":
      case "com.amazonaws.bedrock#ConflictException":
        throw await Tg9(Q, B);
      case "InternalServerException":
      case "com.amazonaws.bedrock#InternalServerException":
        throw await Pg9(Q, B);
      case "ResourceNotFoundException":
      case "com.amazonaws.bedrock#ResourceNotFoundException":
        throw await Sg9(Q, B);
      case "ThrottlingException":
      case "com.amazonaws.bedrock#ThrottlingException":
        throw await kg9(Q, B);
      case "ValidationException":
      case "com.amazonaws.bedrock#ValidationException":
        throw await xg9(Q, B);
      case "ServiceQuotaExceededException":
      case "com.amazonaws.bedrock#ServiceQuotaExceededException":
        throw await jg9(Q, B);
      case "TooManyTagsException":
      case "com.amazonaws.bedrock#TooManyTagsException":
        throw await _g9(Q, B);
      case "ServiceUnavailableException":
      case "com.amazonaws.bedrock#ServiceUnavailableException":
        throw await yg9(Q, B);
      default:
        let G = Q.body;
        return Og9({
          output: A,
          parsedBody: G,
          errorCode: Z
        });
    }
  }, "de_CommandError");
  var Og9 = v.withBaseException(u$);
  var Rg9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString
    });
    Object.assign(Q, G);
    let Y = new GyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_AccessDeniedExceptionRes");
  var Tg9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString
    });
    Object.assign(Q, G);
    let Y = new XyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_ConflictExceptionRes");
  var Pg9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString
    });
    Object.assign(Q, G);
    let Y = new YyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_InternalServerExceptionRes");
  var Sg9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString
    });
    Object.assign(Q, G);
    let Y = new IyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_ResourceNotFoundExceptionRes");
  var jg9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString
    });
    Object.assign(Q, G);
    let Y = new FyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_ServiceQuotaExceededExceptionRes");
  var yg9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString
    });
    Object.assign(Q, G);
    let Y = new VyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_ServiceUnavailableExceptionRes");
  var kg9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString
    });
    Object.assign(Q, G);
    let Y = new WyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_ThrottlingExceptionRes");
  var _g9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString,
      resourceName: v.expectString
    });
    Object.assign(Q, G);
    let Y = new KyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_TooManyTagsExceptionRes");
  var xg9 = r(async (A, B) => {
    let Q = v.map({});
    let Z = A.body;
    let G = v.take(Z, {
      message: v.expectString
    });
    Object.assign(Q, G);
    let Y = new JyA({
      $metadata: l2(A),
      ...Q
    });
    return v.decorateServiceException(Y, A.body);
  }, "de_ValidationExceptionRes");
  var WA0 = r((A, B) => {
    return Object.entries(A).reduce((Q, [Z, G]) => {
      if (G === null) {
        return Q;
      }
      Q[Z] = vg9(G, B);
      return Q;
    }, {});
  }, "se_AdditionalModelRequestFields");
  var vg9 = r((A, B) => {
    return A;
  }, "se_AdditionalModelRequestFieldsValue");
  var bg9 = r((A, B) => {
    return v.take(A, {
      customMetricConfig: r(Q => fg9(Q, B), "customMetricConfig"),
      datasetMetricConfigs: v._json,
      evaluatorModelConfig: v._json
    });
  }, "se_AutomatedEvaluationConfig");
  var fg9 = r((A, B) => {
    return v.take(A, {
      customMetrics: r(Q => hg9(Q, B), "customMetrics"),
      evaluatorModelConfig: v._json
    });
  }, "se_AutomatedEvaluationCustomMetricConfig");
  var hg9 = r((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return gg9(Q, B);
    });
  }, "se_AutomatedEvaluationCustomMetrics");
  var gg9 = r((A, B) => {
    return bU1.visit(A, {
      customMetricDefinition: r(Q => ({
        customMetricDefinition: mg9(Q, B)
      }), "customMetricDefinition"),
      _: r((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_AutomatedEvaluationCustomMetricSource");
  var ug9 = r((A, B) => {
    return v.take(A, {
      contentType: [],
      data: B.base64Encoder,
      identifier: []
    });
  }, "se_ByteContentDoc");
  var mg9 = r((A, B) => {
    return v.take(A, {
      instructions: [],
      name: [],
      ratingScale: r(Q => Zu9(Q, B), "ratingScale")
    });
  }, "se_CustomMetricDefinition");
  var dg9 = r((A, B) => {
    return fU1.visit(A, {
      automated: r(Q => ({
        automated: bg9(Q, B)
      }), "automated"),
      human: r(Q => ({
        human: v._json(Q)
      }), "human"),
      _: r((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_EvaluationConfig");
  var cg9 = r((A, B) => {
    return mU1.visit(A, {
      models: r(Q => ({
        models: v._json(Q)
      }), "models"),
      ragConfigs: r(Q => ({
        ragConfigs: Qu9(Q, B)
      }), "ragConfigs"),
      _: r((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_EvaluationInferenceConfig");
  var lg9 = r((A, B) => {
    return v.take(A, {
      byteContent: r(Q => ug9(Q, B), "byteContent"),
      s3Location: v._json,
      sourceType: []
    });
  }, "se_ExternalSource");
  var pg9 = r((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return lg9(Q, B);
    });
  }, "se_ExternalSources");
  var ig9 = r((A, B) => {
    return v.take(A, {
      additionalModelRequestFields: r(Q => WA0(Q, B), "additionalModelRequestFields"),
      guardrailConfiguration: v._json,
      kbInferenceConfig: r(Q => _kA(Q, B), "kbInferenceConfig"),
      promptTemplate: v._json
    });
  }, "se_ExternalSourcesGenerationConfiguration");
  var ng9 = r((A, B) => {
    return v.take(A, {
      generationConfiguration: r(Q => ig9(Q, B), "generationConfiguration"),
      modelArn: [],
      sources: r(Q => pg9(Q, B), "sources")
    });
  }, "se_ExternalSourcesRetrieveAndGenerateConfiguration");
  var h$ = r((A, B) => {
    return v.take(A, {
      key: [],
      value: r(Q => ag9(Q, B), "value")
    });
  }, "se_FilterAttribute");
  var ag9 = r((A, B) => {
    return A;
  }, "se_FilterValue");
  var sg9 = r((A, B) => {
    return v.take(A, {
      additionalModelRequestFields: r(Q => WA0(Q, B), "additionalModelRequestFields"),
      guardrailConfiguration: v._json,
      kbInferenceConfig: r(Q => _kA(Q, B), "kbInferenceConfig"),
      promptTemplate: v._json
    });
  }, "se_GenerationConfiguration");
  var rg9 = r((A, B) => {
    return v.take(A, {
      action: [],
      enabled: [],
      threshold: v.serializeFloat,
      type: []
    });
  }, "se_GuardrailContextualGroundingFilterConfig");
  var og9 = r((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return rg9(Q, B);
    });
  }, "se_GuardrailContextualGroundingFiltersConfig");
  var kkA = r((A, B) => {
    return v.take(A, {
      filtersConfig: r(Q => og9(Q, B), "filtersConfig")
    });
  }, "se_GuardrailContextualGroundingPolicyConfig");
  var _kA = r((A, B) => {
    return v.take(A, {
      textInferenceConfig: r(Q => Xu9(Q, B), "textInferenceConfig")
    });
  }, "se_KbInferenceConfig");
  var tg9 = r((A, B) => {
    return gU1.visit(A, {
      retrieveAndGenerateConfig: r(Q => ({
        retrieveAndGenerateConfig: Iu9(Q, B)
      }), "retrieveAndGenerateConfig"),
      retrieveConfig: r(Q => ({
        retrieveConfig: Wu9(Q, B)
      }), "retrieveConfig"),
      _: r((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_KnowledgeBaseConfig");
  var xkA = r((A, B) => {
    return v.take(A, {
      vectorSearchConfiguration: r(Q => Au9(Q, B), "vectorSearchConfiguration")
    });
  }, "se_KnowledgeBaseRetrievalConfiguration");
  var eg9 = r((A, B) => {
    return v.take(A, {
      generationConfiguration: r(Q => sg9(Q, B), "generationConfiguration"),
      knowledgeBaseId: [],
      modelArn: [],
      orchestrationConfiguration: v._json,
      retrievalConfiguration: r(Q => xkA(Q, B), "retrievalConfiguration")
    });
  }, "se_KnowledgeBaseRetrieveAndGenerateConfiguration");
  var Au9 = r((A, B) => {
    return v.take(A, {
      filter: r(Q => vkA(Q, B), "filter"),
      implicitFilterConfiguration: v._json,
      numberOfResults: [],
      overrideSearchType: [],
      rerankingConfiguration: r(Q => Ku9(Q, B), "rerankingConfiguration")
    });
  }, "se_KnowledgeBaseVectorSearchConfiguration");
  var Bu9 = r((A, B) => {
    return uU1.visit(A, {
      knowledgeBaseConfig: r(Q => ({
        knowledgeBaseConfig: tg9(Q, B)
      }), "knowledgeBaseConfig"),
      precomputedRagSourceConfig: r(Q => ({
        precomputedRagSourceConfig: v._json(Q)
      }), "precomputedRagSourceConfig"),
      _: r((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_RAGConfig");
  var Qu9 = r((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return Bu9(Q, B);
    });
  }, "se_RagConfigs");
  var Zu9 = r((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return Gu9(Q, B);
    });
  }, "se_RatingScale");
  var Gu9 = r((A, B) => {
    return v.take(A, {
      definition: [],
      value: r(Q => Yu9(Q, B), "value")
    });
  }, "se_RatingScaleItem");
  var Yu9 = r((A, B) => {
    return vU1.visit(A, {
      floatValue: r(Q => ({
        floatValue: v.serializeFloat(Q)
      }), "floatValue"),
      stringValue: r(Q => ({
        stringValue: Q
      }), "stringValue"),
      _: r((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_RatingScaleItemValue");
  var vkA = r((A, B) => {
    return hU1.visit(A, {
      andAll: r(Q => ({
        andAll: gjA(Q, B)
      }), "andAll"),
      equals: r(Q => ({
        equals: h$(Q, B)
      }), "equals"),
      greaterThan: r(Q => ({
        greaterThan: h$(Q, B)
      }), "greaterThan"),
      greaterThanOrEquals: r(Q => ({
        greaterThanOrEquals: h$(Q, B)
      }), "greaterThanOrEquals"),
      in: r(Q => ({
        in: h$(Q, B)
      }), "in"),
      lessThan: r(Q => ({
        lessThan: h$(Q, B)
      }), "lessThan"),
      lessThanOrEquals: r(Q => ({
        lessThanOrEquals: h$(Q, B)
      }), "lessThanOrEquals"),
      listContains: r(Q => ({
        listContains: h$(Q, B)
      }), "listContains"),
      notEquals: r(Q => ({
        notEquals: h$(Q, B)
      }), "notEquals"),
      notIn: r(Q => ({
        notIn: h$(Q, B)
      }), "notIn"),
      orAll: r(Q => ({
        orAll: gjA(Q, B)
      }), "orAll"),
      startsWith: r(Q => ({
        startsWith: h$(Q, B)
      }), "startsWith"),
      stringContains: r(Q => ({
        stringContains: h$(Q, B)
      }), "stringContains"),
      _: r((Q, Z) => ({
        [Q]: Z
      }), "_")
    });
  }, "se_RetrievalFilter");
  var gjA = r((A, B) => {
    return A.filter(Q => Q != null).map(Q => {
      return vkA(Q, B);
    });
  }, "se_RetrievalFilterList");
  var Iu9 = r((A, B) => {
    return v.take(A, {
      externalSourcesConfiguration: r(Q => ng9(Q, B), "externalSourcesConfiguration"),
      knowledgeBaseConfiguration: r(Q => eg9(Q, B), "knowledgeBaseConfiguration"),
      type: []
    });
  }, "se_RetrieveAndGenerateConfiguration");
  var Wu9 = r((A, B) => {
    return v.take(A, {
      knowledgeBaseId: [],
      knowledgeBaseRetrievalConfiguration: r(Q => xkA(Q, B), "knowledgeBaseRetrievalConfiguration")
    });
  }, "se_RetrieveConfig");
  var Ju9 = r((A, B) => {
    return v.take(A, {
      responseQualityDifference: v.serializeFloat
    });
  }, "se_RoutingCriteria");
  var Xu9 = r((A, B) => {
    return v.take(A, {
      maxTokens: [],
      stopSequences: v._json,
      temperature: v.serializeFloat,
      topP: v.serializeFloat
    });
  }, "se_TextInferenceConfig");
  var Fu9 = r((A, B) => {
    return v.take(A, {
      metadataConfiguration: v._json,
      modelConfiguration: r(Q => Vu9(Q, B), "modelConfiguration"),
      numberOfRerankedResults: []
    });
  }, "se_VectorSearchBedrockRerankingConfiguration");
  var Vu9 = r((A, B) => {
    return v.take(A, {
      additionalModelRequestFields: r(Q => WA0(Q, B), "additionalModelRequestFields"),
      modelArn: []
    });
  }, "se_VectorSearchBedrockRerankingModelConfiguration");
  var Ku9 = r((A, B) => {
    return v.take(A, {
      bedrockRerankingConfiguration: r(Q => Fu9(Q, B), "bedrockRerankingConfiguration"),
      type: []
    });
  }, "se_VectorSearchRerankingConfiguration");
  var JA0 = r((A, B) => {
    return Object.entries(A).reduce((Q, [Z, G]) => {
      if (G === null) {
        return Q;
      }
      Q[Z] = Hu9(G, B);
      return Q;
    }, {});
  }, "de_AdditionalModelRequestFields");
  var Hu9 = r((A, B) => {
    return A;
  }, "de_AdditionalModelRequestFieldsValue");
  var zu9 = r((A, B) => {
    return v.take(A, {
      customMetricConfig: r(Q => Du9(Q, B), "customMetricConfig"),
      datasetMetricConfigs: v._json,
      evaluatorModelConfig: r(Q => v._json(KB.awsExpectUnion(Q)), "evaluatorModelConfig")
    });
  }, "de_AutomatedEvaluationConfig");
  var Du9 = r((A, B) => {
    return v.take(A, {
      customMetrics: r(Q => Cu9(Q, B), "customMetrics"),
      evaluatorModelConfig: v._json
    });
  }, "de_AutomatedEvaluationCustomMetricConfig");
  var Cu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Uu9(KB.awsExpectUnion(Z), B);
    });
  }, "de_AutomatedEvaluationCustomMetrics");
  var Uu9 = r((A, B) => {
    if (A.customMetricDefinition != null) {
      return {
        customMetricDefinition: $u9(A.customMetricDefinition, B)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_AutomatedEvaluationCustomMetricSource");
  var Eu9 = r((A, B) => {
    return v.take(A, {
      contentType: v.expectString,
      data: B.base64Decoder,
      identifier: v.expectString
    });
  }, "de_ByteContentDoc");
  var $u9 = r((A, B) => {
    return v.take(A, {
      instructions: v.expectString,
      name: v.expectString,
      ratingScale: r(Q => Wm9(Q, B), "ratingScale")
    });
  }, "de_CustomMetricDefinition");
  var wu9 = r((A, B) => {
    return v.take(A, {
      baseModelArn: v.expectString,
      baseModelName: v.expectString,
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      customizationType: v.expectString,
      modelArn: v.expectString,
      modelName: v.expectString,
      modelStatus: v.expectString,
      ownerAccountId: v.expectString
    });
  }, "de_CustomModelSummary");
  var qu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return wu9(Z, B);
    });
  }, "de_CustomModelSummaryList");
  var Nu9 = r((A, B) => {
    return v.take(A, {
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      lastModifiedTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
      status: v.expectString
    });
  }, "de_DataProcessingDetails");
  var Lu9 = r((A, B) => {
    if (A.automated != null) {
      return {
        automated: zu9(A.automated, B)
      };
    }
    if (A.human != null) {
      return {
        human: v._json(A.human)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_EvaluationConfig");
  var Mu9 = r((A, B) => {
    if (A.models != null) {
      return {
        models: v._json(A.models)
      };
    }
    if (A.ragConfigs != null) {
      return {
        ragConfigs: Im9(A.ragConfigs, B)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_EvaluationInferenceConfig");
  var Ou9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Ru9(Z, B);
    });
  }, "de_EvaluationSummaries");
  var Ru9 = r((A, B) => {
    return v.take(A, {
      applicationType: v.expectString,
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      customMetricsEvaluatorModelIdentifiers: v._json,
      evaluationTaskTypes: v._json,
      evaluatorModelIdentifiers: v._json,
      inferenceConfigSummary: v._json,
      jobArn: v.expectString,
      jobName: v.expectString,
      jobType: v.expectString,
      modelIdentifiers: v._json,
      ragIdentifiers: v._json,
      status: v.expectString
    });
  }, "de_EvaluationSummary");
  var Tu9 = r((A, B) => {
    return v.take(A, {
      byteContent: r(Q => Eu9(Q, B), "byteContent"),
      s3Location: v._json,
      sourceType: v.expectString
    });
  }, "de_ExternalSource");
  var Pu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Tu9(Z, B);
    });
  }, "de_ExternalSources");
  var Su9 = r((A, B) => {
    return v.take(A, {
      additionalModelRequestFields: r(Q => JA0(Q, B), "additionalModelRequestFields"),
      guardrailConfiguration: v._json,
      kbInferenceConfig: r(Q => bkA(Q, B), "kbInferenceConfig"),
      promptTemplate: v._json
    });
  }, "de_ExternalSourcesGenerationConfiguration");
  var ju9 = r((A, B) => {
    return v.take(A, {
      generationConfiguration: r(Q => Su9(Q, B), "generationConfiguration"),
      modelArn: v.expectString,
      sources: r(Q => Pu9(Q, B), "sources")
    });
  }, "de_ExternalSourcesRetrieveAndGenerateConfiguration");
  var g$ = r((A, B) => {
    return v.take(A, {
      key: v.expectString,
      value: r(Q => yu9(Q, B), "value")
    });
  }, "de_FilterAttribute");
  var yu9 = r((A, B) => {
    return A;
  }, "de_FilterValue");
  var ku9 = r((A, B) => {
    return v.take(A, {
      additionalModelRequestFields: r(Q => JA0(Q, B), "additionalModelRequestFields"),
      guardrailConfiguration: v._json,
      kbInferenceConfig: r(Q => bkA(Q, B), "kbInferenceConfig"),
      promptTemplate: v._json
    });
  }, "de_GenerationConfiguration");
  var _u9 = r((A, B) => {
    return v.take(A, {
      action: v.expectString,
      enabled: v.expectBoolean,
      threshold: v.limitedParseDouble,
      type: v.expectString
    });
  }, "de_GuardrailContextualGroundingFilter");
  var xu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return _u9(Z, B);
    });
  }, "de_GuardrailContextualGroundingFilters");
  var vu9 = r((A, B) => {
    return v.take(A, {
      filters: r(Q => xu9(Q, B), "filters")
    });
  }, "de_GuardrailContextualGroundingPolicy");
  var bu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return fu9(Z, B);
    });
  }, "de_GuardrailSummaries");
  var fu9 = r((A, B) => {
    return v.take(A, {
      arn: v.expectString,
      createdAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
      crossRegionDetails: v._json,
      description: v.expectString,
      id: v.expectString,
      name: v.expectString,
      status: v.expectString,
      updatedAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "updatedAt"),
      version: v.expectString
    });
  }, "de_GuardrailSummary");
  var hu9 = r((A, B) => {
    return v.take(A, {
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      instructSupported: v.expectBoolean,
      modelArchitecture: v.expectString,
      modelArn: v.expectString,
      modelName: v.expectString
    });
  }, "de_ImportedModelSummary");
  var gu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return hu9(Z, B);
    });
  }, "de_ImportedModelSummaryList");
  var uu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return mu9(Z, B);
    });
  }, "de_InferenceProfileSummaries");
  var mu9 = r((A, B) => {
    return v.take(A, {
      createdAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
      description: v.expectString,
      inferenceProfileArn: v.expectString,
      inferenceProfileId: v.expectString,
      inferenceProfileName: v.expectString,
      models: v._json,
      status: v.expectString,
      type: v.expectString,
      updatedAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
    });
  }, "de_InferenceProfileSummary");
  var bkA = r((A, B) => {
    return v.take(A, {
      textInferenceConfig: r(Q => Km9(Q, B), "textInferenceConfig")
    });
  }, "de_KbInferenceConfig");
  var du9 = r((A, B) => {
    if (A.retrieveAndGenerateConfig != null) {
      return {
        retrieveAndGenerateConfig: Fm9(A.retrieveAndGenerateConfig, B)
      };
    }
    if (A.retrieveConfig != null) {
      return {
        retrieveConfig: Vm9(A.retrieveConfig, B)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_KnowledgeBaseConfig");
  var fkA = r((A, B) => {
    return v.take(A, {
      vectorSearchConfiguration: r(Q => lu9(Q, B), "vectorSearchConfiguration")
    });
  }, "de_KnowledgeBaseRetrievalConfiguration");
  var cu9 = r((A, B) => {
    return v.take(A, {
      generationConfiguration: r(Q => ku9(Q, B), "generationConfiguration"),
      knowledgeBaseId: v.expectString,
      modelArn: v.expectString,
      orchestrationConfiguration: v._json,
      retrievalConfiguration: r(Q => fkA(Q, B), "retrievalConfiguration")
    });
  }, "de_KnowledgeBaseRetrieveAndGenerateConfiguration");
  var lu9 = r((A, B) => {
    return v.take(A, {
      filter: r(Q => hkA(KB.awsExpectUnion(Q), B), "filter"),
      implicitFilterConfiguration: v._json,
      numberOfResults: v.expectInt32,
      overrideSearchType: v.expectString,
      rerankingConfiguration: r(Q => Em9(Q, B), "rerankingConfiguration")
    });
  }, "de_KnowledgeBaseVectorSearchConfiguration");
  var pU1 = r((A, B) => {
    return v.take(A, {
      createdAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
      endpointArn: v.expectString,
      endpointConfig: r(Q => v._json(KB.awsExpectUnion(Q)), "endpointConfig"),
      endpointStatus: v.expectString,
      endpointStatusMessage: v.expectString,
      modelSourceIdentifier: v.expectString,
      status: v.expectString,
      statusMessage: v.expectString,
      updatedAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
    });
  }, "de_MarketplaceModelEndpoint");
  var pu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return iu9(Z, B);
    });
  }, "de_MarketplaceModelEndpointSummaries");
  var iu9 = r((A, B) => {
    return v.take(A, {
      createdAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
      endpointArn: v.expectString,
      modelSourceIdentifier: v.expectString,
      status: v.expectString,
      statusMessage: v.expectString,
      updatedAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
    });
  }, "de_MarketplaceModelEndpointSummary");
  var nu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return au9(Z, B);
    });
  }, "de_ModelCopyJobSummaries");
  var au9 = r((A, B) => {
    return v.take(A, {
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      failureMessage: v.expectString,
      jobArn: v.expectString,
      sourceAccountId: v.expectString,
      sourceModelArn: v.expectString,
      sourceModelName: v.expectString,
      status: v.expectString,
      targetModelArn: v.expectString,
      targetModelKmsKeyArn: v.expectString,
      targetModelName: v.expectString,
      targetModelTags: v._json
    });
  }, "de_ModelCopyJobSummary");
  var su9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return ru9(Z, B);
    });
  }, "de_ModelCustomizationJobSummaries");
  var ru9 = r((A, B) => {
    return v.take(A, {
      baseModelArn: v.expectString,
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      customModelArn: v.expectString,
      customModelName: v.expectString,
      customizationType: v.expectString,
      endTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
      jobArn: v.expectString,
      jobName: v.expectString,
      lastModifiedTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
      status: v.expectString,
      statusDetails: r(Q => ukA(Q, B), "statusDetails")
    });
  }, "de_ModelCustomizationJobSummary");
  var ou9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return tu9(Z, B);
    });
  }, "de_ModelImportJobSummaries");
  var tu9 = r((A, B) => {
    return v.take(A, {
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      endTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
      importedModelArn: v.expectString,
      importedModelName: v.expectString,
      jobArn: v.expectString,
      jobName: v.expectString,
      lastModifiedTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
      status: v.expectString
    });
  }, "de_ModelImportJobSummary");
  var eu9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Am9(Z, B);
    });
  }, "de_ModelInvocationJobSummaries");
  var Am9 = r((A, B) => {
    return v.take(A, {
      clientRequestToken: v.expectString,
      endTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "endTime"),
      inputDataConfig: r(Q => v._json(KB.awsExpectUnion(Q)), "inputDataConfig"),
      jobArn: v.expectString,
      jobExpirationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "jobExpirationTime"),
      jobName: v.expectString,
      lastModifiedTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
      message: v.expectString,
      modelId: v.expectString,
      outputDataConfig: r(Q => v._json(KB.awsExpectUnion(Q)), "outputDataConfig"),
      roleArn: v.expectString,
      status: v.expectString,
      submitTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "submitTime"),
      timeoutDurationInHours: v.expectInt32,
      vpcConfig: v._json
    });
  }, "de_ModelInvocationJobSummary");
  var Bm9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Qm9(Z, B);
    });
  }, "de_PromptRouterSummaries");
  var Qm9 = r((A, B) => {
    return v.take(A, {
      createdAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "createdAt"),
      description: v.expectString,
      fallbackModel: v._json,
      models: v._json,
      promptRouterArn: v.expectString,
      promptRouterName: v.expectString,
      routingCriteria: r(Q => gkA(Q, B), "routingCriteria"),
      status: v.expectString,
      type: v.expectString,
      updatedAt: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "updatedAt")
    });
  }, "de_PromptRouterSummary");
  var Zm9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Gm9(Z, B);
    });
  }, "de_ProvisionedModelSummaries");
  var Gm9 = r((A, B) => {
    return v.take(A, {
      commitmentDuration: v.expectString,
      commitmentExpirationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "commitmentExpirationTime"),
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      desiredModelArn: v.expectString,
      desiredModelUnits: v.expectInt32,
      foundationModelArn: v.expectString,
      lastModifiedTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
      modelArn: v.expectString,
      modelUnits: v.expectInt32,
      provisionedModelArn: v.expectString,
      provisionedModelName: v.expectString,
      status: v.expectString
    });
  }, "de_ProvisionedModelSummary");
  var Ym9 = r((A, B) => {
    if (A.knowledgeBaseConfig != null) {
      return {
        knowledgeBaseConfig: du9(KB.awsExpectUnion(A.knowledgeBaseConfig), B)
      };
    }
    if (A.precomputedRagSourceConfig != null) {
      return {
        precomputedRagSourceConfig: v._json(KB.awsExpectUnion(A.precomputedRagSourceConfig))
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_RAGConfig");
  var Im9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Ym9(KB.awsExpectUnion(Z), B);
    });
  }, "de_RagConfigs");
  var Wm9 = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Jm9(Z, B);
    });
  }, "de_RatingScale");
  var Jm9 = r((A, B) => {
    return v.take(A, {
      definition: v.expectString,
      value: r(Q => Xm9(KB.awsExpectUnion(Q), B), "value")
    });
  }, "de_RatingScaleItem");
  var Xm9 = r((A, B) => {
    if (v.limitedParseFloat32(A.floatValue) !== undefined) {
      return {
        floatValue: v.limitedParseFloat32(A.floatValue)
      };
    }
    if (v.expectString(A.stringValue) !== undefined) {
      return {
        stringValue: v.expectString(A.stringValue)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_RatingScaleItemValue");
  var hkA = r((A, B) => {
    if (A.andAll != null) {
      return {
        andAll: ujA(A.andAll, B)
      };
    }
    if (A.equals != null) {
      return {
        equals: g$(A.equals, B)
      };
    }
    if (A.greaterThan != null) {
      return {
        greaterThan: g$(A.greaterThan, B)
      };
    }
    if (A.greaterThanOrEquals != null) {
      return {
        greaterThanOrEquals: g$(A.greaterThanOrEquals, B)
      };
    }
    if (A.in != null) {
      return {
        in: g$(A.in, B)
      };
    }
    if (A.lessThan != null) {
      return {
        lessThan: g$(A.lessThan, B)
      };
    }
    if (A.lessThanOrEquals != null) {
      return {
        lessThanOrEquals: g$(A.lessThanOrEquals, B)
      };
    }
    if (A.listContains != null) {
      return {
        listContains: g$(A.listContains, B)
      };
    }
    if (A.notEquals != null) {
      return {
        notEquals: g$(A.notEquals, B)
      };
    }
    if (A.notIn != null) {
      return {
        notIn: g$(A.notIn, B)
      };
    }
    if (A.orAll != null) {
      return {
        orAll: ujA(A.orAll, B)
      };
    }
    if (A.startsWith != null) {
      return {
        startsWith: g$(A.startsWith, B)
      };
    }
    if (A.stringContains != null) {
      return {
        stringContains: g$(A.stringContains, B)
      };
    }
    return {
      $unknown: Object.entries(A)[0]
    };
  }, "de_RetrievalFilter");
  var ujA = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return hkA(KB.awsExpectUnion(Z), B);
    });
  }, "de_RetrievalFilterList");
  var Fm9 = r((A, B) => {
    return v.take(A, {
      externalSourcesConfiguration: r(Q => ju9(Q, B), "externalSourcesConfiguration"),
      knowledgeBaseConfiguration: r(Q => cu9(Q, B), "knowledgeBaseConfiguration"),
      type: v.expectString
    });
  }, "de_RetrieveAndGenerateConfiguration");
  var Vm9 = r((A, B) => {
    return v.take(A, {
      knowledgeBaseId: v.expectString,
      knowledgeBaseRetrievalConfiguration: r(Q => fkA(Q, B), "knowledgeBaseRetrievalConfiguration")
    });
  }, "de_RetrieveConfig");
  var gkA = r((A, B) => {
    return v.take(A, {
      responseQualityDifference: v.limitedParseDouble
    });
  }, "de_RoutingCriteria");
  var ukA = r((A, B) => {
    return v.take(A, {
      dataProcessingDetails: r(Q => Nu9(Q, B), "dataProcessingDetails"),
      trainingDetails: r(Q => Hm9(Q, B), "trainingDetails"),
      validationDetails: r(Q => zm9(Q, B), "validationDetails")
    });
  }, "de_StatusDetails");
  var Km9 = r((A, B) => {
    return v.take(A, {
      maxTokens: v.expectInt32,
      stopSequences: v._json,
      temperature: v.limitedParseFloat32,
      topP: v.limitedParseFloat32
    });
  }, "de_TextInferenceConfig");
  var Hm9 = r((A, B) => {
    return v.take(A, {
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      lastModifiedTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
      status: v.expectString
    });
  }, "de_TrainingDetails");
  var mkA = r((A, B) => {
    return v.take(A, {
      trainingLoss: v.limitedParseFloat32
    });
  }, "de_TrainingMetrics");
  var zm9 = r((A, B) => {
    return v.take(A, {
      creationTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "creationTime"),
      lastModifiedTime: r(Q => v.expectNonNull(v.parseRfc3339DateTimeWithOffset(Q)), "lastModifiedTime"),
      status: v.expectString
    });
  }, "de_ValidationDetails");
  var dkA = r((A, B) => {
    return (A || []).filter(Z => Z != null).map(Z => {
      return Dm9(Z, B);
    });
  }, "de_ValidationMetrics");
  var Dm9 = r((A, B) => {
    return v.take(A, {
      validationLoss: v.limitedParseFloat32
    });
  }, "de_ValidatorMetric");
  var Cm9 = r((A, B) => {
    return v.take(A, {
      metadataConfiguration: v._json,
      modelConfiguration: r(Q => Um9(Q, B), "modelConfiguration"),
      numberOfRerankedResults: v.expectInt32
    });
  }, "de_VectorSearchBedrockRerankingConfiguration");
  var Um9 = r((A, B) => {
    return v.take(A, {
      additionalModelRequestFields: r(Q => JA0(Q, B), "additionalModelRequestFields"),
      modelArn: v.expectString
    });
  }, "de_VectorSearchBedrockRerankingModelConfiguration");
  var Em9 = r((A, B) => {
    return v.take(A, {
      bedrockRerankingConfiguration: r(Q => Cm9(Q, B), "bedrockRerankingConfiguration"),
      type: v.expectString
    });
  }, "de_VectorSearchRerankingConfiguration");
  var l2 = r(A => ({
    httpStatusCode: A.statusCode,
    requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
    extendedRequestId: A.headers["x-amz-id-2"],
    cfId: A.headers["x-amz-cf-id"]
  }), "deserializeMetadata");
  var mjA = "applicationTypeEquals";
  var djA = "byCustomizationType";
  var cjA = "byInferenceType";
  var ljA = "baseModelArnEquals";
  var pjA = "byOutputModality";
  var ijA = "byProvider";
  var _K = "creationTimeAfter";
  var xK = "creationTimeBefore";
  var njA = "foundationModelArnEquals";
  var ajA = "guardrailIdentifier";
  var dU1 = "guardrailVersion";
  var sjA = "isOwned";
  var rjA = "modelArnEquals";
  var JZ = "maxResults";
  var ojA = "modelStatus";
  var $m9 = "modelSourceEquals";
  var wm9 = "modelSourceIdentifier";
  var vK = "nameContains";
  var XZ = "nextToken";
  var qm9 = "outputModelNameContains";
  var tjA = "offerType";
  var ejA = "sourceAccountEquals";
  var lX = "sortBy";
  var RC = "statusEquals";
  var AyA = "sourceModelArnEquals";
  var pX = "sortOrder";
  var ByA = "submitTimeAfter";
  var QyA = "submitTimeBefore";
  var o00 = "type";
  var Nm9 = "typeEquals";
  var Lm9 = "targetModelNameContains";
  var ckA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "BatchDeleteEvaluationJob", {}).n("BedrockClient", "BatchDeleteEvaluationJobCommand").f(CyA, $yA).ser(Bf9).de(Hh9).build() {
    static {
      r(this, "BatchDeleteEvaluationJobCommand");
    }
  };
  var lkA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateCustomModel", {}).n("BedrockClient", "CreateCustomModelCommand").f(undefined, undefined).ser(Qf9).de(zh9).build() {
    static {
      r(this, "CreateCustomModelCommand");
    }
  };
  var pkA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateEvaluationJob", {}).n("BedrockClient", "CreateEvaluationJobCommand").f(jkA, undefined).ser(Zf9).de(Dh9).build() {
    static {
      r(this, "CreateEvaluationJobCommand");
    }
  };
  var ikA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateFoundationModelAgreement", {}).n("BedrockClient", "CreateFoundationModelAgreementCommand").f(undefined, undefined).ser(Gf9).de(Ch9).build() {
    static {
      r(this, "CreateFoundationModelAgreementCommand");
    }
  };
  var nkA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateGuardrail", {}).n("BedrockClient", "CreateGuardrailCommand").f(ayA, undefined).ser(Yf9).de(Uh9).build() {
    static {
      r(this, "CreateGuardrailCommand");
    }
  };
  var akA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateGuardrailVersion", {}).n("BedrockClient", "CreateGuardrailVersionCommand").f(syA, undefined).ser(If9).de(Eh9).build() {
    static {
      r(this, "CreateGuardrailVersionCommand");
    }
  };
  var skA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateInferenceProfile", {}).n("BedrockClient", "CreateInferenceProfileCommand").f(VkA, undefined).ser(Wf9).de($h9).build() {
    static {
      r(this, "CreateInferenceProfileCommand");
    }
  };
  var rkA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateMarketplaceModelEndpoint", {}).n("BedrockClient", "CreateMarketplaceModelEndpointCommand").f(undefined, undefined).ser(Jf9).de(wh9).build() {
    static {
      r(this, "CreateMarketplaceModelEndpointCommand");
    }
  };
  var okA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateModelCopyJob", {}).n("BedrockClient", "CreateModelCopyJobCommand").f(undefined, undefined).ser(Xf9).de(qh9).build() {
    static {
      r(this, "CreateModelCopyJobCommand");
    }
  };
  var tkA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateModelCustomizationJob", {}).n("BedrockClient", "CreateModelCustomizationJobCommand").f(NkA, undefined).ser(Ff9).de(Nh9).build() {
    static {
      r(this, "CreateModelCustomizationJobCommand");
    }
  };
  var ekA = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateModelImportJob", {}).n("BedrockClient", "CreateModelImportJobCommand").f(undefined, undefined).ser(Vf9).de(Lh9).build() {
    static {
      r(this, "CreateModelImportJobCommand");
    }
  };
  var A_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateModelInvocationJob", {}).n("BedrockClient", "CreateModelInvocationJobCommand").f(undefined, undefined).ser(Kf9).de(Mh9).build() {
    static {
      r(this, "CreateModelInvocationJobCommand");
    }
  };
  var B_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreatePromptRouter", {}).n("BedrockClient", "CreatePromptRouterCommand").f(EkA, undefined).ser(Hf9).de(Oh9).build() {
    static {
      r(this, "CreatePromptRouterCommand");
    }
  };
  var Q_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "CreateProvisionedModelThroughput", {}).n("BedrockClient", "CreateProvisionedModelThroughputCommand").f(undefined, undefined).ser(zf9).de(Rh9).build() {
    static {
      r(this, "CreateProvisionedModelThroughputCommand");
    }
  };
  var Z_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeleteCustomModel", {}).n("BedrockClient", "DeleteCustomModelCommand").f(undefined, undefined).ser(Df9).de(Th9).build() {
    static {
      r(this, "DeleteCustomModelCommand");
    }
  };
  var G_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeleteFoundationModelAgreement", {}).n("BedrockClient", "DeleteFoundationModelAgreementCommand").f(undefined, undefined).ser(Cf9).de(Ph9).build() {
    static {
      r(this, "DeleteFoundationModelAgreementCommand");
    }
  };
  var Y_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeleteGuardrail", {}).n("BedrockClient", "DeleteGuardrailCommand").f(undefined, undefined).ser(Uf9).de(Sh9).build() {
    static {
      r(this, "DeleteGuardrailCommand");
    }
  };
  var I_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeleteImportedModel", {}).n("BedrockClient", "DeleteImportedModelCommand").f(undefined, undefined).ser(Ef9).de(jh9).build() {
    static {
      r(this, "DeleteImportedModelCommand");
    }
  };
  var W_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeleteInferenceProfile", {}).n("BedrockClient", "DeleteInferenceProfileCommand").f(undefined, undefined).ser($f9).de(yh9).build() {
    static {
      r(this, "DeleteInferenceProfileCommand");
    }
  };
  var J_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeleteMarketplaceModelEndpoint", {}).n("BedrockClient", "DeleteMarketplaceModelEndpointCommand").f(undefined, undefined).ser(wf9).de(kh9).build() {
    static {
      r(this, "DeleteMarketplaceModelEndpointCommand");
    }
  };
  var X_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeleteModelInvocationLoggingConfiguration", {}).n("BedrockClient", "DeleteModelInvocationLoggingConfigurationCommand").f(undefined, undefined).ser(qf9).de(_h9).build() {
    static {
      r(this, "DeleteModelInvocationLoggingConfigurationCommand");
    }
  };
  var F_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeletePromptRouter", {}).n("BedrockClient", "DeletePromptRouterCommand").f(undefined, undefined).ser(Nf9).de(xh9).build() {
    static {
      r(this, "DeletePromptRouterCommand");
    }
  };
  var V_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeleteProvisionedModelThroughput", {}).n("BedrockClient", "DeleteProvisionedModelThroughputCommand").f(undefined, undefined).ser(Lf9).de(vh9).build() {
    static {
      r(this, "DeleteProvisionedModelThroughputCommand");
    }
  };
  var K_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "DeregisterMarketplaceModelEndpoint", {}).n("BedrockClient", "DeregisterMarketplaceModelEndpointCommand").f(undefined, undefined).ser(Mf9).de(bh9).build() {
    static {
      r(this, "DeregisterMarketplaceModelEndpointCommand");
    }
  };
  var H_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetCustomModel", {}).n("BedrockClient", "GetCustomModelCommand").f(undefined, DyA).ser(Of9).de(fh9).build() {
    static {
      r(this, "GetCustomModelCommand");
    }
  };
  var z_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetEvaluationJob", {}).n("BedrockClient", "GetEvaluationJobCommand").f(gyA, ykA).ser(Rf9).de(hh9).build() {
    static {
      r(this, "GetEvaluationJobCommand");
    }
  };
  var D_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetFoundationModelAvailability", {}).n("BedrockClient", "GetFoundationModelAvailabilityCommand").f(undefined, undefined).ser(Pf9).de(uh9).build() {
    static {
      r(this, "GetFoundationModelAvailabilityCommand");
    }
  };
  var C_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetFoundationModel", {}).n("BedrockClient", "GetFoundationModelCommand").f(undefined, undefined).ser(Tf9).de(gh9).build() {
    static {
      r(this, "GetFoundationModelCommand");
    }
  };
  var U_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetGuardrail", {}).n("BedrockClient", "GetGuardrailCommand").f(undefined, WkA).ser(Sf9).de(mh9).build() {
    static {
      r(this, "GetGuardrailCommand");
    }
  };
  var E_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetImportedModel", {}).n("BedrockClient", "GetImportedModelCommand").f(undefined, undefined).ser(jf9).de(dh9).build() {
    static {
      r(this, "GetImportedModelCommand");
    }
  };
  var $_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetInferenceProfile", {}).n("BedrockClient", "GetInferenceProfileCommand").f(undefined, KkA).ser(yf9).de(ch9).build() {
    static {
      r(this, "GetInferenceProfileCommand");
    }
  };
  var w_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetMarketplaceModelEndpoint", {}).n("BedrockClient", "GetMarketplaceModelEndpointCommand").f(undefined, undefined).ser(kf9).de(lh9).build() {
    static {
      r(this, "GetMarketplaceModelEndpointCommand");
    }
  };
  var q_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetModelCopyJob", {}).n("BedrockClient", "GetModelCopyJobCommand").f(undefined, undefined).ser(_f9).de(ph9).build() {
    static {
      r(this, "GetModelCopyJobCommand");
    }
  };
  var N_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetModelCustomizationJob", {}).n("BedrockClient", "GetModelCustomizationJobCommand").f(undefined, LkA).ser(xf9).de(ih9).build() {
    static {
      r(this, "GetModelCustomizationJobCommand");
    }
  };
  var L_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetModelImportJob", {}).n("BedrockClient", "GetModelImportJobCommand").f(undefined, undefined).ser(vf9).de(nh9).build() {
    static {
      r(this, "GetModelImportJobCommand");
    }
  };
  var M_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetModelInvocationJob", {}).n("BedrockClient", "GetModelInvocationJobCommand").f(undefined, DkA).ser(bf9).de(ah9).build() {
    static {
      r(this, "GetModelInvocationJobCommand");
    }
  };
  var O_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetModelInvocationLoggingConfiguration", {}).n("BedrockClient", "GetModelInvocationLoggingConfigurationCommand").f(undefined, undefined).ser(ff9).de(sh9).build() {
    static {
      r(this, "GetModelInvocationLoggingConfigurationCommand");
    }
  };
  var R_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetPromptRouter", {}).n("BedrockClient", "GetPromptRouterCommand").f(undefined, $kA).ser(hf9).de(rh9).build() {
    static {
      r(this, "GetPromptRouterCommand");
    }
  };
  var T_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetProvisionedModelThroughput", {}).n("BedrockClient", "GetProvisionedModelThroughputCommand").f(undefined, undefined).ser(gf9).de(oh9).build() {
    static {
      r(this, "GetProvisionedModelThroughputCommand");
    }
  };
  var P_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "GetUseCaseForModelAccess", {}).n("BedrockClient", "GetUseCaseForModelAccessCommand").f(undefined, undefined).ser(uf9).de(th9).build() {
    static {
      r(this, "GetUseCaseForModelAccessCommand");
    }
  };
  var XA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListCustomModels", {}).n("BedrockClient", "ListCustomModelsCommand").f(undefined, undefined).ser(mf9).de(eh9).build() {
    static {
      r(this, "ListCustomModelsCommand");
    }
  };
  var FA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListEvaluationJobs", {}).n("BedrockClient", "ListEvaluationJobsCommand").f(undefined, undefined).ser(df9).de(Ag9).build() {
    static {
      r(this, "ListEvaluationJobsCommand");
    }
  };
  var S_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListFoundationModelAgreementOffers", {}).n("BedrockClient", "ListFoundationModelAgreementOffersCommand").f(undefined, undefined).ser(cf9).de(Bg9).build() {
    static {
      r(this, "ListFoundationModelAgreementOffersCommand");
    }
  };
  var j_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListFoundationModels", {}).n("BedrockClient", "ListFoundationModelsCommand").f(undefined, undefined).ser(lf9).de(Qg9).build() {
    static {
      r(this, "ListFoundationModelsCommand");
    }
  };
  var VA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListGuardrails", {}).n("BedrockClient", "ListGuardrailsCommand").f(undefined, XkA).ser(pf9).de(Zg9).build() {
    static {
      r(this, "ListGuardrailsCommand");
    }
  };
  var KA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListImportedModels", {}).n("BedrockClient", "ListImportedModelsCommand").f(undefined, undefined).ser(if9).de(Gg9).build() {
    static {
      r(this, "ListImportedModelsCommand");
    }
  };
  var HA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListInferenceProfiles", {}).n("BedrockClient", "ListInferenceProfilesCommand").f(undefined, zkA).ser(nf9).de(Yg9).build() {
    static {
      r(this, "ListInferenceProfilesCommand");
    }
  };
  var zA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListMarketplaceModelEndpoints", {}).n("BedrockClient", "ListMarketplaceModelEndpointsCommand").f(undefined, undefined).ser(af9).de(Ig9).build() {
    static {
      r(this, "ListMarketplaceModelEndpointsCommand");
    }
  };
  var DA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListModelCopyJobs", {}).n("BedrockClient", "ListModelCopyJobsCommand").f(undefined, undefined).ser(sf9).de(Wg9).build() {
    static {
      r(this, "ListModelCopyJobsCommand");
    }
  };
  var CA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListModelCustomizationJobs", {}).n("BedrockClient", "ListModelCustomizationJobsCommand").f(undefined, undefined).ser(rf9).de(Jg9).build() {
    static {
      r(this, "ListModelCustomizationJobsCommand");
    }
  };
  var UA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListModelImportJobs", {}).n("BedrockClient", "ListModelImportJobsCommand").f(undefined, undefined).ser(of9).de(Xg9).build() {
    static {
      r(this, "ListModelImportJobsCommand");
    }
  };
  var EA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListModelInvocationJobs", {}).n("BedrockClient", "ListModelInvocationJobsCommand").f(undefined, UkA).ser(tf9).de(Fg9).build() {
    static {
      r(this, "ListModelInvocationJobsCommand");
    }
  };
  var $A0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListPromptRouters", {}).n("BedrockClient", "ListPromptRoutersCommand").f(undefined, qkA).ser(ef9).de(Vg9).build() {
    static {
      r(this, "ListPromptRoutersCommand");
    }
  };
  var wA0 = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListProvisionedModelThroughputs", {}).n("BedrockClient", "ListProvisionedModelThroughputsCommand").f(undefined, undefined).ser(Ah9).de(Kg9).build() {
    static {
      r(this, "ListProvisionedModelThroughputsCommand");
    }
  };
  var y_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "ListTagsForResource", {}).n("BedrockClient", "ListTagsForResourceCommand").f(undefined, undefined).ser(Bh9).de(Hg9).build() {
    static {
      r(this, "ListTagsForResourceCommand");
    }
  };
  var k_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "PutModelInvocationLoggingConfiguration", {}).n("BedrockClient", "PutModelInvocationLoggingConfigurationCommand").f(undefined, undefined).ser(Qh9).de(zg9).build() {
    static {
      r(this, "PutModelInvocationLoggingConfigurationCommand");
    }
  };
  var __A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "PutUseCaseForModelAccess", {}).n("BedrockClient", "PutUseCaseForModelAccessCommand").f(undefined, undefined).ser(Zh9).de(Dg9).build() {
    static {
      r(this, "PutUseCaseForModelAccessCommand");
    }
  };
  var x_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "RegisterMarketplaceModelEndpoint", {}).n("BedrockClient", "RegisterMarketplaceModelEndpointCommand").f(undefined, undefined).ser(Gh9).de(Cg9).build() {
    static {
      r(this, "RegisterMarketplaceModelEndpointCommand");
    }
  };
  var v_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "StopEvaluationJob", {}).n("BedrockClient", "StopEvaluationJobCommand").f(uyA, undefined).ser(Yh9).de(Ug9).build() {
    static {
      r(this, "StopEvaluationJobCommand");
    }
  };
  var b_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "StopModelCustomizationJob", {}).n("BedrockClient", "StopModelCustomizationJobCommand").f(undefined, undefined).ser(Ih9).de(Eg9).build() {
    static {
      r(this, "StopModelCustomizationJobCommand");
    }
  };
  var f_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "StopModelInvocationJob", {}).n("BedrockClient", "StopModelInvocationJobCommand").f(undefined, undefined).ser(Wh9).de($g9).build() {
    static {
      r(this, "StopModelInvocationJobCommand");
    }
  };
  var h_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "TagResource", {}).n("BedrockClient", "TagResourceCommand").f(undefined, undefined).ser(Jh9).de(wg9).build() {
    static {
      r(this, "TagResourceCommand");
    }
  };
  var g_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "UntagResource", {}).n("BedrockClient", "UntagResourceCommand").f(undefined, undefined).ser(Xh9).de(qg9).build() {
    static {
      r(this, "UntagResourceCommand");
    }
  };
  var u_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "UpdateGuardrail", {}).n("BedrockClient", "UpdateGuardrailCommand").f(FkA, undefined).ser(Fh9).de(Ng9).build() {
    static {
      r(this, "UpdateGuardrailCommand");
    }
  };
  var m_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "UpdateMarketplaceModelEndpoint", {}).n("BedrockClient", "UpdateMarketplaceModelEndpointCommand").f(undefined, undefined).ser(Vh9).de(Lg9).build() {
    static {
      r(this, "UpdateMarketplaceModelEndpointCommand");
    }
  };
  var d_A = class extends v.Command.classBuilder().ep(PB).m(function (A, B, Q, Z) {
    return [SB.getSerdePlugin(Q, this.serialize, this.deserialize), NB.getEndpointPlugin(Q, A.getEndpointParameterInstructions())];
  }).s("AmazonBedrockControlPlaneService", "UpdateProvisionedModelThroughput", {}).n("BedrockClient", "UpdateProvisionedModelThroughputCommand").f(undefined, undefined).ser(Kh9).de(Mg9).build() {
    static {
      r(this, "UpdateProvisionedModelThroughputCommand");
    }
  };
  var Mm9 = {
    BatchDeleteEvaluationJobCommand: ckA,
    CreateCustomModelCommand: lkA,
    CreateEvaluationJobCommand: pkA,
    CreateFoundationModelAgreementCommand: ikA,
    CreateGuardrailCommand: nkA,
    CreateGuardrailVersionCommand: akA,
    CreateInferenceProfileCommand: skA,
    CreateMarketplaceModelEndpointCommand: rkA,
    CreateModelCopyJobCommand: okA,
    CreateModelCustomizationJobCommand: tkA,
    CreateModelImportJobCommand: ekA,
    CreateModelInvocationJobCommand: A_A,
    CreatePromptRouterCommand: B_A,
    CreateProvisionedModelThroughputCommand: Q_A,
    DeleteCustomModelCommand: Z_A,
    DeleteFoundationModelAgreementCommand: G_A,
    DeleteGuardrailCommand: Y_A,
    DeleteImportedModelCommand: I_A,
    DeleteInferenceProfileCommand: W_A,
    DeleteMarketplaceModelEndpointCommand: J_A,
    DeleteModelInvocationLoggingConfigurationCommand: X_A,
    DeletePromptRouterCommand: F_A,
    DeleteProvisionedModelThroughputCommand: V_A,
    DeregisterMarketplaceModelEndpointCommand: K_A,
    GetCustomModelCommand: H_A,
    GetEvaluationJobCommand: z_A,
    GetFoundationModelCommand: C_A,
    GetFoundationModelAvailabilityCommand: D_A,
    GetGuardrailCommand: U_A,
    GetImportedModelCommand: E_A,
    GetInferenceProfileCommand: $_A,
    GetMarketplaceModelEndpointCommand: w_A,
    GetModelCopyJobCommand: q_A,
    GetModelCustomizationJobCommand: N_A,
    GetModelImportJobCommand: L_A,
    GetModelInvocationJobCommand: M_A,
    GetModelInvocationLoggingConfigurationCommand: O_A,
    GetPromptRouterCommand: R_A,
    GetProvisionedModelThroughputCommand: T_A,
    GetUseCaseForModelAccessCommand: P_A,
    ListCustomModelsCommand: XA0,
    ListEvaluationJobsCommand: FA0,
    ListFoundationModelAgreementOffersCommand: S_A,
    ListFoundationModelsCommand: j_A,
    ListGuardrailsCommand: VA0,
    ListImportedModelsCommand: KA0,
    ListInferenceProfilesCommand: HA0,
    ListMarketplaceModelEndpointsCommand: zA0,
    ListModelCopyJobsCommand: DA0,
    ListModelCustomizationJobsCommand: CA0,
    ListModelImportJobsCommand: UA0,
    ListModelInvocationJobsCommand: EA0,
    ListPromptRoutersCommand: $A0,
    ListProvisionedModelThroughputsCommand: wA0,
    ListTagsForResourceCommand: y_A,
    PutModelInvocationLoggingConfigurationCommand: k_A,
    PutUseCaseForModelAccessCommand: __A,
    RegisterMarketplaceModelEndpointCommand: x_A,
    StopEvaluationJobCommand: v_A,
    StopModelCustomizationJobCommand: b_A,
    StopModelInvocationJobCommand: f_A,
    TagResourceCommand: h_A,
    UntagResourceCommand: g_A,
    UpdateGuardrailCommand: u_A,
    UpdateMarketplaceModelEndpointCommand: m_A,
    UpdateProvisionedModelThroughputCommand: d_A
  };
  var c_A = class extends bK {
    static {
      r(this, "Bedrock");
    }
  };
  v.createAggregatedClient(Mm9, c_A);
  var Om9 = q2.createPaginator(bK, XA0, "nextToken", "nextToken", "maxResults");
  var Rm9 = q2.createPaginator(bK, FA0, "nextToken", "nextToken", "maxResults");
  var Tm9 = q2.createPaginator(bK, VA0, "nextToken", "nextToken", "maxResults");
  var Pm9 = q2.createPaginator(bK, KA0, "nextToken", "nextToken", "maxResults");
  var Sm9 = q2.createPaginator(bK, HA0, "nextToken", "nextToken", "maxResults");
  var jm9 = q2.createPaginator(bK, zA0, "nextToken", "nextToken", "maxResults");
  var ym9 = q2.createPaginator(bK, DA0, "nextToken", "nextToken", "maxResults");
  var km9 = q2.createPaginator(bK, CA0, "nextToken", "nextToken", "maxResults");
  var _m9 = q2.createPaginator(bK, UA0, "nextToken", "nextToken", "maxResults");
  var xm9 = q2.createPaginator(bK, EA0, "nextToken", "nextToken", "maxResults");
  var vm9 = q2.createPaginator(bK, $A0, "nextToken", "nextToken", "maxResults");
  var bm9 = q2.createPaginator(bK, wA0, "nextToken", "nextToken", "maxResults");
}