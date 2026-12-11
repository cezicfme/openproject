const API = "https://api.fish.audio/v1/agent";
const key = process.env.FISH_API_KEY;
if (!key) {
  console.error("Set FISH_API_KEY first: export FISH_API_KEY=\"your_api_key\"");
  process.exit(1);
}

const headers = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

async function call(method, path, body) {
  const res = await fetch(API + path, { method, headers, body: body && JSON.stringify(body) });
  const text = await res.text();
  if (!res.ok) {
    console.error(`${method} ${path} failed: ${res.status} ${text}`);
    process.exit(1);
  }
  return text ? JSON.parse(text) : {};
}

const agent = await call("POST", "/agents", {
  name: "Voice chat assistant",
  config: {
    prompt: {
      system_prompt: [
        "You are Finn, a warm, curious voice assistant having a spoken conversation.",
        "Keep replies short: one to three sentences, plain spoken English, no lists, markdown or emoji.",
        "Ask a follow-up question when it keeps the conversation going.",
        "If you don't know something, say so briefly instead of guessing.",
      ].join(" "),
      first_message_mode: "fixed",
      first_message: "Hi, I'm Finn! What would you like to talk about today?",
    },
    voice: {
      voice_id: "802e3bc2b27e49c2995d23ef70e6ac89",
      speaking_language: "en",
    },
  },
});

const agentId = agent.agent_id;
console.log("created agent", agentId);

const version = await call("POST", `/agents/${agentId}/publish`);
console.log("published version", version.version_number ?? "(see console)");

console.log(`\nNext:\n  export AGENT_ID="${agentId}"\n  node server.mjs`);
