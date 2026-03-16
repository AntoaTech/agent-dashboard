import { useState } from "react";
import "./App.css";

type Agent = {
  id: number;
  name: string;
  description: string;
  language: "English" | "German";
  tone: "Friendly" | "Formal" | "Playful";
};

function App() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState<Agent["language"]>("English");
  const [tone, setTone] = useState<Agent["tone"]>("Friendly");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!name.trim() || !description.trim()) {
      return;
    }

    const newAgent: Agent = {
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
      language,
      tone,
    };

    setAgents((prev) => [newAgent, ...prev]);

    setName("");
    setDescription("");
    setLanguage("English");
    setTone("Friendly");
  };

  const handleDelete = (id: number) => {
    setAgents((prev) => prev.filter((agent) => agent.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Agent Configuration Dashboard</h1>
        <p>
          Define and manage AI agents for different customer use cases.
        </p>
      </header>

      <main className="app-main">
        <section className="panel">
          <h2>Create new agent</h2>
          <form onSubmit={handleSubmit} className="agent-form">
            <label>
              Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. DACH Support Agent"
              />
            </label>

            <label>
              Description / use case
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Handles German and English support for enterprise customers."
              />
            </label>

            <div className="form-row">
              <label>
                Language
                <select
                  value={language}
                  onChange={(e) =>
                    setLanguage(e.target.value as Agent["language"])
                  }
                >
                  <option value="English">English</option>
                  <option value="German">German</option>
                </select>
              </label>

              <label>
                Tone
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as Agent["tone"])}
                >
                  <option value="Friendly">Friendly</option>
                  <option value="Formal">Formal</option>
                  <option value="Playful">Playful</option>
                </select>
              </label>
            </div>

            <button type="submit">Save agent</button>
          </form>
        </section>

        <section className="panel">
          <h2>Saved agents</h2>
          {agents.length === 0 ? (
            <p>No agents yet. Create your first one above.</p>
          ) : (
            <ul className="agent-list">
              {agents.map((agent) => (
                <li key={agent.id} className="agent-card">
                  <div className="agent-card-header">
                    <h3>{agent.name}</h3>
                    <span>
                      {agent.language} · {agent.tone}
                    </span>
                  </div>
                  <p>{agent.description}</p>
                  <button onClick={() => handleDelete(agent.id)}>
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
