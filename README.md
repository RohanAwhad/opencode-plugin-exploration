# opencode-plugin-playground

Experimental OpenCode plugin that hooks into `experimental.text.complete` to run logic after the AI finishes generating text.

## Installation

### Option 1: Symlink (development)

```bash
# Create the global plugins directory if it doesn't exist
mkdir -p ~/.config/opencode/plugins

# Symlink the plugin
ln -s /path/to/playing-opencode-plugin/index.ts ~/.config/opencode/plugins/playground-plugin.ts
```

### Option 2: Copy the file

```bash
cp /path/to/playing-opencode-plugin/index.ts ~/.config/opencode/plugins/playground-plugin.ts
```

### Dependencies

Ensure `@opencode-ai/plugin` is in your global opencode config's `package.json`:

```bash
cat ~/.config/opencode/package.json
```

Should contain:

```json
{
  "dependencies": {
    "@opencode-ai/plugin": ">=0.13.7"
  }
}
```

If not, create/update the file and run `bun install` in `~/.config/opencode/`.

## Verification

1. Restart OpenCode
2. Send any message
3. Check the logs:

```bash
grep "text.complete fired" ~/.local/share/opencode/log/opencode.log
```

You should see entries with `sessionID`, `messageID`, `partID`, and `textLength`.
