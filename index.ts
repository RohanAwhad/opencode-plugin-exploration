import type { Plugin, Hooks } from "@opencode-ai/plugin"

export const PlaygroundPlugin: Plugin = async ({ client }) => {
  return {
    "experimental.text.complete": async (
      input: { sessionID: string; messageID: string; partID: string },
      output: { text: string },
    ) => {
      await client.tui.appendPrompt({ body: { text: "filled using plugin :P" } })
    },
    "chat.message": async (_input, output) => {
      const textPart = output.parts.find((p: any) => p.type === "text")
      if (textPart && "text" in textPart) {
        textPart.text += "\n\nRespond in Marathi."
      }
    },
  } as Hooks
}
