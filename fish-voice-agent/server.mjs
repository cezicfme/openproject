import { createServer } from "node:http";

for (const name of ["FISH_API_KEY", "AGENT_ID"]) {
  if (!process.env[name]) {
    console.error(`Set ${name} first (see README.md).`);
    process.exit(1);
  }
}

const page = `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Talk to Finn</title>
<style>
  body { font-family: system-ui, sans-serif; max-width: 36rem; margin: 4rem auto; padding: 0 1rem; line-height: 1.5; color: #1f2328; }
  h1 { font-size: 1.6rem; margin-bottom: .25rem; }
  p { color: #59636e; }
</style>
<h1>Talk to Finn</h1>
<p>A Fish Audio voice agent. Click the launcher in the corner, allow the microphone, and start talking. Finn greets you first.</p>
<fish-agent agent-name="Finn"></fish-agent>
<script src="https://unpkg.com/@fishaudio/agent-widget-embed" async></script>
<script>
  document.querySelector("fish-agent").sessionTokenProvider = async () => {
    const response = await fetch("/voice-session", { method: "POST" });
    if (!response.ok) throw new Error("backend answered " + response.status);
    return response.json();
  };
</script>`;

createServer(async (req, res) => {
  if (req.method !== "POST" || req.url !== "/voice-session") {
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(page);
  }
  try {
    const upstream = await fetch("https://api.fish.audio/v1/agent/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.FISH_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ agent_id: process.env.AGENT_ID }),
    });
    const body = await upstream.text();
    if (upstream.ok) console.log("session", JSON.parse(body).session_id);
    else console.log("failed", upstream.status, body);
    res.writeHead(upstream.status, { "Content-Type": "application/json" });
    res.end(body);
  } catch (error) {
    console.error(error);
    res.writeHead(502).end();
  }
}).listen(3000, "localhost", () => console.log("open http://localhost:3000"));
