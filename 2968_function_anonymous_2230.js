tT5 => {
  var nT5 = X1("node:events").EventEmitter;
  var GP0 = X1("node:child_process");
  var hS = X1("node:path");
  var YP0 = X1("node:fs");
  var gG = X1("node:process");
  var {
    Argument: aT5,
    humanReadableArgName: sT5
  } = yg1();
  var {
    CommanderError: IP0
  } = NW1();
  var {
    Help: rT5
  } = QP0();
  var {
    Option: XlB,
    DualOptions: oT5
  } = ZP0();
  var {
    suggestSimilar: FlB
  } = JlB();
  class WP0 extends nT5 {
    constructor(A) {
      super();
      this.commands = [];
      this.options = [];
      this.parent = null;
      this._allowUnknownOption = false;
      this._allowExcessArguments = true;
      this.registeredArguments = [];
      this._args = this.registeredArguments;
      this.args = [];
      this.rawArgs = [];
      this.processedArgs = [];
      this._scriptPath = null;
      this._name = A || "";
      this._optionValues = {};
      this._optionValueSources = {};
      this._storeOptionsAsProperties = false;
      this._actionHandler = null;
      this._executableHandler = false;
      this._executableFile = null;
      this._executableDir = null;
      this._defaultCommandName = null;
      this._exitCallback = null;
      this._aliases = [];
      this._combineFlagAndOptionalValue = true;
      this._description = "";
      this._summary = "";
      this._argsDescription = undefined;
      this._enablePositionalOptions = false;
      this._passThroughOptions = false;
      this._lifeCycleHooks = {};
      this._showHelpAfterError = false;
      this._showSuggestionAfterError = true;
      this._outputConfiguration = {
        writeOut: B => gG.stdout.write(B),
        writeErr: B => gG.stderr.write(B),
        getOutHelpWidth: () => gG.stdout.isTTY ? gG.stdout.columns : undefined,
        getErrHelpWidth: () => gG.stderr.isTTY ? gG.stderr.columns : undefined,
        outputError: (B, Q) => Q(B)
      };
      this._hidden = false;
      this._helpOption = undefined;
      this._addImplicitHelpCommand = undefined;
      this._helpCommand = undefined;
      this._helpConfiguration = {};
    }
    copyInheritedSettings(A) {
      this._outputConfiguration = A._outputConfiguration;
      this._helpOption = A._helpOption;
      this._helpCommand = A._helpCommand;
      this._helpConfiguration = A._helpConfiguration;
      this._exitCallback = A._exitCallback;
      this._storeOptionsAsProperties = A._storeOptionsAsProperties;
      this._combineFlagAndOptionalValue = A._combineFlagAndOptionalValue;
      this._allowExcessArguments = A._allowExcessArguments;
      this._enablePositionalOptions = A._enablePositionalOptions;
      this._showHelpAfterError = A._showHelpAfterError;
      this._showSuggestionAfterError = A._showSuggestionAfterError;
      return this;
    }
    _getCommandAndAncestors() {
      let A = [];
      for (let B = this; B; B = B.parent) {
        A.push(B);
      }
      return A;
    }
    command(A, B, Q) {
      let Z = B;
      let G = Q;
      if (typeof Z === "object" && Z !== null) {
        G = Z;
        Z = null;
      }
      G = G || {};
      let [, Y, I] = A.match(/([^ ]+) *(.*)/);
      let W = this.createCommand(Y);
      if (Z) {
        W.description(Z);
        W._executableHandler = true;
      }
      if (G.isDefault) {
        this._defaultCommandName = W._name;
      }
      W._hidden = !!G.noHelp || !!G.hidden;
      W._executableFile = G.executableFile || null;
      if (I) {
        W.arguments(I);
      }
      this._registerCommand(W);
      W.parent = this;
      W.copyInheritedSettings(this);
      if (Z) {
        return this;
      }
      return W;
    }
    createCommand(A) {
      return new WP0(A);
    }
    createHelp() {
      return Object.assign(new rT5(), this.configureHelp());
    }
    configureHelp(A) {
      if (A === undefined) {
        return this._helpConfiguration;
      }
      this._helpConfiguration = A;
      return this;
    }
    configureOutput(A) {
      if (A === undefined) {
        return this._outputConfiguration;
      }
      Object.assign(this._outputConfiguration, A);
      return this;
    }
    showHelpAfterError(A = true) {
      if (typeof A !== "string") {
        A = !!A;
      }
      this._showHelpAfterError = A;
      return this;
    }
    showSuggestionAfterError(A = true) {
      this._showSuggestionAfterError = !!A;
      return this;
    }
    addCommand(A, B) {
      if (!A._name) {
        throw new Error(`Command passed to .addCommand() must have a name
- specify the name in Command constructor or using .name()`);
      }
      B = B || {};
      if (B.isDefault) {
        this._defaultCommandName = A._name;
      }
      if (B.noHelp || B.hidden) {
        A._hidden = true;
      }
      this._registerCommand(A);
      A.parent = this;
      A._checkForBrokenPassThrough();
      return this;
    }
    createArgument(A, B) {
      return new aT5(A, B);
    }
    argument(A, B, Q, Z) {
      let G = this.createArgument(A, B);
      if (typeof Q === "function") {
        G.default(Z).argParser(Q);
      } else {
        G.default(Q);
      }
      this.addArgument(G);
      return this;
    }
    arguments(A) {
      A.trim().split(/ +/).forEach(B => {
        this.argument(B);
      });
      return this;
    }
    addArgument(A) {
      let B = this.registeredArguments.slice(-1)[0];
      if (B && B.variadic) {
        throw new Error(`only the last argument can be variadic '${B.name()}'`);
      }
      if (A.required && A.defaultValue !== undefined && A.parseArg === undefined) {
        throw new Error(`a default value for a required argument is never used: '${A.name()}'`);
      }
      this.registeredArguments.push(A);
      return this;
    }
    helpCommand(A, B) {
      if (typeof A === "boolean") {
        this._addImplicitHelpCommand = A;
        return this;
      }
      A = A ?? "help [command]";
      let [, Q, Z] = A.match(/([^ ]+) *(.*)/);
      let G = B ?? "display help for command";
      let Y = this.createCommand(Q);
      Y.helpOption(false);
      if (Z) {
        Y.arguments(Z);
      }
      if (G) {
        Y.description(G);
      }
      this._addImplicitHelpCommand = true;
      this._helpCommand = Y;
      return this;
    }
    addHelpCommand(A, B) {
      if (typeof A !== "object") {
        this.helpCommand(A, B);
        return this;
      }
      this._addImplicitHelpCommand = true;
      this._helpCommand = A;
      return this;
    }
    _getHelpCommand() {
      if (this._addImplicitHelpCommand ?? (this.commands.length && !this._actionHandler && !this._findCommand("help"))) {
        if (this._helpCommand === undefined) {
          this.helpCommand(undefined, undefined);
        }
        return this._helpCommand;
      }
      return null;
    }
    hook(A, B) {
      let Q = ["preSubcommand", "preAction", "postAction"];
      if (!Q.includes(A)) {
        throw new Error(`Unexpected value for event passed to hook : '${A}'.
Expecting one of '${Q.join("', '")}'`);
      }
      if (this._lifeCycleHooks[A]) {
        this._lifeCycleHooks[A].push(B);
      } else {
        this._lifeCycleHooks[A] = [B];
      }
      return this;
    }
    exitOverride(A) {
      if (A) {
        this._exitCallback = A;
      } else {
        this._exitCallback = B => {
          if (B.code !== "commander.executeSubCommandAsync") {
            throw B;
          }
        };
      }
      return this;
    }
    _exit(A, B, Q) {
      if (this._exitCallback) {
        this._exitCallback(new IP0(A, B, Q));
      }
      gG.exit(A);
    }
    action(A) {
      let B = Q => {
        let Z = this.registeredArguments.length;
        let G = Q.slice(0, Z);
        if (this._storeOptionsAsProperties) {
          G[Z] = this;
        } else {
          G[Z] = this.opts();
        }
        G.push(this);
        return A.apply(this, G);
      };
      this._actionHandler = B;
      return this;
    }
    createOption(A, B) {
      return new XlB(A, B);
    }
    _callParseArg(A, B, Q, Z) {
      try {
        return A.parseArg(B, Q);
      } catch (G) {
        if (G.code === "commander.invalidArgument") {
          let Y = `${Z} ${G.message}`;
          this.error(Y, {
            exitCode: G.exitCode,
            code: G.code
          });
        }
        throw G;
      }
    }
    _registerOption(A) {
      let B = A.short && this._findOption(A.short) || A.long && this._findOption(A.long);
      if (B) {
        let Q = A.long && this._findOption(A.long) ? A.long : A.short;
        throw new Error(`Cannot add option '${A.flags}'${this._name && ` to command '${this._name}'`} due to conflicting flag '${Q}'
-  already used by option '${B.flags}'`);
      }
      this.options.push(A);
    }
    _registerCommand(A) {
      let B = Z => {
        return [Z.name()].concat(Z.aliases());
      };
      let Q = B(A).find(Z => this._findCommand(Z));
      if (Q) {
        let Z = B(this._findCommand(Q)).join("|");
        let G = B(A).join("|");
        throw new Error(`cannot add command '${G}' as already have command '${Z}'`);
      }
      this.commands.push(A);
    }
    addOption(A) {
      this._registerOption(A);
      let B = A.name();
      let Q = A.attributeName();
      if (A.negate) {
        let G = A.long.replace(/^--no-/, "--");
        if (!this._findOption(G)) {
          this.setOptionValueWithSource(Q, A.defaultValue === undefined ? true : A.defaultValue, "default");
        }
      } else if (A.defaultValue !== undefined) {
        this.setOptionValueWithSource(Q, A.defaultValue, "default");
      }
      let Z = (G, Y, I) => {
        if (G == null && A.presetArg !== undefined) {
          G = A.presetArg;
        }
        let W = this.getOptionValue(Q);
        if (G !== null && A.parseArg) {
          G = this._callParseArg(A, G, W, Y);
        } else if (G !== null && A.variadic) {
          G = A._concatValue(G, W);
        }
        if (G == null) {
          if (A.negate) {
            G = false;
          } else if (A.isBoolean() || A.optional) {
            G = true;
          } else {
            G = "";
          }
        }
        this.setOptionValueWithSource(Q, G, I);
      };
      this.on("option:" + B, G => {
        let Y = `error: option '${A.flags}' argument '${G}' is invalid.`;
        Z(G, Y, "cli");
      });
      if (A.envVar) {
        this.on("optionEnv:" + B, G => {
          let Y = `error: option '${A.flags}' value '${G}' from env '${A.envVar}' is invalid.`;
          Z(G, Y, "env");
        });
      }
      return this;
    }
    _optionEx(A, B, Q, Z, G) {
      if (typeof B === "object" && B instanceof XlB) {
        throw new Error("To add an Option object use addOption() instead of option() or requiredOption()");
      }
      let Y = this.createOption(B, Q);
      Y.makeOptionMandatory(!!A.mandatory);
      if (typeof Z === "function") {
        Y.default(G).argParser(Z);
      } else if (Z instanceof RegExp) {
        let I = Z;
        Z = (W, J) => {
          let X = I.exec(W);
          if (X) {
            return X[0];
          } else {
            return J;
          }
        };
        Y.default(G).argParser(Z);
      } else {
        Y.default(Z);
      }
      return this.addOption(Y);
    }
    option(A, B, Q, Z) {
      return this._optionEx({}, A, B, Q, Z);
    }
    requiredOption(A, B, Q, Z) {
      return this._optionEx({
        mandatory: true
      }, A, B, Q, Z);
    }
    combineFlagAndOptionalValue(A = true) {
      this._combineFlagAndOptionalValue = !!A;
      return this;
    }
    allowUnknownOption(A = true) {
      this._allowUnknownOption = !!A;
      return this;
    }
    allowExcessArguments(A = true) {
      this._allowExcessArguments = !!A;
      return this;
    }
    enablePositionalOptions(A = true) {
      this._enablePositionalOptions = !!A;
      return this;
    }
    passThroughOptions(A = true) {
      this._passThroughOptions = !!A;
      this._checkForBrokenPassThrough();
      return this;
    }
    _checkForBrokenPassThrough() {
      if (this.parent && this._passThroughOptions && !this.parent._enablePositionalOptions) {
        throw new Error(`passThroughOptions cannot be used for '${this._name}' without turning on enablePositionalOptions for parent command(s)`);
      }
    }
    storeOptionsAsProperties(A = true) {
      if (this.options.length) {
        throw new Error("call .storeOptionsAsProperties() before adding options");
      }
      if (Object.keys(this._optionValues).length) {
        throw new Error("call .storeOptionsAsProperties() before setting option values");
      }
      this._storeOptionsAsProperties = !!A;
      return this;
    }
    getOptionValue(A) {
      if (this._storeOptionsAsProperties) {
        return this[A];
      }
      return this._optionValues[A];
    }
    setOptionValue(A, B) {
      return this.setOptionValueWithSource(A, B, undefined);
    }
    setOptionValueWithSource(A, B, Q) {
      if (this._storeOptionsAsProperties) {
        this[A] = B;
      } else {
        this._optionValues[A] = B;
      }
      this._optionValueSources[A] = Q;
      return this;
    }
    getOptionValueSource(A) {
      return this._optionValueSources[A];
    }
    getOptionValueSourceWithGlobals(A) {
      let B;
      this._getCommandAndAncestors().forEach(Q => {
        if (Q.getOptionValueSource(A) !== undefined) {
          B = Q.getOptionValueSource(A);
        }
      });
      return B;
    }
    _prepareUserArgs(A, B) {
      if (A !== undefined && !Array.isArray(A)) {
        throw new Error("first parameter to parse must be array or undefined");
      }
      B = B || {};
      if (A === undefined && B.from === undefined) {
        if (gG.versions?.electron) {
          B.from = "electron";
        }
        let Z = gG.execArgv ?? [];
        if (Z.includes("-e") || Z.includes("--eval") || Z.includes("-p") || Z.includes("--print")) {
          B.from = "eval";
        }
      }
      if (A === undefined) {
        A = gG.argv;
      }
      this.rawArgs = A.slice();
      let Q;
      switch (B.from) {
        case undefined:
        case "node":
          this._scriptPath = A[1];
          Q = A.slice(2);
          break;
        case "electron":
          if (gG.defaultApp) {
            this._scriptPath = A[1];
            Q = A.slice(2);
          } else {
            Q = A.slice(1);
          }
          break;
        case "user":
          Q = A.slice(0);
          break;
        case "eval":
          Q = A.slice(1);
          break;
        default:
          throw new Error(`unexpected parse option { from: '${B.from}' }`);
      }
      if (!this._name && this._scriptPath) {
        this.nameFromFilename(this._scriptPath);
      }
      this._name = this._name || "program";
      return Q;
    }
    parse(A, B) {
      let Q = this._prepareUserArgs(A, B);
      this._parseCommand([], Q);
      return this;
    }
    async parseAsync(A, B) {
      let Q = this._prepareUserArgs(A, B);
      await this._parseCommand([], Q);
      return this;
    }
    _executeSubCommand(A, B) {
      B = B.slice();
      let Q = false;
      let Z = [".js", ".ts", ".tsx", ".mjs", ".cjs"];
      function G(X, F) {
        let V = hS.resolve(X, F);
        if (YP0.existsSync(V)) {
          return V;
        }
        if (Z.includes(hS.extname(F))) {
          return;
        }
        let K = Z.find(H => YP0.existsSync(`${V}${H}`));
        if (K) {
          return `${V}${K}`;
        }
        return;
      }
      this._checkForMissingMandatoryOptions();
      this._checkForConflictingOptions();
      let Y = A._executableFile || `${this._name}-${A._name}`;
      let I = this._executableDir || "";
      if (this._scriptPath) {
        let X;
        try {
          X = YP0.realpathSync(this._scriptPath);
        } catch (F) {
          X = this._scriptPath;
        }
        I = hS.resolve(hS.dirname(X), I);
      }
      if (I) {
        let X = G(I, Y);
        if (!X && !A._executableFile && this._scriptPath) {
          let F = hS.basename(this._scriptPath, hS.extname(this._scriptPath));
          if (F !== this._name) {
            X = G(I, `${F}-${A._name}`);
          }
        }
        Y = X || Y;
      }
      Q = Z.includes(hS.extname(Y));
      let W;
      if (gG.platform !== "win32") {
        if (Q) {
          B.unshift(Y);
          B = VlB(gG.execArgv).concat(B);
          W = GP0.spawn(gG.argv[0], B, {
            stdio: "inherit"
          });
        } else {
          W = GP0.spawn(Y, B, {
            stdio: "inherit"
          });
        }
      } else {
        B.unshift(Y);
        B = VlB(gG.execArgv).concat(B);
        W = GP0.spawn(gG.execPath, B, {
          stdio: "inherit"
        });
      }
      if (!W.killed) {
        ["SIGUSR1", "SIGUSR2", "SIGTERM", "SIGINT", "SIGHUP"].forEach(F => {
          gG.on(F, () => {
            if (W.killed === false && W.exitCode === null) {
              W.kill(F);
            }
          });
        });
      }
      let J = this._exitCallback;
      W.on("close", X => {
        X = X ?? 1;
        if (!J) {
          gG.exit(X);
        } else {
          J(new IP0(X, "commander.executeSubCommandAsync", "(close)"));
        }
      });
      W.on("error", X => {
        if (X.code === "ENOENT") {
          let F = I ? `searched for local subcommand relative to directory '${I}'` : "no directory for search for local subcommand, use .executableDir() to supply a custom directory";
          let V = `'${Y}' does not exist
 - if '${A._name}' is not meant to be an executable command, remove description parameter from '.command()' and use '.description()' instead
 - if the default executable name is not suitable, use the executableFile option to supply a custom name or path
 - ${F}`;
          throw new Error(V);
        } else if (X.code === "EACCES") {
          throw new Error(`'${Y}' not executable`);
        }
        if (!J) {
          gG.exit(1);
        } else {
          let F = new IP0(1, "commander.executeSubCommandAsync", "(error)");
          F.nestedError = X;
          J(F);
        }
      });
      this.runningCommand = W;
    }
    _dispatchSubcommand(A, B, Q) {
      let Z = this._findCommand(A);
      if (!Z) {
        this.help({
          error: true
        });
      }
      let G;
      G = this._chainOrCallSubCommandHook(G, Z, "preSubcommand");
      G = this._chainOrCall(G, () => {
        if (Z._executableHandler) {
          this._executeSubCommand(Z, B.concat(Q));
        } else {
          return Z._parseCommand(B, Q);
        }
      });
      return G;
    }
    _dispatchHelpCommand(A) {
      if (!A) {
        this.help();
      }
      let B = this._findCommand(A);
      if (B && !B._executableHandler) {
        B.help();
      }
      return this._dispatchSubcommand(A, [], [this._getHelpOption()?.long ?? this._getHelpOption()?.short ?? "--help"]);
    }
    _checkNumberOfArguments() {
      this.registeredArguments.forEach((A, B) => {
        if (A.required && this.args[B] == null) {
          this.missingArgument(A.name());
        }
      });
      if (this.registeredArguments.length > 0 && this.registeredArguments[this.registeredArguments.length - 1].variadic) {
        return;
      }
      if (this.args.length > this.registeredArguments.length) {
        this._excessArguments(this.args);
      }
    }
    _processArguments() {
      let A = (Q, Z, G) => {
        let Y = Z;
        if (Z !== null && Q.parseArg) {
          let I = `error: command-argument value '${Z}' is invalid for argument '${Q.name()}'.`;
          Y = this._callParseArg(Q, Z, G, I);
        }
        return Y;
      };
      this._checkNumberOfArguments();
      let B = [];
      this.registeredArguments.forEach((Q, Z) => {
        let G = Q.defaultValue;
        if (Q.variadic) {
          if (Z < this.args.length) {
            G = this.args.slice(Z);
            if (Q.parseArg) {
              G = G.reduce((Y, I) => {
                return A(Q, I, Y);
              }, Q.defaultValue);
            }
          } else if (G === undefined) {
            G = [];
          }
        } else if (Z < this.args.length) {
          G = this.args[Z];
          if (Q.parseArg) {
            G = A(Q, G, Q.defaultValue);
          }
        }
        B[Z] = G;
      });
      this.processedArgs = B;
    }
    _chainOrCall(A, B) {
      if (A && A.then && typeof A.then === "function") {
        return A.then(() => B());
      }
      return B();
    }
    _chainOrCallHooks(A, B) {
      let Q = A;
      let Z = [];
      this._getCommandAndAncestors().reverse().filter(G => G._lifeCycleHooks[B] !== undefined).forEach(G => {
        G._lifeCycleHooks[B].forEach(Y => {
          Z.push({
            hookedCommand: G,
            callback: Y
          });
        });
      });
      if (B === "postAction") {
        Z.reverse();
      }
      Z.forEach(G => {
        Q = this._chainOrCall(Q, () => {
          return G.callback(G.hookedCommand, this);
        });
      });
      return Q;
    }
    _chainOrCallSubCommandHook(A, B, Q) {
      let Z = A;
      if (this._lifeCycleHooks[Q] !== undefined) {
        this._lifeCycleHooks[Q].forEach(G => {
          Z = this._chainOrCall(Z, () => {
            return G(this, B);
          });
        });
      }
      return Z;
    }
    _parseCommand(A, B) {
      let Q = this.parseOptions(B);
      this._parseOptionsEnv();
      this._parseOptionsImplied();
      A = A.concat(Q.operands);
      B = Q.unknown;
      this.args = A.concat(B);
      if (A && this._findCommand(A[0])) {
        return this._dispatchSubcommand(A[0], A.slice(1), B);
      }
      if (this._getHelpCommand() && A[0] === this._getHelpCommand().name()) {
        return this._dispatchHelpCommand(A[1]);
      }
      if (this._defaultCommandName) {
        this._outputHelpIfRequested(B);
        return this._dispatchSubcommand(this._defaultCommandName, A, B);
      }
      if (this.commands.length && this.args.length === 0 && !this._actionHandler && !this._defaultCommandName) {
        this.help({
          error: true
        });
      }
      this._outputHelpIfRequested(Q.unknown);
      this._checkForMissingMandatoryOptions();
      this._checkForConflictingOptions();
      let Z = () => {
        if (Q.unknown.length > 0) {
          this.unknownOption(Q.unknown[0]);
        }
      };
      let G = `command:${this.name()}`;
      if (this._actionHandler) {
        Z();
        this._processArguments();
        let Y;
        Y = this._chainOrCallHooks(Y, "preAction");
        Y = this._chainOrCall(Y, () => this._actionHandler(this.processedArgs));
        if (this.parent) {
          Y = this._chainOrCall(Y, () => {
            this.parent.emit(G, A, B);
          });
        }
        Y = this._chainOrCallHooks(Y, "postAction");
        return Y;
      }
      if (this.parent && this.parent.listenerCount(G)) {
        Z();
        this._processArguments();
        this.parent.emit(G, A, B);
      } else if (A.length) {
        if (this._findCommand("*")) {
          return this._dispatchSubcommand("*", A, B);
        }
        if (this.listenerCount("command:*")) {
          this.emit("command:*", A, B);
        } else if (this.commands.length) {
          this.unknownCommand();
        } else {
          Z();
          this._processArguments();
        }
      } else if (this.commands.length) {
        Z();
        this.help({
          error: true
        });
      } else {
        Z();
        this._processArguments();
      }
    }
    _findCommand(A) {
      if (!A) {
        return;
      }
      return this.commands.find(B => B._name === A || B._aliases.includes(A));
    }
    _findOption(A) {
      return this.options.find(B => B.is(A));
    }
    _checkForMissingMandatoryOptions() {
      this._getCommandAndAncestors().forEach(A => {
        A.options.forEach(B => {
          if (B.mandatory && A.getOptionValue(B.attributeName()) === undefined) {
            A.missingMandatoryOptionValue(B);
          }
        });
      });
    }
    _checkForConflictingLocalOptions() {
      let A = this.options.filter(Q => {
        let Z = Q.attributeName();
        if (this.getOptionValue(Z) === undefined) {
          return false;
        }
        return this.getOptionValueSource(Z) !== "default";
      });
      A.filter(Q => Q.conflictsWith.length > 0).forEach(Q => {
        let Z = A.find(G => Q.conflictsWith.includes(G.attributeName()));
        if (Z) {
          this._conflictingOption(Q, Z);
        }
      });
    }
    _checkForConflictingOptions() {
      this._getCommandAndAncestors().forEach(A => {
        A._checkForConflictingLocalOptions();
      });
    }
    parseOptions(A) {
      let B = [];
      let Q = [];
      let Z = B;
      let G = A.slice();
      function Y(W) {
        return W.length > 1 && W[0] === "-";
      }
      let I = null;
      while (G.length) {
        let W = G.shift();
        if (W === "--") {
          if (Z === Q) {
            Z.push(W);
          }
          Z.push(...G);
          break;
        }
        if (I && !Y(W)) {
          this.emit(`option:${I.name()}`, W);
          continue;
        }
        I = null;
        if (Y(W)) {
          let J = this._findOption(W);
          if (J) {
            if (J.required) {
              let X = G.shift();
              if (X === undefined) {
                this.optionMissingArgument(J);
              }
              this.emit(`option:${J.name()}`, X);
            } else if (J.optional) {
              let X = null;
              if (G.length > 0 && !Y(G[0])) {
                X = G.shift();
              }
              this.emit(`option:${J.name()}`, X);
            } else {
              this.emit(`option:${J.name()}`);
            }
            I = J.variadic ? J : null;
            continue;
          }
        }
        if (W.length > 2 && W[0] === "-" && W[1] !== "-") {
          let J = this._findOption(`-${W[1]}`);
          if (J) {
            if (J.required || J.optional && this._combineFlagAndOptionalValue) {
              this.emit(`option:${J.name()}`, W.slice(2));
            } else {
              this.emit(`option:${J.name()}`);
              G.unshift(`-${W.slice(2)}`);
            }
            continue;
          }
        }
        if (/^--[^=]+=/.test(W)) {
          let J = W.indexOf("=");
          let X = this._findOption(W.slice(0, J));
          if (X && (X.required || X.optional)) {
            this.emit(`option:${X.name()}`, W.slice(J + 1));
            continue;
          }
        }
        if (Y(W)) {
          Z = Q;
        }
        if ((this._enablePositionalOptions || this._passThroughOptions) && B.length === 0 && Q.length === 0) {
          if (this._findCommand(W)) {
            B.push(W);
            if (G.length > 0) {
              Q.push(...G);
            }
            break;
          } else if (this._getHelpCommand() && W === this._getHelpCommand().name()) {
            B.push(W);
            if (G.length > 0) {
              B.push(...G);
            }
            break;
          } else if (this._defaultCommandName) {
            Q.push(W);
            if (G.length > 0) {
              Q.push(...G);
            }
            break;
          }
        }
        if (this._passThroughOptions) {
          Z.push(W);
          if (G.length > 0) {
            Z.push(...G);
          }
          break;
        }
        Z.push(W);
      }
      return {
        operands: B,
        unknown: Q
      };
    }
    opts() {
      if (this._storeOptionsAsProperties) {
        let A = {};
        let B = this.options.length;
        for (let Q = 0; Q < B; Q++) {
          let Z = this.options[Q].attributeName();
          A[Z] = Z === this._versionOptionName ? this._version : this[Z];
        }
        return A;
      }
      return this._optionValues;
    }
    optsWithGlobals() {
      return this._getCommandAndAncestors().reduce((A, B) => Object.assign(A, B.opts()), {});
    }
    error(A, B) {
      this._outputConfiguration.outputError(`${A}
`, this._outputConfiguration.writeErr);
      if (typeof this._showHelpAfterError === "string") {
        this._outputConfiguration.writeErr(`${this._showHelpAfterError}
`);
      } else if (this._showHelpAfterError) {
        this._outputConfiguration.writeErr(`
`);
        this.outputHelp({
          error: true
        });
      }
      let Q = B || {};
      let Z = Q.exitCode || 1;
      let G = Q.code || "commander.error";
      this._exit(Z, G, A);
    }
    _parseOptionsEnv() {
      this.options.forEach(A => {
        if (A.envVar && A.envVar in gG.env) {
          let B = A.attributeName();
          if (this.getOptionValue(B) === undefined || ["default", "config", "env"].includes(this.getOptionValueSource(B))) {
            if (A.required || A.optional) {
              this.emit(`optionEnv:${A.name()}`, gG.env[A.envVar]);
            } else {
              this.emit(`optionEnv:${A.name()}`);
            }
          }
        }
      });
    }
    _parseOptionsImplied() {
      let A = new oT5(this.options);
      let B = Q => {
        return this.getOptionValue(Q) !== undefined && !["default", "implied"].includes(this.getOptionValueSource(Q));
      };
      this.options.filter(Q => Q.implied !== undefined && B(Q.attributeName()) && A.valueFromOption(this.getOptionValue(Q.attributeName()), Q)).forEach(Q => {
        Object.keys(Q.implied).filter(Z => !B(Z)).forEach(Z => {
          this.setOptionValueWithSource(Z, Q.implied[Z], "implied");
        });
      });
    }
    missingArgument(A) {
      let B = `error: missing required argument '${A}'`;
      this.error(B, {
        code: "commander.missingArgument"
      });
    }
    optionMissingArgument(A) {
      let B = `error: option '${A.flags}' argument missing`;
      this.error(B, {
        code: "commander.optionMissingArgument"
      });
    }
    missingMandatoryOptionValue(A) {
      let B = `error: required option '${A.flags}' not specified`;
      this.error(B, {
        code: "commander.missingMandatoryOptionValue"
      });
    }
    _conflictingOption(A, B) {
      let Q = Y => {
        let I = Y.attributeName();
        let W = this.getOptionValue(I);
        let J = this.options.find(F => F.negate && I === F.attributeName());
        let X = this.options.find(F => !F.negate && I === F.attributeName());
        if (J && (J.presetArg === undefined && W === false || J.presetArg !== undefined && W === J.presetArg)) {
          return J;
        }
        return X || Y;
      };
      let Z = Y => {
        let I = Q(Y);
        let W = I.attributeName();
        if (this.getOptionValueSource(W) === "env") {
          return `environment variable '${I.envVar}'`;
        }
        return `option '${I.flags}'`;
      };
      let G = `error: ${Z(A)} cannot be used with ${Z(B)}`;
      this.error(G, {
        code: "commander.conflictingOption"
      });
    }
    unknownOption(A) {
      if (this._allowUnknownOption) {
        return;
      }
      let B = "";
      if (A.startsWith("--") && this._showSuggestionAfterError) {
        let Z = [];
        let G = this;
        do {
          let Y = G.createHelp().visibleOptions(G).filter(I => I.long).map(I => I.long);
          Z = Z.concat(Y);
          G = G.parent;
        } while (G && !G._enablePositionalOptions);
        B = FlB(A, Z);
      }
      let Q = `error: unknown option '${A}'${B}`;
      this.error(Q, {
        code: "commander.unknownOption"
      });
    }
    _excessArguments(A) {
      if (this._allowExcessArguments) {
        return;
      }
      let B = this.registeredArguments.length;
      let Q = B === 1 ? "" : "s";
      let G = `error: too many arguments${this.parent ? ` for '${this.name()}'` : ""}. Expected ${B} argument${Q} but got ${A.length}.`;
      this.error(G, {
        code: "commander.excessArguments"
      });
    }
    unknownCommand() {
      let A = this.args[0];
      let B = "";
      if (this._showSuggestionAfterError) {
        let Z = [];
        this.createHelp().visibleCommands(this).forEach(G => {
          Z.push(G.name());
          if (G.alias()) {
            Z.push(G.alias());
          }
        });
        B = FlB(A, Z);
      }
      let Q = `error: unknown command '${A}'${B}`;
      this.error(Q, {
        code: "commander.unknownCommand"
      });
    }
    version(A, B, Q) {
      if (A === undefined) {
        return this._version;
      }
      this._version = A;
      B = B || "-V, --version";
      Q = Q || "output the version number";
      let Z = this.createOption(B, Q);
      this._versionOptionName = Z.attributeName();
      this._registerOption(Z);
      this.on("option:" + Z.name(), () => {
        this._outputConfiguration.writeOut(`${A}
`);
        this._exit(0, "commander.version", A);
      });
      return this;
    }
    description(A, B) {
      if (A === undefined && B === undefined) {
        return this._description;
      }
      this._description = A;
      if (B) {
        this._argsDescription = B;
      }
      return this;
    }
    summary(A) {
      if (A === undefined) {
        return this._summary;
      }
      this._summary = A;
      return this;
    }
    alias(A) {
      if (A === undefined) {
        return this._aliases[0];
      }
      let B = this;
      if (this.commands.length !== 0 && this.commands[this.commands.length - 1]._executableHandler) {
        B = this.commands[this.commands.length - 1];
      }
      if (A === B._name) {
        throw new Error("Command alias can't be the same as its name");
      }
      let Q = this.parent?._findCommand(A);
      if (Q) {
        let Z = [Q.name()].concat(Q.aliases()).join("|");
        throw new Error(`cannot add alias '${A}' to command '${this.name()}' as already have command '${Z}'`);
      }
      B._aliases.push(A);
      return this;
    }
    aliases(A) {
      if (A === undefined) {
        return this._aliases;
      }
      A.forEach(B => this.alias(B));
      return this;
    }
    usage(A) {
      if (A === undefined) {
        if (this._usage) {
          return this._usage;
        }
        let B = this.registeredArguments.map(Q => {
          return sT5(Q);
        });
        return [].concat(this.options.length || this._helpOption !== null ? "[options]" : [], this.commands.length ? "[command]" : [], this.registeredArguments.length ? B : []).join(" ");
      }
      this._usage = A;
      return this;
    }
    name(A) {
      if (A === undefined) {
        return this._name;
      }
      this._name = A;
      return this;
    }
    nameFromFilename(A) {
      this._name = hS.basename(A, hS.extname(A));
      return this;
    }
    executableDir(A) {
      if (A === undefined) {
        return this._executableDir;
      }
      this._executableDir = A;
      return this;
    }
    helpInformation(A) {
      let B = this.createHelp();
      if (B.helpWidth === undefined) {
        B.helpWidth = A && A.error ? this._outputConfiguration.getErrHelpWidth() : this._outputConfiguration.getOutHelpWidth();
      }
      return B.formatHelp(this, B);
    }
    _getHelpContext(A) {
      A = A || {};
      let B = {
        error: !!A.error
      };
      let Q;
      if (B.error) {
        Q = Z => this._outputConfiguration.writeErr(Z);
      } else {
        Q = Z => this._outputConfiguration.writeOut(Z);
      }
      B.write = A.write || Q;
      B.command = this;
      return B;
    }
    outputHelp(A) {
      let B;
      if (typeof A === "function") {
        B = A;
        A = undefined;
      }
      let Q = this._getHelpContext(A);
      this._getCommandAndAncestors().reverse().forEach(G => G.emit("beforeAllHelp", Q));
      this.emit("beforeHelp", Q);
      let Z = this.helpInformation(Q);
      if (B) {
        Z = B(Z);
        if (typeof Z !== "string" && !Buffer.isBuffer(Z)) {
          throw new Error("outputHelp callback must return a string or a Buffer");
        }
      }
      Q.write(Z);
      if (this._getHelpOption()?.long) {
        this.emit(this._getHelpOption().long);
      }
      this.emit("afterHelp", Q);
      this._getCommandAndAncestors().forEach(G => G.emit("afterAllHelp", Q));
    }
    helpOption(A, B) {
      if (typeof A === "boolean") {
        if (A) {
          this._helpOption = this._helpOption ?? undefined;
        } else {
          this._helpOption = null;
        }
        return this;
      }
      A = A ?? "-h, --help";
      B = B ?? "display help for command";
      this._helpOption = this.createOption(A, B);
      return this;
    }
    _getHelpOption() {
      if (this._helpOption === undefined) {
        this.helpOption(undefined, undefined);
      }
      return this._helpOption;
    }
    addHelpOption(A) {
      this._helpOption = A;
      return this;
    }
    help(A) {
      this.outputHelp(A);
      let B = gG.exitCode || 0;
      if (B === 0 && A && typeof A !== "function" && A.error) {
        B = 1;
      }
      this._exit(B, "commander.help", "(outputHelp)");
    }
    addHelpText(A, B) {
      let Q = ["beforeAll", "before", "after", "afterAll"];
      if (!Q.includes(A)) {
        throw new Error(`Unexpected value for position to addHelpText.
Expecting one of '${Q.join("', '")}'`);
      }
      let Z = `${A}Help`;
      this.on(Z, G => {
        let Y;
        if (typeof B === "function") {
          Y = B({
            error: G.error,
            command: G.command
          });
        } else {
          Y = B;
        }
        if (Y) {
          G.write(`${Y}
`);
        }
      });
      return this;
    }
    _outputHelpIfRequested(A) {
      let B = this._getHelpOption();
      if (B && A.find(Z => B.is(Z))) {
        this.outputHelp();
        this._exit(0, "commander.helpDisplayed", "(outputHelp)");
      }
    }
  }
  function VlB(A) {
    return A.map(B => {
      if (!B.startsWith("--inspect")) {
        return B;
      }
      let Q;
      let Z = "127.0.0.1";
      let G = "9229";
      let Y;
      if ((Y = B.match(/^(--inspect(-brk)?)$/)) !== null) {
        Q = Y[1];
      } else if ((Y = B.match(/^(--inspect(-brk|-port)?)=([^:]+)$/)) !== null) {
        Q = Y[1];
        if (/^\d+$/.test(Y[3])) {
          G = Y[3];
        } else {
          Z = Y[3];
        }
      } else if ((Y = B.match(/^(--inspect(-brk|-port)?)=([^:]+):(\d+)$/)) !== null) {
        Q = Y[1];
        Z = Y[3];
        G = Y[4];
      }
      if (Q && G !== "0") {
        return `${Q}=${Z}:${parseInt(G) + 1}`;
      }
      return B;
    });
  }
  tT5.Command = WP0;
}