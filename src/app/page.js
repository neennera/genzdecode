"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    gender: "",
    age: "",
    frequency: "",
    channels: [],
    priorities: { review: "", screen: "", price: "", atmosphere: "" },
    indieExperience: "",
    newsChannels: [],
    notInterested: [],
    movieRatings: { a: 0, b: 0, c: 0, d: 0, e: 0 },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Random result from 1-5
    const randomResult = Math.floor(Math.random() * 5) + 1;
    router.push(`/result/${randomResult}`);
  };

  const handleCheckbox = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((v) => v !== value)
        : [...prev[field], value],
    }));
  };

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{
        background:
          "linear-gradient(to bottom right, #faf5ff, #fce7f3, #dbeafe)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="text-6xl mb-2">🎬</div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            แบบสำรวจคอหนัง
          </h1>
          <p className="text-lg text-gray-600">
            ตอบคำถามเพื่อค้นหาว่าคุณเป็นคอหนังประเภทไหน
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Basic Info */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-purple-200">
            <h2 className="text-2xl font-bold text-purple-700 mb-6 flex items-center">
              <span className="text-3xl mr-3">👤</span>
              ข้อมูลพื้นฐาน
            </h2>

            {/* Question 1: Gender */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                1. เพศ
              </label>
              <div className="flex flex-wrap gap-3">
                {["ชาย", "หญิง", "ไม่ระบุ/อื่น ๆ"].map((option) => (
                  <label
                    key={option}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={option}
                      onChange={(e) =>
                        setFormData({ ...formData, gender: e.target.value })
                      }
                      className="w-5 h-5 text-purple-600 mr-2"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 2: Age */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                2. อายุ
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  "ต่ำกว่า 16",
                  "16–18",
                  "19–22",
                  "23–26",
                  "27–30",
                  "31–40",
                  "41+",
                ].map((option) => (
                  <label
                    key={option}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="age"
                      value={option}
                      onChange={(e) =>
                        setFormData({ ...formData, age: e.target.value })
                      }
                      className="w-5 h-5 text-purple-600 mr-2"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Movie Watching Behavior */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-pink-200">
            <h2 className="text-2xl font-bold text-pink-700 mb-6 flex items-center">
              <span className="text-3xl mr-3">🍿</span>
              พฤติกรรมการดูหนัง
            </h2>

            {/* Question 3: Frequency */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                3. ปกติคุณดูหนังบ่อยแค่ไหน?
              </label>
              <div className="flex flex-col gap-2">
                {[
                  "ทุกสัปดาห์",
                  "2–3 สัปดาห์/เดือน",
                  "เดือนละครั้ง",
                  "น้อยกว่าเดือนละครั้ง",
                ].map((option) => (
                  <label
                    key={option}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="frequency"
                      value={option}
                      onChange={(e) =>
                        setFormData({ ...formData, frequency: e.target.value })
                      }
                      className="w-5 h-5 text-pink-600 mr-2"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 4: Channels */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                4. ช่องทางที่คุณดูหนังบ่อยที่สุด (เลือกได้มากกว่า 1)
              </label>
              <div className="flex flex-col gap-2">
                {[
                  "โรงหนัง",
                  "สตรีมมิง (Netflix/Prime)",
                  "แพลตฟอร์มฟรี/แชร์",
                  "งานเทศกาลหนัง",
                  "ดูกับเพื่อนที่บ้าน",
                ].map((option) => (
                  <label
                    key={option}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.channels.includes(option)}
                      onChange={() => handleCheckbox("channels", option)}
                      className="w-5 h-5 text-pink-600 mr-2 rounded"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 5: Priorities */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                5. เวลาจะเลือกไปดู หนังอมตะ คุณให้ความสำคัญกับอะไร? (จัดลำดับ
                1–4)
              </label>
              <div className="space-y-3">
                {[
                  { key: "review", label: "การรีวิวจากคนที่ชื่นชอบหนัง" },
                  { key: "screen", label: "การได้ดูบนจอใหญ่ / เสียงดี" },
                  { key: "price", label: "ค่าตั๋ว/โปรโมชั่น" },
                  { key: "atmosphere", label: "บรรยากาศ/คอมมูนิตี้ของโรงหนัง" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center gap-3">
                    <select
                      value={formData.priorities[item.key]}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          priorities: {
                            ...formData.priorities,
                            [item.key]: e.target.value,
                          },
                        })
                      }
                      className="w-20 p-2 border-2 border-gray-300 text-black rounded-lg"
                    >
                      <option value="">-</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                    <span className="text-gray-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Question 6: Indie Experience */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                6. คุณเคยไปดูหนังในโรงหนังอินดี้ (indie) มาก่อนหรือไม่?
              </label>
              <div className="flex flex-col gap-2">
                {["เคย", "ไม่เคย แต่สนใจ", "ไม่สนใจ"].map((option) => (
                  <label
                    key={option}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="indieExperience"
                      value={option}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          indieExperience: e.target.value,
                        })
                      }
                      className="w-5 h-5 text-pink-600 mr-2"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 7: News Channels */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                7. คุณติดตามข่าวสารหนังผ่านช่องทางใด (เลือกได้หลายข้อ)
              </label>
              <div className="flex flex-col gap-2">
                {[
                  "Facebook/เพจ",
                  "Instagram",
                  "TikTok",
                  "LINE",
                  "กลุ่ม/ชุมชนออนไลน์",
                  "เพื่อนแนะนำ",
                ].map((option) => (
                  <label
                    key={option}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.newsChannels.includes(option)}
                      onChange={() => handleCheckbox("newsChannels", option)}
                      className="w-5 h-5 text-pink-600 mr-2 rounded"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 8: Not Interested Reasons */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                8. สาเหตุที่ไม่สนใจหนังเรื่องใดเรื่องหนึ่ง (เลือกได้หลายข้อ)
              </label>
              <div className="flex flex-col gap-2">
                {[
                  "เนื้อหาไม่ตรงใจ",
                  "เก่าเกินไป",
                  "ไม่คุ้นกับผู้กำกับ/นักแสดง",
                  "เวลา/ค่าเดินทางไม่สะดวก",
                  "ราคาไม่คุ้ม",
                  "อื่น ๆ",
                ].map((option) => (
                  <label
                    key={option}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.notInterested.includes(option)}
                      onChange={() => handleCheckbox("notInterested", option)}
                      className="w-5 h-5 text-pink-600 mr-2 rounded"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Question 9: Movie Ratings */}
            <div className="mb-6">
              <label className="block text-lg font-semibold text-gray-700 mb-3">
                9. โปรดให้คะแนนความสนใจที่จะไปดู (0 = ไม่สนใจเลย, 5 = สนใจมาก)
              </label>
              <div className="space-y-4">
                {[
                  { key: "a", name: "ไททานิก" },
                  { key: "b", name: "รักแห่งสยาม" },
                  { key: "c", name: "แม่นาค" },
                  { key: "d", name: "คมแฝก" },
                  { key: "e", name: "โหมโรง" },
                ].map((movie) => (
                  <div key={movie.key}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 font-medium">
                        {movie.name}
                      </span>
                      <span className="text-pink-600 font-bold">
                        {formData.movieRatings[movie.key]}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="5"
                      value={formData.movieRatings[movie.key]}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          movieRatings: {
                            ...formData.movieRatings,
                            [movie.key]: parseInt(e.target.value),
                          },
                        })
                      }
                      className="w-full h-3 bg-pink-200 rounded-lg appearance-none cursor-pointer accent-pink-600"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>0</span>
                      <span>1</span>
                      <span>2</span>
                      <span>3</span>
                      <span>4</span>
                      <span>5</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              style={{
                background: "linear-gradient(to right, #a855f7, #ec4899)",
              }}
            >
              ส่งคำตอบและดูผลลัพธ์ 🎯
            </button>
          </div>
        </form>

        {/* Dashboard Link */}
        <div className="text-center mt-8">
          <a
            href="/dashboard"
            className="text-gray-600 hover:text-purple-600 underline"
          >
            ดู Dashboard (สำหรับแอดมิน)
          </a>
        </div>
      </div>
    </div>
  );
}
