// Shell completion for the free-llm CLI: `free-llm completion bash|zsh|fish`.
// The scripts are generated from COMMANDS below, so adding a command here is
// enough (a test checks that every command handled by the CLI is listed).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

/** command → { about, subs: completions for the next word, flags } */
export const COMMANDS = {
  start: { about: 'start the router', flags: ['--port', '--host', '--open', '--daemon'] },
  serve: { about: 'same as start', flags: ['--port', '--host', '--open', '--daemon'] },
  run: { about: 'same as start', flags: ['--port', '--host', '--open', '--daemon'] },
  init: { about: 'guided setup' },
  onboard: { about: 'same as init' },
  stop: { about: 'stop a background router' },
  status: { about: 'is it running? usage today', flags: ['--json'] },
  providers: { about: 'best free providers to sign up for', flags: ['--all', '--json'] },
  keys: { about: 'list, add, remove or test your keys', subs: ['list', 'add', 'remove', 'test'], flags: ['--label', '--account-id', '--force'] },
  key: { about: 'same as keys', subs: ['list', 'add', 'remove', 'test'], flags: ['--label', '--account-id', '--force'] },
  models: { about: 'models you can use now', flags: ['--all', '--ready', '--json'] },
  chain: { about: 'your own named fallback chains (model chain:<name>)', subs: ['add', 'list', 'rm'], flags: ['--json', '--no-fallback', '--fallback'] },
  chains: { about: 'same as chain', subs: ['add', 'list', 'rm'], flags: ['--json', '--no-fallback', '--fallback'] },
  usage: { about: 'tokens per provider and model, today vs daily limits', flags: ['--days', '--json'] },
  proxy: { about: 'outgoing HTTP(S) / SOCKS5 proxy', subs: ['set', 'off'], flags: ['--provider'] },
  setup: { about: 'point a coding agent at the router', subs: ['claude', 'codex', 'opencode', 'aider', 'crush', 'all'], flags: ['--default', '--remove'] },
  launch: { about: 'run an agent on free models', subs: ['claude', 'codex', 'opencode', 'aider', 'qwen', 'goose', 'crush'] },
  connect: { about: 'copy-paste settings for other tools', subs: ['cline', 'roo', 'kilo', 'continue', 'zed', 'goose', 'crush', 'gemini', 'openwebui', 'librechat', 'cursor', 'jetbrains'] },
  chat: { about: 'quick chat in the terminal', flags: ['--model'] },
  ask: { about: 'same as chat', flags: ['--model'] },
  doctor: { about: 'diagnose problems' },
  update: { about: 'refresh the model catalog now' },
  upgrade: { about: 'install the newest router version', flags: ['--force'] },
  service: { about: 'start automatically at login', subs: ['install', 'uninstall'] },
  config: { about: 'where files live, current settings' },
  version: { about: 'print the version' },
  completion: { about: 'print a shell completion script', subs: ['bash', 'zsh', 'fish'] },
  help: { about: 'show help' },
};

const GLOBAL_FLAGS = ['--help', '--version'];
// Words after which a provider slug is expected: keys add|remove|test <provider>
const PROVIDER_SUBS = ['add', 'remove', 'rm', 'test'];

/** Provider slugs from the local catalog cache (or the bundled snapshot). Never touches the network. */
export function providerSlugs(catalogFile) {
  for (const f of [catalogFile, path.join(HERE, '..', 'catalog.snapshot.json')]) {
    try {
      const d = JSON.parse(fs.readFileSync(f, 'utf8'));
      const slugs = (d.providers || []).map((p) => p.slug).filter((s) => typeof s === 'string' && /^[\w.-]+$/.test(s));
      if (slugs.length) return [...new Set(slugs)].sort();
    } catch { /* try the next one */ }
  }
  return [];
}

const words = (a) => (a || []).join(' ');
const shQuote = (s) => `'${String(s).replace(/'/g, `'\\''`)}'`;

function bash() {
  const cases = Object.entries(COMMANDS)
    .filter(([, c]) => c.subs || c.flags)
    .map(([name, c]) => `    ${name}) opts=${shQuote(words([...(c.subs || []), ...(c.flags || [])]))} ;;`)
    .join('\n');
  return `# free-llm bash completion. Add to ~/.bashrc:  source <(free-llm completion bash)
