"use client";
import { useState } from "react";
import Link from "next/link";

// Mock data
const surveyData = {
  totalResponses: 200,
  demographics: {
    age: {
      "ต่ำกว่า 16": 8,
      "16–18": 15,
      "19–22": 58,
      "23–26": 42,
      "27–30": 28,
      "31–40": 18,
      "41+": 12,
    },
    gender: {
      ชาย: 45,
      หญิง: 52,
      "ไม่ระบุ/อื่น ๆ": 3,
    },
  },
  indieExperience: {
    เคย: 46,
    "ไม่เคย แต่สนใจ": 38,
    ไม่สนใจ: 16,
  },
  topChannels: [
    { name: "Instagram", percent: 78 },
    { name: "TikTok", percent: 62 },
    { name: "Facebook/เพจ", percent: 45 },
    { name: "เพื่อนแนะนำ", percent: 38 },
    { name: "กลุ่ม/ชุมชนออนไลน์", percent: 25 },
  ],
  movieRatings: [
    { name: "ไททานิก", score: 3.8, color: "bg-green-500" },
    { name: "แม่นาค", score: 3.2, color: "bg-blue-500" },
    { name: "รักแห่งสยาม", score: 2.9, color: "bg-yellow-500" },
    { name: "คมแฝก", score: 2.5, color: "bg-orange-500" },
    { name: "โหมโรง", score: 1.9, color: "bg-red-500" },
  ],
  watchingFrequency: {
    ทุกสัปดาห์: 18,
    "2–3 สัปดาห์/เดือน": 35,
    เดือนละครั้ง: 42,
    น้อยกว่าเดือนละครั้ง: 25,
  },
  notInterestedReasons: [
    { reason: "เนื้อหาไม่ตรงใจ", percent: 52 },
    { reason: "ราคาไม่คุ้ม", percent: 38 },
    { reason: "เวลา/ค่าเดินทางไม่สะดวก", percent: 35 },
    { reason: "เก่าเกินไป", percent: 28 },
    { reason: "ไม่คุ้นกับผู้กำกับ/นักแสดง", percent: 22 },
  ],
};

