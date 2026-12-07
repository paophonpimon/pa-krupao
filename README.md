# PA KRUPAO — E-Portfolio การพัฒนางานตามข้อตกลง (ว.PA)

> **Live Website:** https://pa-krupao.web.app  
> **Owner:** นางสาวพรพิมล พูลสวัสดิ์ (**ครูเภา**) — กลุ่มสาระการเรียนรู้ภาษาไทย โรงเรียนคิชฌกูฏวิทยา (สพม.จันทบุรี ตราด)  
> **Evaluation Round:** ประจำปีงบประมาณ 2569 ครั้งที่ 1 (1 ตุลาคม 2568 – 31 มีนาคม 2569)

เว็บไซต์ **E-Portfolio ว.PA** แบบ Apple Liquid Glass + Cinematic Motion + Sticky Stacking Cards + Built-in Google Drive PDF Viewer + Live Hero Customizer & PA Studio (WYSIWYG)

---

## ✨ ฟีเจอร์หลักที่มีพร้อมใช้งานแล้ว

1. **3-Slide Cinematic Hero + Live Hero Text Customizer (`🎨 แต่งข้อความ / สี / ฟอนต์`)**
   - พาดหัวใหญ่ `E-Portfolio` ออร่าสีทอง พร้อมรายละเอียด ว.PA ครบทุกบรรทัด
   - ล็อกอิน Admin (`paopornpimon@gmail.com`) เพื่อปรับแต่ง **ข้อความ, ฟอนต์ภาษาไทย 10 แบบ, ขนาด, ความหนา, สี/ไล่เฉด 2 สี, สีและความฟุ้งแสงออร่า, ระยะห่าง, และความทึบฉากหลัง** แบบเห็นผลทันที (Real-time) บันทึกขึ้น Firestore `site_config/pa_hero_slides`
2. **ส่วน "ผู้จัดทำข้อตกลง" & "ภาระงานตามที่ ก.ค.ศ. กำหนด"** (`src/components/pa/PaMakerProfileSection.tsx`)
   - ข้อมูลส่วนตัวครบถ้วน, จำนวนวันลา, รายละเอียดภาระงาน ก.ค.ศ. ภาคเรียนที่ 1 ปีการศึกษา 2568 (7 รายวิชา/กิจกรรม, ข้อ 1.1–1.4, ยอดรวม `20 ชั่วโมง 20 นาที/สัปดาห์`)
   - Admin สามารถกด `✏️ เปลี่ยนรูปผู้จัดทำ (Google Drive / URL)` เพื่อเปลี่ยนรูปครูเภาได้ทันที
3. **ส่วน "ข้อตกลงในการปฏิบัติงาน (PA) และรายงานผลการปฏิบัติงาน (SAR)" แบบรูปปก A4 3 ช่อง** (`src/components/pa/PaCoreDocsCoverSection.tsx`)
   - คลิกที่รูปปกเพื่อเด้งหน้าต่างอ่าน PDF จาก Google Drive บนหน้าเว็บได้ทันที พร้อมปุ่ม `เปิดแท็บใหม่ ↗` และ `⬇ ดาวน์โหลด`
   - Admin สามารถกด `✏️ แก้ลิงก์ PDF` และ `🖼️ เปลี่ยนรูปปก` แยกแต่ละช่องได้ตลอดเวลา
4. **มาตรฐาน ว.PA 3 ด้าน ครบ 15 ตัวชี้วัด** (`/aspects`, `/aspects/aspect-1`, `/aspects/aspect-2`, `/aspects/aspect-3`)
   - **ด้านที่ 1 การจัดการเรียนรู้** (1.1–1.8, 19 เอกสาร/หลักฐาน)
   - **ด้านที่ 2 การส่งเสริมและสนับสนุนการจัดการเรียนรู้** (2.1–2.4 + **ตารางสารสนเทศผู้เรียน 3 ตาราง** ในตัวชี้วัด 2.1: ผลสัมฤทธิ์ 273 คน `X̄ = 2.88`, คุณลักษณะอันพึงประสงค์ 100%, อ่าน คิดวิเคราะห์ เขียน 100%)
   - **ด้านที่ 3 การพัฒนาตนเองและวิชาชีพ** (3.1–3.3, 14 เอกสาร/รางวัล)
5. **ประเด็นท้าทาย ว.PA** (`/challenge`) — เทคนิคหมวก 6 ใบ ม.1 + วิจัยในชั้นเรียน ม.5 Mind Mapping
6. **นวัตกรรม & รางวัลเด่น** (`/innovations`) — Best Practices ห้องสมุดพูดได้, รางวัลครูสอนดี ม.1, CEFR A1, วูดแบดจ์ W.B., ผลงานนักเรียน
7. **คลังเอกสาร PA / SAR** (`/documents`) — รวม 43 เอกสาร/หลักฐานครบทุกตัวชี้วัด ค้นหา/กรองตามหมวดได้ทันที
8. **PA Studio (WYSIWYG Editor)** (`/admin/editor`) — เพิ่มบล็อก PDF, Media, Image Gallery, Rich Text, Accordion และสร้างหน้าใหม่ได้

---

## 🛠️ Tech Stack & คำสั่งพัฒนา (Windows PowerShell 5.1)

- **Framework:** Vite 7 + React 19 + TypeScript 5.9 + React Router 7 + Firebase 12 (Auth, Firestore, Hosting)
- **Numerals:** ใช้ **เลขอารบิก (`0–9`)** ทั้งเว็บ (`useGlobalThaiNumerals(false)` ใน `src/App.tsx`)

```powershell
# ติดตั้ง Dependencies
npm.cmd install

# รันพัฒนาในเครื่อง
npm.cmd run dev

# Build ตรวจสอบ TypeScript + Vite
npm.cmd run build

# Build และ Deploy ขึ้น https://pa-krupao.web.app เท่านั้น
npm.cmd run build; if ($LASTEXITCODE -eq 0) { firebase.cmd deploy --only hosting --project decisive-window-262306 }
```

> **สำหรับ AI ที่จะเข้ามาพัฒนาต่อ:** กรุณาอ่านไฟล์ [`HANDOFF_FOR_AI.md`](./HANDOFF_FOR_AI.md) ให้ครบก่อนเริ่มแก้ไข เพื่อป้องกันการเขียนทับ Firestore ของเว็บพี่น้อง (`kdc-krupao.web.app` และ `krupao-pa.web.app`) ที่ใช้ Firebase Project เดียวกันครับ
