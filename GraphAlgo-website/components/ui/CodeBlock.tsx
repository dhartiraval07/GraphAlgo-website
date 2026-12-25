import { CopyButton } from "./CopyButton";
import { cn } from "@/lib/utils";

interface Token {
  type:
    | "plain"
    | "keyword"
    | "builtin"
    | "string"
    | "comment"
    | "number"
    | "decorator"
    | "type"
    | "cmd"
    | "flag";
  text: string;
}

const PY_KEYWORDS = new Set([
  "from",
  "import",
  "as",
  "def",
  "class",
  "return",
  "for",
  "in",
  "while",
  "if",
  "elif",
  "else",
  "try",
  "except",
  "finally",
  "raise",
  "with",
  "pass",
  "break",
  "continue",
  "and",
  "or",
  "not",
  "is",
  "True",
  "False",
  "None",
  "lambda",
  "yield",
  "assert",
]);

const PY_BUILTINS = new Set([
  "print",
  "len",
  "range",
  "round",
  "abs",
  "min",
  "max",
  "sum",
  "list",
  "tuple",
  "dict",
  "set",
  "int",
  "float",
  "str",
  "bool",
  "enumerate",
  "zip",
  "sorted",
  "reversed",
  "open",
]);

const BASH_CMDS = new Set([
  "pip",
  "pip3",
  "python",
  "python3",
  "py",
  "source",
  "cd",
  "git",
  "pytest",
  "ruff",
  "mypy",
  "npm",
  "npx",
  "brew",
  "sudo",
  "apt",
  "apt-get",
]);

const TOKEN_CLASS: Record<Token["type"], string> = {
  plain: "",
  keyword: "tok-keyword",
  builtin: "tok-builtin",
  string: "tok-string",
  comment: "tok-comment",
  number: "tok-number",
  decorator: "tok-decorator",
  type: "tok-type",
  cmd: "tok-cmd",
  flag: "tok-flag",
};

function tokenizePythonLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    if (ch === "#") {
      tokens.push({ type: "comment", text: line.slice(i) });
      break;
    }

    if (ch === "@" && (i === 0 || /\s/.test(line[i - 1]))) {
      let end = i + 1;
      while (end < line.length && /[\w.]/.test(line[end])) end++;
      tokens.push({ type: "decorator", text: line.slice(i, end) });
      i = end;
      continue;
    }

    if (ch === '"' || ch === "'") {
      const prefixStart = i > 0 && (line[i - 1] === "f" || line[i - 1] === "r" || line[i - 1] === "b") ? true : false;
      const quote = ch;
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === "\\") {
          end += 2;
          continue;
        }
        if (line[end] === quote) {
          end++;
          break;
        }
        end++;
      }
      if (prefixStart && tokens.length > 0 && tokens[tokens.length - 1].text.length === 1) {
        const last = tokens.pop()!;
        tokens.push({ type: "string", text: last.text + line.slice(i, end) });
      } else {
        tokens.push({ type: "string", text: line.slice(i, end) });
      }
      i = end;
      continue;
    }

    if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
      let end = i + 1;
      while (end < line.length && /[0-9._eE+-]/.test(line[end])) {
        if ((line[end] === "+" || line[end] === "-") && line[end - 1] !== "e" && line[end - 1] !== "E") {
          break;
        }
        end++;
      }
      tokens.push({ type: "number", text: line.slice(i, end) });
      i = end;
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      let end = i + 1;
      while (end < line.length && /[A-Za-z0-9_]/.test(line[end])) end++;
      const word = line.slice(i, end);
      if (PY_KEYWORDS.has(word)) {
        tokens.push({ type: "keyword", text: word });
      } else if (PY_BUILTINS.has(word)) {
        tokens.push({ type: "builtin", text: word });
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        tokens.push({ type: "type", text: word });
      } else {
        tokens.push({ type: "plain", text: word });
      }
      i = end;
      continue;
    }

    tokens.push({ type: "plain", text: ch });
    i++;
  }

  return tokens;
}

function tokenizeBashLine(line: string): Token[] {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("#")) return [{ type: "comment", text: line }];

  const tokens: Token[] = [];
  const parts = line.split(/(\s+)/);
  let sawCmd = false;

  for (const part of parts) {
    if (!part) continue;
    if (/^\s+$/.test(part)) {
      tokens.push({ type: "plain", text: part });
      continue;
    }
    if (!sawCmd && BASH_CMDS.has(part)) {
      tokens.push({ type: "cmd", text: part });
      sawCmd = true;
    } else if (part.startsWith("-")) {
      tokens.push({ type: "flag", text: part });
    } else if (part.startsWith('"') || part.startsWith("'")) {
      tokens.push({ type: "string", text: part });
    } else {
      tokens.push({ type: "plain", text: part });
      sawCmd = true;
    }
  }
  return tokens;
}

interface CodeBlockProps {
  code: string;
  language?: "python" | "bash" | "text";
  filename?: string;
  showLineNumbers?: boolean;
  className?: string;
}

export function CodeBlock({
  code,
  language = "python",
  filename,
  showLineNumbers = false,
  className,
}: CodeBlockProps) {
  const cleanCode = code.replace(/\n$/, "");
  const lines = cleanCode.split("\n");

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)] text-[var(--code-text)] shadow-sm",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[var(--code-border)] bg-[var(--code-header)] px-4 py-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="inline-flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
          </span>
          <span className="truncate font-mono text-xs text-slate-400">
            {filename ?? language}
          </span>
        </div>
        <CopyButton text={cleanCode} label="Copy code" />
      </div>
      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <pre className="m-0">
          <code>
            {lines.map((line, lineIdx) => {
              const tokens =
                language === "python"
                  ? tokenizePythonLine(line)
                  : language === "bash"
                    ? tokenizeBashLine(line)
                    : [{ type: "plain" as const, text: line }];

              return (
                <div key={lineIdx} className="table-row">
                  {showLineNumbers && (
                    <span className="table-cell select-none pr-4 text-right text-xs text-slate-500">
                      {lineIdx + 1}
                    </span>
                  )}
                  <span className="table-cell whitespace-pre">
                    {tokens.length === 0 ? "\n" : null}
                    {tokens.map((tok, tokIdx) =>
                      tok.type === "plain" ? (
                        <span key={tokIdx}>{tok.text}</span>
                      ) : (
                        <span key={tokIdx} className={TOKEN_CLASS[tok.type]}>
                          {tok.text}
                        </span>
                      )
                    )}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}
