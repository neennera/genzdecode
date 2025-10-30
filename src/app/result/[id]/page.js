"use client";
import { useParams, useRouter } from "next/navigation";
import { useRef } from "react";
import html2canvas from "html2canvas-pro";

const personas = {
  1: {
    name: "The Classic Seeker",
    emoji: "🎭",
    slogan: "เก็บทุกฉาก คลาสสิคไม่พลาด",
    description:
      "คุณชอบหนังที่มีเรื่องราวยาวนานและได้รับการยกย่อง — ชอบบรรยากาศการดูบนจอใหญ่และชอบพูดคุยหลังจบ",
    gradient: "linear-gradient(to right, #fbbf24, #f97316)",
    bgGradient: "linear-gradient(to bottom right, #fffbeb, #ffedd5)",
    borderColor: "#fcd34d",
  },
  2: {
    name: "The Social Viewer",
    emoji: "🎉",
    slogan: "ไปเพราะบรรยากาศ ไปเพราะเพื่อน",
    description:
      "คุณชอบกิจกรรมพิเศษและการดูร่วมกับกลุ่มเพื่อน — โปรโมชัน/กิจกรรมจะจูงใจให้มา",
    gradient: "linear-gradient(to right, #f472b6, #f43f5e)",
    bgGradient: "linear-gradient(to bottom right, #fdf2f8, #ffe4e6)",
    borderColor: "#f9a8d4",
  },
  3: {
    name: "The Trend Tester",
    emoji: "📱",
    slogan: "ตามเทรนด์ ดูตามคอนเทนต์",
    description:
      "เลือกดูจากรีวิว/คอนเทนต์โซเชียล — ถ้ามีคลิปหรือรีวิวแรง คุณมาแน่นอน",
    gradient: "linear-gradient(to right, #a855f7, #8b5cf6)",
    bgGradient: "linear-gradient(to bottom right, #faf5ff, #f5f3ff)",
    borderColor: "#c084fc",
  },
  4: {
    name: "The Purist",
    emoji: "🎨",
    slogan: "เพื่อศิลป์ เพื่อการรับรู้",
    description:
      "ชื่นชอบหนังทดลองหรืออาร์ต ดูเพื่อประสบการณ์และความหมายของงานศิลป์",
    gradient: "linear-gradient(to right, #2dd4bf, #06b6d4)",
    bgGradient: "linear-gradient(to bottom right, #f0fdfa, #ecfeff)",
    borderColor: "#5eead4",
  },
  5: {
    name: "The Budget Planner",
    emoji: "💰",
    slogan: "จ่ายเป็นเหตุผล ดูเป็นแผน",
    description:
      "ให้ความสำคัญกับราคาและความคุ้มค่า — โปรโมชั่น/ราคานักศึกษาทำให้ตัดสินใจง่ายขึ้น",
    gradient: "linear-gradient(to right, #4ade80, #10b981)",
    bgGradient: "linear-gradient(to bottom right, #f0fdf4, #d1fae5)",
    borderColor: "#86efac",
  },
};

export default function ResultPage() {
  const params = useParams();
  const router = useRouter();
  const resultRef = useRef(null);
  const id = params.id;
  const persona = personas[id] || personas[1];

  const handleShare = async () => {
    if (resultRef.current) {
      try {
        const canvas = await html2canvas(resultRef.current, {
          backgroundColor: null,
          scale: 2,
        });

        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.download = `movie-persona-${persona.name}.png`;
          link.href = url;
          link.click();
        });
      } catch (error) {
        console.error("Error generating image:", error);
      }
    }
  };

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: persona.bgGradient }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-6xl opacity-20 animate-bounce">
          ✨
        </div>
        <div className="absolute top-20 right-20 text-6xl opacity-20 animate-pulse">
          🎬
        </div>
        <div className="absolute bottom-20 left-20 text-6xl opacity-20 animate-bounce">
          🍿
        </div>
        <div className="absolute bottom-10 right-10 text-6xl opacity-20 animate-pulse">
          ⭐
        </div>

        {/* Result Card */}
        <div
          ref={resultRef}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-4 relative overflow-hidden"
          style={{ borderColor: persona.borderColor }}
        >
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
            <div className="text-9xl">{persona.emoji}</div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="text-8xl mb-4">{persona.emoji}</div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                คุณเป็นคอหนังประเภท
              </h1>
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{
                  background: persona.gradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {persona.name}
              </h2>
            </div>

            {/* Slogan */}
            <div
              className="text-white rounded-2xl p-6 mb-6 text-center"
              style={{ background: persona.gradient }}
            >
              <p className="text-xl md:text-2xl font-bold">
                &quot;{persona.slogan}&quot;
              </p>
            </div>

            {/* Description */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                {persona.description}
              </p>
            </div>

            {/* Decorative Stars */}
            <div className="flex justify-center gap-4 mb-8">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl">
                  ⭐
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleShare}
            className="text-white text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
            style={{ background: persona.gradient }}
          >
            <span>📸</span>
            <span>บันทึกและแชร์ผลลัพธ์</span>
          </button>

          <button
            onClick={() => router.push("/")}
            className="bg-white text-gray-700 text-lg font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-2 border-gray-300"
          >
            ทำแบบสอบถามอีกครั้ง
          </button>
        </div>

        {/* Social Share Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            แชร์ผลลัพธ์ของคุณไปยังโซเชียลมีเดีย! 📱
          </p>
        </div>
      </div>
    </div>
  );
}
