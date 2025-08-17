# Broken Health Site (Static 404 on `/health`)

เว็บไซต์สถิติเพื่อใช้กับ Workshop “ตรวจสุขภาพเว็บไซต์ (Uptime)”

## วิธีทำงาน
- หน้า `index.html` ตอบ 200 OK
- เส้นทางที่ไม่มีไฟล์ (เช่น `/health`) จะตอบ **404 Not Found** โดยอัตโนมัติบน static hosting ส่วนใหญ่
- มีไฟล์ `404.html` เพื่อแสดงหน้า 404 แบบกำหนดเอง (สถานะยังเป็น 404)

## การดีพลอย (ทางใดทางหนึ่ง)

### 1) GitHub Pages
1. สร้าง repo ใหม่ แล้วอัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้
2. ที่ Settings → Pages → Source: เลือก `main` และ `/ (root)`
3. เปิดใช้งาน GitHub Pages แล้วนำโดเมนที่ได้ไปใช้เรียก `https://<your-domain>/health`

### 2) Netlify
- ลากโฟลเดอร์นี้ไปวางใน Netlify หรือเชื่อมต่อ repo แล้ว Deploy
- จากนั้นทดสอบ `https://<your-site>.netlify.app/health`

### 3) Vercel
- `vercel deploy` หรืออัปโหลดผ่าน Dashboard (เลือก Project แบบ Static)
- ทดสอบ `https://<your-project>.vercel.app/health`

## ใช้กับ Workflow
- ตั้งค่า HTTP Request:
  - Method: `GET`
  - URL: `https://<your-domain>/health`
  - Timeout: `5000 ms`
  - On Error: `Continue (using error output)`
- Output 2 (Error) จะถูกทริกเกอร์เพราะได้ 404

> หมายเหตุ: ถ้าคุณอยากทดสอบ “สุ่มล่ม” ให้ดูโค้ด Express/Flask ในไฟล์ `server-examples` ด้านล่าง
