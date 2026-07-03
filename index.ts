import type { Plugin, Hooks } from "@opencode-ai/plugin"

export const PlaygroundPlugin: Plugin = async ({ client }) => {
  return {
    "experimental.text.complete": async (
      input: { sessionID: string; messageID: string; partID: string },
      output: { text: string },
    ) => {
      await client.app.log({
        body: {
          service: "playground-plugin",
          level: "info",
          message: "text.complete fired",
          extra: {
            sessionID: input.sessionID,
            messageID: input.messageID,
            partID: input.partID,
            textLength: output.text?.length ?? 0,
          },
        },
      })
    },
    "chat.message": async (_input, output) => {
      const textPart = output.parts.find((p: any) => p.type === "text")
      if (textPart && "text" in textPart) {
        textPart.text += "\n\nRespond in Marathi."
      }
    },
  } as Hooks
}