const socialMediaData = {
  campaigns: [
    {
      name: "โปรแกรมฉายหนังอมตะ — ไททานิก คืนพิเศษ + Q&A",
      reach: 48500,
      impressions: 72100,
      clicks: 2850,
      ctr: 3.95,
      likes: 5200,
      shares: 1120,
      comments: 410,
      saves: 980,
    },
    {
      name: "เทศกาลหนังคลาสสิค - สัปดาห์พิเศษ",
      reach: 35200,
      impressions: 52800,
      clicks: 1890,
      ctr: 3.58,
      likes: 3850,
      shares: 720,
      comments: 285,
      saves: 640,
    },
  ],
  sentiment: {
    positive: 68,
    neutral: 20,
    negative: 12,
  },
  sentimentExamples: {
    positive: ["ว้าว จัด Q&A ด้วยดีเลย", "ราคานักศึกษาน่าสน", "อยากไปมากเลย!"],
    neutral: ["มีรอบกี่โมงครับ", "สนใจแต่วันไม่ว่าง", "ที่จอดรถมีไหม"],
    negative: ["ราคาแพงไป", "สถานที่ไกล", "เวลาไม่สะดวก"],
  },
  engagementByAge: [
    { age: "16–18", percent: 12 },
    { age: "19–22", percent: 44 },
    { age: "23–26", percent: 28 },
    { age: "27–30+", percent: 16 },
  ],
  abTest: [
    {
      name: "Creative A (โปสเตอร์ + CTA)",
      reach: 30000,
      ctr: 4.3,
      type: "image",
    },
    {
      name: "Creative B (คลิป 15s รีวิว)",
      reach: 45000,
      ctr: 3.2,
      type: "video",
    },
  ],
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("survey");

  return (
    <div
      className="min-h-screen text-black py-8 px-4"
      style={{
        background:
          "linear-gradient(to bottom right, #eef2ff, #faf5ff, #fce7f3)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8 border-4 border-indigo-200">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                📊 Dashboard - ข้อมูลวิเคราะห์
              </h1>
              <p className="text-gray-600">
                ข้อมูลจากแบบสอบถามและโซเชียลมีเดีย (Mock Data)
              </p>
            </div>
            <Link
              href="/"
              className="text-white font-bold py-3 px-6 rounded-full hover:shadow-lg transition-all"
              style={{
                background: "linear-gradient(to right, #6366f1, #a855f7)",
              }}
            >
              กลับหน้าแรก
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-3xl shadow-lg p-2 mb-8 flex gap-2">
          <button
            onClick={() => setActiveTab("survey")}
            className={`flex-1 py-3 px-6 rounded-2xl font-bold transition-all ${
              activeTab === "survey"
                ? "text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            style={
              activeTab === "survey"
                ? { background: "linear-gradient(to right, #6366f1, #a855f7)" }
                : {}
            }
          >
            📝 ข้อมูลแบบสอบถาม
          </button>
          <button
            onClick={() => setActiveTab("social")}
            className={`flex-1 py-3 px-6 rounded-2xl font-bold transition-all ${
              activeTab === "social"
                ? "text-white shadow-lg"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            style={
              activeTab === "social"
                ? { background: "linear-gradient(to right, #6366f1, #a855f7)" }
                : {}
            }
          >
            📱 ข้อมูลโซเชียลมีเดีย
          </button>
        </div>

        {/* Survey Data Tab */}
        {activeTab === "survey" && (
          <div className="space-y-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
                <div className="text-3xl mb-2">👥</div>
                <div className="text-gray-600 text-sm">จำนวนผู้ตอบ</div>
                <div className="text-3xl font-bold text-blue-600">
                  {surveyData.totalResponses}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
                <div className="text-3xl mb-2">🎯</div>
                <div className="text-gray-600 text-sm">อายุกลุ่มเป้าหมาย</div>
                <div className="text-3xl font-bold text-purple-600">19–26</div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-pink-500">
                <div className="text-3xl mb-2">🎬</div>
                <div className="text-gray-600 text-sm">เคยไปโรงหนังอินดี้</div>
                <div className="text-3xl font-bold text-pink-600">
                  {surveyData.indieExperience["เคย"]}%
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-500">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-gray-600 text-sm">หนังยอดนิยม</div>
                <div className="text-3xl font-bold text-green-600">ไททานิก</div>
              </div>
            </div>

            {/* Movie Ratings */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-purple-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>🎥</span>
                <span>คะแนนเฉลี่ยความสนใจของหนัง (0-5)</span>
              </h2>
              <div className="space-y-4">
                {surveyData.movieRatings.map((movie, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">
                        {movie.name}
                      </span>
                      <span className="font-bold text-gray-900">
                        {movie.score}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className={`${movie.color} h-4 rounded-full transition-all`}
                        style={{ width: `${(movie.score / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Channels */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-blue-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>📢</span>
                <span>Top 5 ช่องทางติดตามข่าวหนัง</span>
              </h2>
              <div className="space-y-4">
                {surveyData.topChannels.map((channel, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">
                        {index + 1}. {channel.name}
                      </span>
                      <span className="font-bold text-blue-600">
                        {channel.percent}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-blue-500 h-3 rounded-full transition-all"
                        style={{ width: `${channel.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Demographics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Age Distribution */}
              <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-pink-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <span>👤</span>
                  <span>การแบ่งตามอายุ</span>
                </h2>
                <div className="space-y-3">
                  {Object.entries(surveyData.demographics.age).map(
                    ([age, value]) => (
                      <div
                        key={age}
                        className="flex justify-between items-center"
                      >
                        <span className="text-gray-700">{age}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-pink-500 h-2 rounded-full"
                              style={{
                                width: `${
                                  (value / surveyData.totalResponses) * 100
                                }%`,
                              }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-600 w-12 text-right">
                            {Math.round(
                              (value / surveyData.totalResponses) * 100
                            )}
                            %
                          </span>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Not Interested Reasons */}
              <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-orange-200">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <span>❌</span>
                  <span>สาเหตุที่ไม่สนใจ</span>
                </h2>
                <div className="space-y-3">
                  {surveyData.notInterestedReasons.map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-700 text-sm">
                          {item.reason}
                        </span>
                        <span className="text-sm font-bold text-orange-600">
                          {item.percent}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-orange-500 h-2 rounded-full"
                          style={{ width: `${item.percent}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Insights */}
            <div
              className="rounded-3xl shadow-lg p-8 text-white"
              style={{
                background: "linear-gradient(to right, #6366f1, #a855f7)",
              }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span>💡</span>
                <span>ข้อสรุปและคำแนะนำ</span>
              </h2>
              <div className="space-y-4 text-white/90">
                <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                  <p className="font-semibold mb-2">
                    ✅ ไททานิก - คะแนนสูงสุด (3.8)
                  </p>
                  <p>
                    แนะนำเพิ่มรอบและทำโปรโมชั่น targeted ให้กลุ่ม 19–22
                    ที่มีจำนวนมากที่สุด
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                  <p className="font-semibold mb-2">
                    ⚠️ โหมโรง - สนใจต่ำที่สุด (1.9)
                  </p>
                  <p>
                    เนื้อหาไม่เกี่ยวข้องกับ Gen Z → ควรมีกิจกรรมเสริม เช่น Q&A
                    หรือจับคู่กับหนัง short
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                  <p className="font-semibold mb-2">
                    📱 Instagram คือช่องทางหลัก (78%)
                  </p>
                  <p>
                    โฟกัสงบประมาณโฆษณาบน Instagram ด้วยภาพและ CTA ชัดเจนเพื่อ
                    conversion ที่ดี
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                  <p className="font-semibold mb-2">
                    💰 ปัญหาหลัก: ราคาและสถานที่
                  </p>
                  <p>
                    แนะนำทดลองรอบราคานักศึกษาและ shuttle
                    หรือโปรค่าตั๋วรวมกับร้านกาแฟท้องถิ่น
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Social Media Data Tab */}
        {activeTab === "social" && (
          <div className="space-y-6">
            {/* Campaign Performance */}
            {socialMediaData.campaigns.map((campaign, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 border-4 border-indigo-200"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  📢 {campaign.name}
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="text-sm text-gray-600 mb-1">Reach</div>
                    <div className="text-2xl font-bold text-blue-600">
                      {campaign.reach.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-purple-50 rounded-xl p-4">
                    <div className="text-sm text-gray-600 mb-1">
                      Impressions
                    </div>
                    <div className="text-2xl font-bold text-purple-600">
                      {campaign.impressions.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4">
                    <div className="text-sm text-gray-600 mb-1">Clicks</div>
                    <div className="text-2xl font-bold text-green-600">
                      {campaign.clicks.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-4">
                    <div className="text-sm text-gray-600 mb-1">CTR</div>
                    <div className="text-2xl font-bold text-orange-600">
                      {campaign.ctr}%
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">👍</span>
                    <div>
                      <div className="text-sm text-gray-600">Likes</div>
                      <div className="font-bold">
                        {campaign.likes.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🔄</span>
                    <div>
                      <div className="text-sm text-gray-600">Shares</div>
                      <div className="font-bold">
                        {campaign.shares.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">💬</span>
                    <div>
                      <div className="text-sm text-gray-600">Comments</div>
                      <div className="font-bold">
                        {campaign.comments.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🔖</span>
                    <div>
                      <div className="text-sm text-gray-600">Saves</div>
                      <div className="font-bold">
                        {campaign.saves.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Sentiment Analysis */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-green-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>💭</span>
                <span>การวิเคราะห์ความรู้สึกจากคอมเมนต์</span>
              </h2>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-green-50 rounded-xl p-4 text-center">
                  <div className="text-3xl mb-2">😊</div>
                  <div className="text-2xl font-bold text-green-600">
                    {socialMediaData.sentiment.positive}%
                  </div>
                  <div className="text-sm text-gray-600">Positive</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className="text-3xl mb-2">😐</div>
                  <div className="text-2xl font-bold text-gray-600">
                    {socialMediaData.sentiment.neutral}%
                  </div>
                  <div className="text-sm text-gray-600">Neutral</div>
                </div>
                <div className="bg-red-50 rounded-xl p-4 text-center">
                  <div className="text-3xl mb-2">😞</div>
                  <div className="text-2xl font-bold text-red-600">
                    {socialMediaData.sentiment.negative}%
                  </div>
                  <div className="text-sm text-gray-600">Negative</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="font-bold text-green-700 mb-2">
                    ตัวอย่างความคิดเห็นเชิงบวก
                  </div>
                  <ul className="space-y-1 text-sm text-gray-700">
                    {socialMediaData.sentimentExamples.positive.map(
                      (comment, i) => (
                        <li key={i}>• {comment}</li>
                      )
                    )}
                  </ul>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="font-bold text-gray-700 mb-2">
                    ตัวอย่างความคิดเห็นกลางๆ
                  </div>
                  <ul className="space-y-1 text-sm text-gray-700">
                    {socialMediaData.sentimentExamples.neutral.map(
                      (comment, i) => (
                        <li key={i}>• {comment}</li>
                      )
                    )}
                  </ul>
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <div className="font-bold text-red-700 mb-2">
                    ตัวอย่างความคิดเห็นเชิงลบ
                  </div>
                  <ul className="space-y-1 text-sm text-gray-700">
                    {socialMediaData.sentimentExamples.negative.map(
                      (comment, i) => (
                        <li key={i}>• {comment}</li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>

            {/* Engagement by Age */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-purple-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>👥</span>
                <span>Engagement แบ่งตามอายุ</span>
              </h2>
              <div className="space-y-4">
                {socialMediaData.engagementByAge.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-gray-700">
                        {item.age}
                      </span>
                      <span className="font-bold text-purple-600">
                        {item.percent}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className="bg-purple-500 h-4 rounded-full transition-all"
                        style={{ width: `${item.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* A/B Test Results */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-pink-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>🎨</span>
                <span>ผลการทดสอบ A/B Testing</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {socialMediaData.abTest.map((creative, index) => (
                  <div
                    key={index}
                    className="rounded-2xl p-6"
                    style={{
                      background:
                        "linear-gradient(to bottom right, #fdf2f8, #faf5ff)",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-3xl">
                        {creative.type === "image" ? "🖼️" : "🎥"}
                      </span>
                      <h3 className="font-bold text-gray-800">
                        {creative.name}
                      </h3>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Reach:</span>
                        <span className="font-bold text-blue-600">
                          {creative.reach.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">CTR:</span>
                        <span className="font-bold text-green-600">
                          {creative.ctr}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-yellow-50 border-2 border-yellow-300 rounded-2xl p-4">
                <p className="text-gray-700">
                  <span className="font-bold">ข้อสรุป:</span> Creative A ให้ CTR
                  สูงกว่า (conversion ดีกว่า) แต่ Creative B ให้ Reach กว้างกว่า
                  → แนะนำใช้ Creative A สำหรับ conversion campaign
                </p>
              </div>
            </div>

            {/* Social Media Insights */}
            <div
              className="rounded-3xl shadow-lg p-8 text-white"
              style={{
                background: "linear-gradient(to right, #ec4899, #a855f7)",
              }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span>💡</span>
                <span>ข้อสรุปจากโซเชียลมีเดีย</span>
              </h2>
              <div className="space-y-4 text-white/90">
                <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                  <p className="font-semibold mb-2">📈 Campaign Performance</p>
                  <p>
                    CTR เฉลี่ย 3.95% ถือว่าดีมาก แสดงว่า content น่าสนใจและ CTA
                    ชัดเจน
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                  <p className="font-semibold mb-2">🎯 กลุ่มเป้าหมายหลัก</p>
                  <p>
                    อายุ 19–22 มี engagement สูงสุด 44% →
                    โฟกัสคอนเทนต์และโปรโมชั่นให้กลุ่มนี้
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                  <p className="font-semibold mb-2">😊 Sentiment เชิงบวกสูง</p>
                  <p>
                    68% positive sentiment แสดงว่า audience
                    มีทัศนคติดีต่อกิจกรรม
                  </p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 backdrop-blur">
                  <p className="font-semibold mb-2">🎨 Creative Strategy</p>
                  <p>
                    ควรใช้ Creative A (ภาพ + CTA) สำหรับ conversion และ Creative
                    B (วิดีโอ) สำหรับ awareness
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
