jJ2 => {
  Object.defineProperty(jJ2, "__esModule", {
    value: true
  });
  jJ2.ruleSet = undefined;
  var RJ2 = "required";
  var WU = "fn";
  var JU = "argv";
  var Or = "ref";
  var CJ2 = true;
  var UJ2 = "isSet";
  var v51 = "booleanEquals";
  var Lr = "error";
  var Mr = "endpoint";
  var hT = "tree";
  var e70 = "PartitionResult";
  var A30 = "getAttr";
  var EJ2 = {
    [RJ2]: false,
    type: "String"
  };
  var $J2 = {
    [RJ2]: true,
    default: false,
    type: "Boolean"
  };
  var wJ2 = {
    [Or]: "Endpoint"
  };
  var TJ2 = {
    [WU]: v51,
    [JU]: [{
      [Or]: "UseFIPS"
    }, true]
  };
  var PJ2 = {
    [WU]: v51,
    [JU]: [{
      [Or]: "UseDualStack"
    }, true]
  };
  var IU = {};
  var qJ2 = {
    [WU]: A30,
    [JU]: [{
      [Or]: e70
    }, "supportsFIPS"]
  };
  var SJ2 = {
    [Or]: e70
  };
  var NJ2 = {
    [WU]: v51,
    [JU]: [true, {
      [WU]: A30,
      [JU]: [SJ2, "supportsDualStack"]
    }]
  };
  var LJ2 = [TJ2];
  var MJ2 = [PJ2];
  var OJ2 = [{
    [Or]: "Region"
  }];
  var OS4 = {
    version: "1.0",
    parameters: {
      Region: EJ2,
      UseDualStack: $J2,
      UseFIPS: $J2,
      Endpoint: EJ2
    },
    rules: [{
      conditions: [{
        [WU]: UJ2,
        [JU]: [wJ2]
      }],
      rules: [{
        conditions: LJ2,
        error: "Invalid Configuration: FIPS and custom endpoint are not supported",
        type: Lr
      }, {
        conditions: MJ2,
        error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
        type: Lr
      }, {
        endpoint: {
          url: wJ2,
          properties: IU,
          headers: IU
        },
        type: Mr
      }],
      type: hT
    }, {
      conditions: [{
        [WU]: UJ2,
        [JU]: OJ2
      }],
      rules: [{
        conditions: [{
          [WU]: "aws.partition",
          [JU]: OJ2,
          assign: e70
        }],
        rules: [{
          conditions: [TJ2, PJ2],
          rules: [{
            conditions: [{
              [WU]: v51,
              [JU]: [CJ2, qJ2]
            }, NJ2],
            rules: [{
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: IU,
                headers: IU
              },
              type: Mr
            }],
            type: hT
          }, {
            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
            type: Lr
          }],
          type: hT
        }, {
          conditions: LJ2,
          rules: [{
            conditions: [{
              [WU]: v51,
              [JU]: [qJ2, CJ2]
            }],
            rules: [{
              conditions: [{
                [WU]: "stringEquals",
                [JU]: [{
                  [WU]: A30,
                  [JU]: [SJ2, "name"]
                }, "aws-us-gov"]
              }],
              endpoint: {
                url: "https://oidc.{Region}.amazonaws.com",
                properties: IU,
                headers: IU
              },
              type: Mr
            }, {
              endpoint: {
                url: "https://oidc-fips.{Region}.{PartitionResult#dnsSuffix}",
                properties: IU,
                headers: IU
              },
              type: Mr
            }],
            type: hT
          }, {
            error: "FIPS is enabled but this partition does not support FIPS",
            type: Lr
          }],
          type: hT
        }, {
          conditions: MJ2,
          rules: [{
            conditions: [NJ2],
            rules: [{
              endpoint: {
                url: "https://oidc.{Region}.{PartitionResult#dualStackDnsSuffix}",
                properties: IU,
                headers: IU
              },
              type: Mr
            }],
            type: hT
          }, {
            error: "DualStack is enabled but this partition does not support DualStack",
            type: Lr
          }],
          type: hT
        }, {
          endpoint: {
            url: "https://oidc.{Region}.{PartitionResult#dnsSuffix}",
            properties: IU,
            headers: IU
          },
          type: Mr
        }],
        type: hT
      }],
      type: hT
    }, {
      error: "Invalid Configuration: Missing Region",
      type: Lr
    }]
  };
  jJ2.ruleSet = OS4;
}