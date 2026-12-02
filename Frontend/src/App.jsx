
import { useState, useEffect } from "react";
import axios from "axios";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import { supabase } from "./services/supabase";
import ModelCard from "./components/ModelCard";
import HistoryPanel from "./components/HistoryPanel";
import MarkdownRenderer from "./components/MarkdownRenderer";

function App() {
  const [prompt, setPrompt] = useState("");

  const [selectedModels, setSelectedModels] = useState([
    "groq",
    "gemini",
    "huggingface"
  ]);

  const [responses, setResponses] = useState({});
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");
  const [summary, setSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const promptTemplates = [
    {
      title: "💻 Explain Code",
      prompt: "Explain this code step by step with examples."
    },
    {
      title: "🐞 Debug Code",
      prompt: "Find all bugs in this code and provide the corrected version."
    },
    {
      title: "✍️ Write Email",
      prompt: "Write a professional email about:"
    },
    {
      title: "📚 Summarize",
      prompt: "Summarize the following text in simple language:"
    },
    {
      title: "🎓 Exam Answer",
      prompt: "Write a detailed exam answer for:"
    },
    {
      title: "🌐 Translate",
      prompt: "Translate the following text into English:"
    },
    {
      title: "📝 Essay",
      prompt: "Write a well-structured essay on:"
    },
    {
      title: "⚛️ React Help",
      prompt: "Explain this React concept with examples:"
    }
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      window.location.href = "/";
    } catch (error) {
      alert(error.message);
    }
  };

  // Fetch chat history from Supabase
  const fetchHistory = async () => {
    const user = auth.currentUser;

    if (!user) return;

    const { data, error } = await supabase
      .from("chat_history")
      .select("*")
      .eq("user_id", user.uid)
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    const chats = data.map((chat) => ({
      id: chat.id,
      prompt: chat.prompt,
      responses: chat.responses,
      summary: chat.summary,
      time: new Date(chat.created_at).toLocaleString()
    }));

    setHistory(chats);
  };
// Fetch chat history when the component loads
useEffect(() => {
  const loadHistory = async () => {
    await fetchHistory();
  };

  loadHistory();
}, []);
  // Apply a selected prompt template
  const applyTemplate = (template) => {
    if (prompt.trim() === "") {
      setPrompt(template);
    } else {
      setPrompt(prompt + "\n\n" + template);
    }
  };

  const toggleModel = (model) => {
    if (selectedModels.includes(model)) {
      setSelectedModels(
        selectedModels.filter((m) => m !== model)
      );
    } else {
      setSelectedModels([...selectedModels, model]);
    }
  };

  const compareAI = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt.");
      return;
    }

    if (selectedModels.length === 0) {
      alert("Please select at least one AI model.");
      return;
    }

    setLoading(true);
    setSummary("");

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/compare",
        {
          prompt,
          models: selectedModels
        }
      );

      setResponses(res.data);

      const user = auth.currentUser;

      if (!user) {
        alert("Please login first.");
        return;
      }

      const { error } = await supabase
        .from("chat_history")
        .insert({
          user_id: user.uid,
          prompt: prompt,
          responses: res.data,
          summary: null
        });

      if (error) {
        console.log(error);
        alert(error.message);
      }

      fetchHistory();

    } catch (err) {
      console.error(err);
      alert("Backend connection failed.");
    }

    setLoading(false);
  };

  const copyResponse = async (text, model) => {
    await navigator.clipboard.writeText(text);

    setCopied(model);

    setTimeout(() => {
      setCopied("");
    }, 2000);
  };

  const shareResponse = async (text) => {
    if (!text) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "AI Comparator",
          text: text
        });
      } catch (error) {
        console.log(error);
      }
    } else {
      await navigator.clipboard.writeText(text);

      alert(
        "Sharing isn't supported on this device.\nResponse copied to clipboard instead."
      );
    }
  };

  const loadHistory = (chat) => {
    setPrompt(chat.prompt);
    setResponses(chat.responses);
    setSummary(chat.summary || "");
  };

  const summarizeResponses = async () => {
    if (Object.keys(responses).length === 0) {
      alert("Compare AI first.");
      return;
    }

    setSummaryLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/summarize",
        {
          groq: responses.groq?.response || "",
          gemini: responses.gemini?.response || "",
          huggingface: responses.huggingface?.response || ""
        }
      );

      setSummary(res.data.summary);

      if (history.length > 0) {
        await supabase
          .from("chat_history")
          .update({
            summary: res.data.summary
          })
          .eq("id", history[0].id);
      }

      fetchHistory();

    } catch (err) {
      console.error(err);
      alert("Summary failed.");
    }

    setSummaryLoading(false);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">

      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-600 opacity-20 blur-[140px]"></div>

      <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-purple-600 opacity-20 blur-[160px]"></div>

      <nav className="relative z-10 flex items-center justify-between border-b border-white/10 px-10 py-6 backdrop-blur-xl">

        <h1 className="text-3xl font-bold tracking-wide">
          🤖 VERSUS AI
        </h1>

        <div className="flex items-center gap-4">

          <button
            onClick={() => setShowHistory(true)}
            className="rounded-xl bg-white/10 px-5 py-2 hover:bg-white/20 transition"
          >
            📜 History
          </button>

          <button
            onClick={handleLogout}
            className="rounded-xl bg-red-600 px-5 py-2 hover:bg-red-700 transition"
          >
            🚪 Logout
          </button>

        </div>

      </nav>

      <main className="relative z-10 flex gap-8 py-16 px-6">

        <div className="flex-1">

          <div className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-10 shadow-2xl">

            <h2 className="text-center text-5xl font-extrabold">
              Compare Multiple AI Models
            </h2>

            <p className="mt-5 text-center text-gray-400">
              One Prompt. Multiple AI Models.
            </p>

            <div className="mt-8">

              <h3 className="text-xl font-bold mb-4">
                🚀 Prompt Templates
              </h3>

              <div className="flex flex-wrap gap-3">

                {promptTemplates.map((item) => (
                  <button
                    key={item.title}
                    onClick={() => applyTemplate(item.prompt)}
                    className="rounded-xl bg-indigo-600 px-4 py-2 hover:bg-indigo-700 transition"
                  >
                    {item.title}
                  </button>
                ))}

              </div>

            </div>

            <div className="mt-4 flex justify-end">

              <button
                onClick={() => setPrompt("")}
                className="rounded-lg bg-red-600 px-4 py-2 hover:bg-red-700 transition"
              >
                🗑 Clear Prompt
              </button>

            </div>

            <div className="mt-3">

              <button
                onClick={() => {
                  const random =
                    promptTemplates[
                      Math.floor(
                        Math.random() * promptTemplates.length
                      )
                    ];

                  setPrompt(random.prompt);
                }}
                className="rounded-lg bg-green-600 px-4 py-2 hover:bg-green-700 transition"
              >
                🎲 Random Template
              </button>

            </div>

            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask anything..."
              className="mt-10 h-48 w-full rounded-2xl border border-white/10 bg-slate-950/70 p-6 outline-none focus:border-blue-500"
            />

            <div className="mt-10">

              <h2 className="text-3xl font-bold">
                Choose AI Models
              </h2>

              <div className="grid gap-6 mt-8 md:grid-cols-3">

                <div
                  onClick={() => toggleModel("groq")}
                  className="cursor-pointer"
                >
                  <ModelCard
                    name="Groq"
                    company="Groq"
                    status={
                      selectedModels.includes("groq")
                        ? "Selected"
                        : "Not Selected"
                    }
                  />
                </div>

                <div
                  onClick={() => toggleModel("gemini")}
                  className="cursor-pointer"
                >
                  <ModelCard
                    name="Gemini"
                    company="Google"
                    status={
                      selectedModels.includes("gemini")
                        ? "Selected"
                        : "Not Selected"
                    }
                  />
                </div>

                <div
                  onClick={() => toggleModel("huggingface")}
                  className="cursor-pointer"
                >
                  <ModelCard
                    name="Hugging Face"
                    company="Open Source"
                    status={
                      selectedModels.includes("huggingface")
                        ? "Selected"
                        : "Not Selected"
                    }
                  />
                </div>

              </div>

            </div>

            <div className="mt-10 flex justify-center">

              <button
                onClick={compareAI}
                disabled={loading || selectedModels.length === 0}
                className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-12 py-5 font-semibold hover:scale-105 transition disabled:opacity-50"
              >
                {loading ? "Comparing..." : "🚀 Compare AI"}
              </button>

            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-3">

              {Object.entries(responses).map(([model, data]) => (
                <div
                  key={model}
                  className="rounded-3xl bg-white/5 border border-white/10 p-6"
                >

                  <div className="flex justify-between items-center">

                    <h2 className="text-xl font-bold capitalize">
                      {model}
                    </h2>

                    <button
                      onClick={() => copyResponse(data.response, model)}
                      className="text-sm px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 transition"
                    >
                      {copied === model ? "Copied!" : "Copy"}
                    </button>

                    <button
                      onClick={() => shareResponse(data.response)}
                      className="ml-2 text-sm px-3 py-1 rounded-lg bg-green-600 hover:bg-green-700 transition"
                    >
                      Share
                    </button>

                  </div>

                  <p className="text-green-400 mt-3">
                    ⏱ {data.time} sec
                  </p>

                  <div className="mt-6 text-gray-300 overflow-x-auto">
                    <MarkdownRenderer text={data.response} />
                  </div>

                </div>
              ))}

            </div>

            {Object.keys(responses).length > 0 && (
              <div className="mt-10 flex justify-center">

                <button
                  onClick={summarizeResponses}
                  disabled={summaryLoading}
                  className="rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 px-10 py-4 font-semibold hover:scale-105 transition disabled:opacity-50"
                >
                  {summaryLoading
                    ? "Summarizing..."
                    : "🧠 Summarize Responses"}
                </button>

              </div>
            )}

            {summary && (
              <div className="mt-12 rounded-3xl bg-white/5 border border-white/10 p-8">

                <div className="flex justify-between items-center">

                  <h2 className="text-3xl font-bold">
                    🧠 Final Summary
                  </h2>

                  <button
                    onClick={() => copyResponse(summary, "summary")}
                    className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700 transition"
                  >
                    {copied === "summary" ? "Copied!" : "Copy"}
                  </button>

                </div>

                <div className="mt-8 text-gray-300 overflow-x-auto">
                  <MarkdownRenderer text={summary} />
                </div>

              </div>
            )}

          </div>

        </div>

      </main>

      {showHistory && (
        <HistoryPanel
          history={history}
          close={() => setShowHistory(false)}
          loadHistory={loadHistory}
        />
      )}

    </div>
  );
}

export default App;
