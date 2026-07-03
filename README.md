# opencode-plugin-playground

Experimental OpenCode plugin demonstrating two hooks:

- **`experimental.text.complete`** — Prefills the TUI input after the AI finishes responding, so you can accept/edit/send a follow-up
- **`chat.message`** — Appends instructions to every user message before it reaches the LLM

## What it does

1. After every assistant response, the prompt input is prefilled with text (currently `"filled using plugin :P"`)
2. Every user message gets `"Respond in Marathi."` appended before the LLM sees it

## Installation

### Option 1: Symlink (development)

```bash
mkdir -p ~/.config/opencode/plugins
ln -s /path/to/playing-opencode-plugin/index.ts ~/.config/opencode/plugins/playground-plugin.ts
```

### Option 2: Copy the file

```bash
cp /path/to/playing-opencode-plugin/index.ts ~/.config/opencode/plugins/playground-plugin.ts
```

### Dependencies

`@opencode-ai/plugin` must be in your global opencode config's `package.json`:

```json
// ~/.config/opencode/package.json
{
  "dependencies": {
    "@opencode-ai/plugin": ">=0.13.7"
  }
}
```

If missing, create the file and run `bun install` in `~/.config/opencode/`.

## Verification

1. Restart OpenCode
2. Send any message
3. After the response, the TUI input should be prefilled with `"filled using plugin :P"`
4. The AI response should include Marathi text

## Hooks reference

| Hook | When it fires | What you can do |
|------|---------------|-----------------|
| `experimental.text.complete` | After AI finishes generating text | Transform output, trigger TUI actions |
| `chat.message` | After user sends, before LLM sees it | Mutate user message parts in-place |

## Key learnings

- `chat.message` parts must be mutated in-place (modifying existing part text). Pushing new parts requires internal ID formats (`prt_*`, `msg_*`, `ses_*`).
- `client.tui.appendPrompt({ body: { text } })` prefills the TUI input field.
- `client.tui.clearPrompt()` clears it first if needed.