_free_llm() {
  local cur="\${COMP_WORDS[COMP_CWORD]}" cmd="\${COMP_WORDS[1]}" opts=""
  if [ "$COMP_CWORD" -eq 1 ]; then
    COMPREPLY=( $(compgen -W ${shQuote(words([...Object.keys(COMMANDS), ...GLOBAL_FLAGS]))} -- "$cur") )
    return
  fi
  if [ "$COMP_CWORD" -eq 3 ] && { [ "$cmd" = keys ] || [ "$cmd" = key ]; } && case "\${COMP_WORDS[2]}" in ${PROVIDER_SUBS.join('|')}) true ;; *) false ;; esac; then
    COMPREPLY=( $(compgen -W "$(free-llm __complete providers 2>/dev/null)" -- "$cur") )
    return
  fi
  case "$cmd" in
${cases}
  esac
  [ "$COMP_CWORD" -gt 2 ] && opts=$(printf '%s\\n' $opts | grep -- '^-')
  COMPREPLY=( $(compgen -W "$opts" -- "$cur") )
}
complete -o default -F _free_llm free-llm
`;
}

function zsh() {
  const cmds = Object.entries(COMMANDS).map(([n, c]) => `    ${shQuote(`${n}:${c.about}`)}`).join('\n');
  const cases = Object.entries(COMMANDS)
    .filter(([, c]) => c.subs || c.flags)
    .map(([name, c]) => `        ${name}) subs=(${words((c.subs || []).map(shQuote))}); flags=(${words((c.flags || []).map(shQuote))}) ;;`)
    .join('\n');
  return `#compdef free-llm
# free-llm zsh completion. Add to ~/.zshrc (after compinit):  source <(free-llm completion zsh)
_free_llm() {
  local -a commands subs flags
  commands=(
${cmds}
  )
  if (( CURRENT == 2 )); then
    _describe -t commands 'free-llm command' commands
    compadd -- ${words(GLOBAL_FLAGS)}
    return
  fi
  if (( CURRENT == 4 )) && [[ $words[2] == key(s|) && $words[3] == (${PROVIDER_SUBS.join('|')}) ]]; then
    compadd -- \${(f)"$(free-llm __complete providers 2>/dev/null)"}
    return
  fi
  case $words[2] in
${cases}
  esac
  if (( CURRENT == 3 )) && (( \${#subs} )); then compadd -- $subs; fi
  (( \${#flags} )) && compadd -- $flags
}
if (( $+functions[compdef] )); then compdef _free_llm free-llm; fi
`;
}

function fish() {
  const lines = ['# free-llm fish completion. Add to ~/.config/fish/config.fish:  free-llm completion fish | source', 'complete -c free-llm -f'];
  for (const [name, c] of Object.entries(COMMANDS)) {
    lines.push(`complete -c free-llm -n '__fish_use_subcommand' -a ${name} -d ${shQuote(c.about)}`);
    if (c.subs) lines.push(`complete -c free-llm -n '__fish_seen_subcommand_from ${name}; and test (count (commandline -opc)) -eq 2' -a ${shQuote(words(c.subs))}`);
    for (const f of c.flags || []) lines.push(`complete -c free-llm -n '__fish_seen_subcommand_from ${name}' -l ${f.slice(2)}`);
  }
  lines.push(`complete -c free-llm -n '__fish_seen_subcommand_from keys key; and __fish_seen_subcommand_from ${PROVIDER_SUBS.join(' ')}; and test (count (commandline -opc)) -eq 3' -a '(free-llm __complete providers 2>/dev/null)'`);
  lines.push("complete -c free-llm -n '__fish_use_subcommand' -l help -d 'show help'");
  lines.push("complete -c free-llm -n '__fish_use_subcommand' -l version -d 'print the version'");
  return lines.join('\n') + '\n';
}

export const SHELLS = { bash, zsh, fish };

export function completionScript(shell) {
  return SHELLS[shell] ? SHELLS[shell]() : null;
}
