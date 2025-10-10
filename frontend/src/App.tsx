import React, { useEffect, useRef, useState } from "react";
import { Sparkles, Loader2, RotateCcw } from "lucide-react";

type Tone = "adventure" | "mystery" | "comedy" | "fantasy";

interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}
interface GenerateData {
  text: string;
}

const API_URL = "http://localhost:3001/api";

export default function App() {
  const [judul, setJudul] = useState("");
  const [tone, setTone] = useState<Tone>("adventure");
  const [loading, setLoading] = useState(false);

  const [fullText, setFullText] = useState("");
  const [story, setStory] = useState("");
  const [error, setError] = useState("");

  const [generated, setGenerated] = useState(false);

  const typerTimer = useRef<number | null>(null);

  const clearTyper = () => {
    if (typerTimer.current) {
      window.clearInterval(typerTimer.current);
      typerTimer.current = null;
    }
  };

  useEffect(() => {
    clearTyper();
    if (!fullText) return;

    let i = 0;
    setStory("");
    const speed = 5;
    typerTimer.current = window.setInterval(() => {
      i++;
      setStory(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearTyper();
      }
    }, speed);
    return clearTyper;
  }, [fullText]);

  const resetAll = () => {
    clearTyper();
    setLoading(false);
    setError("");
    setFullText("");
    setStory("");
    setGenerated(false);
    setJudul("");
    setTone("adventure");
  };

  const generateStory = async () => {
    if (!judul.trim()) {
      setError("Masukkan Judul Cerita");
      return;
    }

    setLoading(true);
    setError("");
    setFullText("");
    setStory("");

    try {
      const response = await fetch(`${API_URL}/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({
          judul: judul,
          tone,
          targetWords: 500,
        }),
      });

      const data: ApiResponse<GenerateData> = await response.json();

      if (response.ok && data.success && data.data) {
        setGenerated(true);
        setFullText(data.data.text.trim());
      } else {
        setError(data.error || "Failed to generate story");
      }
    } catch {
      setError(
        "Failed to connect to server. Make sure the backend is running on port 3001."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <h1 className="text-4xl font-bold text-gray-800">
              AI Story Generator
            </h1>
          </div>
          <p className="text-gray-600">
            Buat cerita instan dengan kekuatan AI.
          </p>
        </div>

        <div className="relative bg-white rounded-2xl shadow-xl p-6 mb-6">
          {(story || judul || generated) && (
            <button
              onClick={resetAll}
              className="absolute top-4 right-4 cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
              disabled={loading}
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Judul
            </label>
            <div className="relative">
              <input
                type="text"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                placeholder="Contoh: Petualangan mencari kekuatan sihir"
                className={`w-full px-4 py-3 border rounded-lg outline-none transition ${
                  loading || generated
                    ? "bg-gray-100 text-gray-500 border-gray-200 cursor-not-allowed"
                    : "border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                }`}
                disabled={loading || generated}
              />
              {generated && (
                <div className="absolute inset-0 bg-white/40  rounded-lg cursor-not-allowed"></div>
              )}
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tone
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {(["adventure", "mystery", "comedy", "fantasy"] as Tone[]).map(
                (t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={`px-4 py-2 cursor-pointer rounded-lg font-medium transition-all ${
                      tone === t
                        ? "bg-blue-600 text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                    disabled={loading}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                )
              )}
            </div>
          </div>

          <button
            onClick={generateStory}
            disabled={loading || !judul.trim()}
            className="w-full bg-blue-600 text-white py-3 cursor-pointer rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Story...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Story
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {story && (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">
                {judul || "Your Story"}
              </h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {story}
              </p>
            </div>
          </div>
        )}

        {!story && !loading && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
            <p className="font-semibold mb-1">💡 Quick Start:</p>
            <p>
              Masukkan judul, pilih tone, lalu klik "Generate Story". gunakan
              tombol Reset untuk mengulang.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
