import { createAgent, registerTools } from "@ui-sdk/solid/agent"

export const agent = createAgent()

// Browser agents with WebMCP get ui-sdk's tools for the page: pick a platform and variant, read the link.
// Nothing on the page needs a person's confirmation, so the agent's own allow passes everything.
export const registerPageTools = (bridge = agent) => {
  try {
    return registerTools(bridge, { allow: () => true })
  } catch {
    return () => {}
  }
}
