import { useState } from "react";
import OpenAI from "openai";

function AIPosts() {

  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");

  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
  });

  const generatePost = async () => {

    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",

      messages: [
        {
          role: "user",
          content: `Create a social media marketing post for: ${prompt}`
        }
      ],
    });

    setResult(response.choices[0].message.content);

  };

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-4xl font-bold mb-6">
        AI Social Media Posts
      </h1>

      <p className="text-gray-400 mb-10">
        Generate engaging social media content for any business.
      </p>

      <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800">

        <textarea
          placeholder="Enter your business details or content idea..."
          rows="6"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full p-4 rounded-lg bg-black border border-gray-700 mb-6"
        ></textarea>

        <button
          onClick={generatePost}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
        >
          Generate AI Post
        </button>

        {result && (
          <div className="mt-8 bg-black p-6 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4">
              AI Generated Content
            </h2>

            <p className="text-gray-300 whitespace-pre-line">
              {result}
            </p>
          </div>
        )}

      </div>

    </div>
  );
}

export default AIPosts;