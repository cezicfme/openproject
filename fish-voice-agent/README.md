# Fish Audio voice agent: browser demo

A general chat voice agent ("Finn", English, greets you first), built on [Fish Audio Voice Agents](https://docs.fish.audio/agents/quickstart.md). Needs Node.js 18+ and has no dependencies.

1. Create an API key at <https://fish.audio/app/agents/api-keys> and set it:

   ```bash
   export FISH_API_KEY="your_api_key"
   ```

2. Create and publish the agent (run once). Already done: the agent is `f62d516181f441398afd86ea388f97a0`, so skip to step 3 with that id.

   ```bash
   node create-agent.mjs
   ```

3. Set the agent id it prints, and start the demo:

   ```bash
   export AGENT_ID="the agent_id it printed"
   node server.mjs
   ```

4. Open <http://localhost:3000>, click the launcher in the corner, allow the microphone, and talk.

Your API key stays in `server.mjs`: the page only receives a short-lived session token for each call. The terminal prints each `session_id`. To read a call's transcript back:

```bash
curl "https://api.fish.audio/v1/agent/sessions/SESSION_ID" --header "Authorization: Bearer $FISH_API_KEY"
```

To change the agent's personality, edit its prompt in the console at `https://fish.audio/app/agents/$AGENT_ID` and click **Publish**.
