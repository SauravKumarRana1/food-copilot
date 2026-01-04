"use client";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const fakeAnswers = [
  "🍎 Eat light food like banana or apple.",
  "🥗 Avoid oily and spicy food today.",
  "🍚 Rice and curd are gut friendly.",
  "🍵 Warm water helps stomach pain.",
  "⚠️ Consult doctor if pain continues.",
];

const products = [
  "Maggi Noodles",
  "Lay's Chips",
  "Oreo Biscuits",
  "Parle-G",
  "Kurkure",
];

export default function Home() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "👋 Hi! I’m your AI Food & Health Copilot. Ask me about food safety, stomach pain, ingredients, or healthy options.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showKnowUs, setShowKnowUs] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // ✅ BACKEND CONNECTED
  async function sendMessage() {
    if (!input.trim()) return;

    setMessages((p) => [...p, { role: "user", content: input }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      setMessages((p) => [
        ...p,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setMessages((p) => [
        ...p,
        { role: "assistant", content: "❌ Backend error" },
      ]);
    }

    setLoading(false);
  }

  function newChat() {
    setMessages([
      {
        role: "assistant",
        content:
          "👋 New chat started. Ask me about food, health, or ingredients.",
      },
    ]);
  }

  // 🎤 VOICE SAME
  function startVoice() {
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SR) return alert("Voice not supported");

    const rec = new SR();
    rec.lang = "en-US";
    rec.start();
    rec.onresult = (e: any) =>
      setInput(e.results[0][0].transcript);
  }

  // 📷 CAMERA SCAN SAME (MOCK)
  function scanProduct() {
    const p = products[Math.floor(Math.random() * products.length)];

    setMessages((prev) => [
      ...prev,
      { role: "user", content: `📷 Scan product `},
    ]);

    setLoading(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `🏷️ Product detected: ${p}⚠️ Processed food – avoid daily consumption🔗 https://www.google.com/search?q=${encodeURIComponent(p)}`,
        },
      ]);
      setLoading(false);
    }, 1000);
  }

  return (
    <div className="app">
      {sidebarOpen && (
        <div className="overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h2>🍔 Food Copilot</h2>
        <button className="primary" onClick={newChat}>
          ➕ New Chat
        </button>
        <button onClick={() => setShowKnowUs(true)}>👤 Know Us</button>
        <button onClick={scanProduct}>📷 Scan Food Label</button>
      </aside>

      <main className="chat">
        <div className="mobile-header">
          <button onClick={() => setSidebarOpen(true)}>☰</button>
          <span>AI Food Copilot</span>
        </div>

        <div className="chat-window">
          {messages.map((m, i) => (
            <div
              key={i}
              className={m.role === "user" ? "user-msg" : "ai-msg"}
            >
              {m.content}
            </div>
          ))}
          {loading && <div className="ai-msg">🤖 AI is thinking…</div>}
          <div ref={endRef} />
        </div>
        <div className="chat-input sticky">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about food, stomach pain, ingredients…"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage}>➤</button>
          <button onClick={startVoice}>🎤</button>
        </div>
      </main>

      {showKnowUs && (
        <div className="knowus">
          <h3>👋 About This Project</h3>
          <p>AI Food & Health Copilot for safer food choices.</p>
          <button onClick={() => setShowKnowUs(false)}>Close</button>
        </div>
      )}
    </div>
  );
}