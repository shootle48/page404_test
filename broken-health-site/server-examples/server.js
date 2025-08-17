// server.js — Node/Express ตัวอย่างที่ทำให้ /health เป็น 404 เสมอ
const express = require("express");
const app = express();

app.get("/", (req, res) => res.status(200).send("OK: home page"));
app.get("/health", (req, res) => res.status(404).json({ ok: false, error: "Not Found (intended for workshop)" }));

// เวอร์ชันสุ่มล่ม (สลับ 200/500)
// app.get("/health", (req, res) => {
//   const fail = Math.random() < 0.5;
//   if (fail) return res.status(500).json({ ok: false, error: "Random failure" });
//   return res.status(200).json({ ok: true });
// });

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server on http://localhost:" + port));
