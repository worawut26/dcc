# Changelog

## 2026-08-27

### เพิ่ม Floating Contact Button
- **สร้าง Component**: `components/FloatingContact.js` - ปุ่มบอลลูนลอยมุมขวาล่าง
- **ฟีเจอร์**:
  - ปุ่มกลมสีน้ำเงิน (💬) ขนาด 64px
  - เมื่อกดจะแสดงเมนู 2 ตัวเลือก:
    - 📞 โทรหาเรา: 02-933-1500 (คลิกโทรได้เลย `tel:029331500`)
    - 📘 Facebook: https://www.facebook.com/dynamiccomputerltd (เปิด tab ใหม่)
  - เปลี่ยนเป็น ✕ เมื่อเปิดเมนู
  - มี fade-in animation และ hover effects
- **เพิ่มในทุกหน้า**: `app/page.tsx`, `app/products/page.tsx`, `app/contact/page.tsx`
- **CSS Animation**: เพิ่ม `@keyframes fade-in` และ `.animate-fade-in` ใน `globals.css`

### แก้ไขรูปภาพ Company Profile
- **หน้าแรก (About Section)**: เปลี่ยนรูป "Dynamic Computer Team" 
  - จาก: external URL (CloudFront CDN)
  - เป็น: `/photo/dcc.jpg` (local file)
- **เหตุผล**: โหลดเร็วขึ้น ไม่พึ่ง external service

### Optimize การโหลดรูปหน้า Products
- **ปัญหา**: รูปโลโก้แบรนด์ 60+ ไฟล์โหลดช้าตอน deploy
- **แก้ไข**: เพิ่ม props ใน Next.js Image component
  - `priority={i < 12}` - ให้ 12 รูปแรก (2 แถวบน) โหลดก่อน
  - `loading="eager"` สำหรับรูปแรก, `loading="lazy"` สำหรับรูปที่เหลือ
- **ผลลัพธ์**: 
  - รูป above the fold โหลดทันที
  - รูปด้านล่าง lazy load เมื่อ scroll ลงไป
  - ลด initial page load time

## 2026-07-23

### Products Page - แก้ไขชื่อไฟล์โลโก้แบรนด์
- **ปัญหา**: โลโก้บางอันไม่ขึ้นตอน deploy เพราะชื่อไฟล์ case-sensitive ไม่ตรงกัน
- **แก้ไข**: ปรับชื่อไฟล์ใน code ให้ตรงกับไฟล์จริงใน `public/brands/`
- **ตัวอย่างที่แก้**:
  - `ASUS.png` → `asus.png`
  - `APC.png` → `apc.png`
  - `AMD.png` → `amd.png`
  - `DELL.png` → `Dell.png`
  - `MSI.png` → `Msi.png`
  - `Synology.png` → `synology.png`
  - `Zebra.png` → `ZEBRA.png`
  - และอื่นๆ รวม 15+ ไฟล์
- **Note**: Local dev บน Windows ไม่เห็นปัญหา แต่ Linux hosting เช็ค case-sensitive เข้มงวด

### Favicon Issue
- มี `app/favicon.ico` อยู่แล้ว (Next.js 16 หา auto)
- ถ้าไม่ขึ้นให้ hard refresh: `Ctrl + Shift + R` (Windows) หรือ `Cmd + Shift + R` (Mac)

### Environment Info
- Node.js version: **v24.15.0**
- Next.js version: **16.2.6** (Turbopack)
- Dev server: `npm run dev` → http://localhost:3000

## 2026-07-21

### Products Page - Brand Logos
- ดาวน์โหลดโลโก้แบรนด์ 60+ ไฟล์จาก external URLs มาเก็บใน `public/brands/`
- เปลี่ยนจาก `<img>` เป็น Next.js `Image` component พร้อม `fill` และ `sizes` props
- เพิ่มแบรนด์ใหม่: Delta, D-link, Eizo, Fortinet, Honeywell, Huawei, Intel, Inno3D, Kodak, Pantum, Poly, Rapoo, Razer, Seagate, SanDisk, Samsung, TP-LINK, TSC, Thermaltake, Viewsonic, VMware
- รวมแบรนด์ทั้งหมด 60+ แบรนด์

### Home Page - Our Customers Section
- เพิ่มขนาดช่องโลโก้ลูกค้า: `250px × 120px` → `320px × 160px`
- ลดความเร็ว marquee animation: `30s` → `60s` (ช้าลงครึ่งหนึ่ง)
- เพิ่ม `.animate-marquee-slow` class ใน `globals.css`
- ปรับ margin และ padding ให้สัดส่วนกับขนาดช่องใหม่

### File Structure
```
public/
  brands/          # โลโก้แบรนด์ 60+ ไฟล์
    Acer.png
    ASUS.png
    AMD.png
    ...
  customers/       # โลโก้ลูกค้า 49 ไฟล์
    chg.png
    ram.png
    ...
```

### Technical Notes
- รูปภาพทั้งหมดอยู่ใน `public/` แล้ว ไม่ต้องดาวน์โหลดซ้ำ
- ใช้ `curl.exe` บน Windows เพื่อดาวน์โหลดรูปจาก external URLs
- Next.js Image component ต้องมี `sizes` prop เมื่อใช้ `fill`

## 2026-05-13

### เพิ่ม HTTPS สำหรับ Development
- เพิ่ม script `dev:https` ใน `package.json`
- รันด้วย `npm run dev:https` → เปิด `https://localhost:3000`
- ใช้ `--experimental-https` flag ของ Next.js (auto-generate self-signed cert)

### สร้าง SSL Certificate Signing Request (CSR)
- สร้างโฟลเดอร์ `certificates/` พร้อมไฟล์ต่อไปนี้:
  - `openssl.cnf` — config สำหรับ OpenSSL (CN, O, C, SAN)
  - `generate-csr.ps1` — script สำหรับสร้าง key + CSR ใหม่
  - `dynamiccomputer.co.th.key` — Private Key (RSA 2048-bit) **ห้ามแชร์**
  - `dynamiccomputer.co.th.csr` — ไฟล์ที่ยื่นให้ CA
- ข้อมูลใน CSR:
  - Domain: `dynamiccomputer.co.th`, `www.dynamiccomputer.co.th`
  - Organization: Dynamic Computer Co., Ltd.
  - Country/State/City: TH / Bangkok / Bangkok
- อัปเดต `.gitignore` เพิ่ม `*.key` และ `*.csr` ป้องกัน commit ข้อมูลลับ

### ขั้นตอนถัดไป (SSL Production)
1. นำ `certificates/dynamiccomputer.co.th.csr` ยื่นกับ CA (เช่น DigiCert, ZeroSSL)
2. CA จะส่ง certificate กลับมาเป็น `.crt` / `.pem`
3. นำ `.key` + `.crt` ไปตั้งค่าบน Web Server (Nginx, Apache, หรือ hosting)
