/**
 * BLOCKCOMMAND - Command Syntax Validator
 * Parses command strings, verifies command existence, selectors, and structure
 */

const Validator = {
  commandsList: [],

  init(commands) {
    this.commandsList = commands;
  },

  validate(rawCommand) {
    if (!rawCommand || !rawCommand.trim()) {
      return { status: 'empty', message: 'Please enter a command to validate.' };
    }

    const trimmed = rawCommand.trim();
    const commandText = trimmed.startsWith('/') ? trimmed.slice(1) : trimmed;
    const tokens = this.tokenize(commandText);

    if (tokens.length === 0) {
      return { status: 'empty', message: 'Please enter a command.' };
    }

    const commandName = tokens[0].toLowerCase();
    const cmdMeta = this.commandsList.find(c => c.name.toLowerCase() === commandName || (c.aliases && c.aliases.includes(commandName)));

    if (!cmdMeta) {
      return {
        status: 'invalid',
        errorType: 'unknown_command',
        message: `Unknown command '/${commandName}'. Check spelling or version compatibility.`,
        tokenIndex: 0
      };
    }

    // Check version compatibility
    if (!VersionManager.isCompatible(cmdMeta.minVersion, cmdMeta.maxVersion)) {
      return {
        status: 'warning',
        errorType: 'version_incompatible',
        message: `Command '/${commandName}' requires Minecraft Java ${cmdMeta.minVersion}+ (current selected: ${VersionManager.currentVersion}).`
      };
    }

    // Check basic selector syntax
    for (let i = 1; i < tokens.length; i++) {
      const token = tokens[i];
      if (token.startsWith('@')) {
        const selChar = token.slice(0, 2);
        if (!['@p', '@r', '@a', '@e', '@s', '@n'].includes(selChar)) {
          return {
            status: 'invalid',
            errorType: 'invalid_selector',
            message: `Invalid target selector '${selChar}'. Supported selectors: @p, @r, @a, @e, @s, @n.`,
            tokenIndex: i
          };
        }
        if (token.includes('[') && !token.endsWith(']')) {
          return {
            status: 'invalid',
            errorType: 'unclosed_brackets',
            message: `Unclosed selector arguments bracket in '${token}'.`,
            tokenIndex: i
          };
        }
      }

      // Check unclosed NBT / JSON brackets
      if (token.startsWith('{') && !token.endsWith('}')) {
        return {
          status: 'invalid',
          errorType: 'unclosed_nbt',
          message: `Unclosed curly bracket in NBT/JSON block.`,
          tokenIndex: i
        };
      }
    }

    // Check required arguments count if specified in metadata
    const minRequiredArgs = (cmdMeta.arguments || []).filter(a => a.required).length;
    const providedArgsCount = tokens.length - 1;

    if (providedArgsCount < minRequiredArgs && minRequiredArgs > 0) {
      const missingArg = cmdMeta.arguments[providedArgsCount];
      return {
        status: 'warning',
        errorType: 'missing_argument',
        message: `Missing argument: <${missingArg ? missingArg.name : 'required argument'}>. Expected syntax: ${cmdMeta.syntax[0]}`
      };
    }

    return {
      status: 'valid',
      message: `Syntax looks valid for Minecraft Java ${VersionManager.currentVersion}!`,
      cmdMeta
    };
  },

  tokenize(str) {
    const tokens = [];
    let current = '';
    let inQuotes = false;
    let quoteChar = '';
    let bracketDepth = 0;

    for (let i = 0; i < str.length; i++) {
      const char = str[i];

      if ((char === '"' || char === "'") && (i === 0 || str[i - 1] !== '\\')) {
        if (!inQuotes) {
          inQuotes = true;
          quoteChar = char;
        } else if (char === quoteChar) {
          inQuotes = false;
        }
        current += char;
      } else if ((char === '[' || char === '{') && !inQuotes) {
        bracketDepth++;
        current += char;
      } else if ((char === ']' || char === '}') && !inQuotes) {
        if (bracketDepth > 0) bracketDepth--;
        current += char;
      } else if (char === ' ' && !inQuotes && bracketDepth === 0) {
        if (current.length > 0) {
          tokens.push(current);
          current = '';
        }
      } else {
        current += char;
      }
    }

    if (current.length > 0) {
      tokens.push(current);
    }

    return tokens;
  }
};

window.Validator = Validator;
