import { Bot, CircleCheckBig } from "lucide-react";

function ModelCard({ name, company, status }) {
  return (
    <div
      className="
      group
      bg-white/5
      backdrop-blur-xl
      border border-white/10
      rounded-3xl
      p-6
      transition-all
      duration-300
      hover:border-blue-500
      hover:-translate-y-2
      hover:shadow-[0_0_35px_rgba(59,130,246,.35)]
    "
    >
      <div className="flex justify-between items-start">

        <div>

          <Bot className="text-blue-400 mb-4" size={38} />

          <h2 className="text-2xl font-bold">

            {name}

          </h2>

          <p className="text-gray-400 mt-1">

            {company}

          </p>

        </div>

        <CircleCheckBig
          className="text-green-400"
          size={24}
        />

      </div>

      <div className="mt-8">

        <span
          className="
          px-3
          py-1
          rounded-full
          bg-green-500/20
          text-green-400
          text-sm
        "
        >
          {status}
        </span>

      </div>
    </div>
  );
}

export default ModelCard;