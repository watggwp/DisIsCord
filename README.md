<p align="center"><img src="packaging/windows/karachat.png" width="104" height="104" alt="โลโก้ DisIsCord"></p>

# DisIsCord

DisIsCord คือแอปเดสก์ท็อปสำหรับใช้ Discord บน Windows x64 เขียนด้วย Rust คุณใช้บัญชี Discord ของตัวเองเพื่อคุยกับเพื่อน เข้าห้องเสียง และติดตามเซิร์ฟเวอร์ได้ พร้อมเลือกเมนูภาษาไทยและออกแบบสีห้องแชตให้เข้ากับหน้าจอของคุณ

## ดาวน์โหลดสำหรับ Windows

1. เข้าสู่ระบบ GitHub แล้วเปิด [รายการ Build ของ DisIsCord](https://github.com/watggwp/DisIsCord/actions/workflows/windows-x64.yml)
2. เลือกรอบที่มีเครื่องหมาย ✓ และสถานะ **Success** เลื่อนลงไปที่ **Artifacts** แล้วคลิก **DisIsCord-Windows-x64** เพื่อดาวน์โหลด ZIP
3. แตกไฟล์ ZIP เปิด **DisIsCord.exe** แล้วเข้าสู่ระบบด้วยบัญชี Discord ของคุณ

หากต้องการเมนูภาษาไทย ให้เลือก Build ตั้งแต่ [รุ่นที่เพิ่มภาษาไทย](https://github.com/watggwp/DisIsCord/actions/runs/52044693769) เป็นต้นไป ไฟล์จากแต่ละรอบเก็บไว้ใน Actions เป็นเวลา 14 วัน

## เปลี่ยนภาษาและหน้าตา

- **ภาษาไทย** — เปิด **Settings → General → Display language** แล้วเลือก **ภาษาไทย** หากเลือก **System** แอปจะใช้ภาษาตามเครื่อง ข้อความแชตจะแสดงตามที่ผู้ส่งพิมพ์
- **ชุดสี** — เปิด **Settings → Appearance** แล้วเลือก **Iris** สีม่วง **Lagoon** สีเขียวทะเล หรือ **Camellia** สีชมพู แต่ละชุดมีทั้งโหมดสว่างและมืด
- **ออกแบบธีมเอง** — เปิด **Settings → Themes → Create theme** เพื่อปรับสีและดูตัวอย่างในแอป หรือดาวน์โหลดซอร์สแล้วเปิด [Studio.html](KaraChat/Studio.html) ในเบราว์เซอร์เพื่อทดลองกับแชตจำลองแบบออฟไลน์ เมื่อพอใจแล้วกด **ส่งออกธีม** และนำไฟล์เข้าแอปผ่าน **Settings → Themes → Import**

## สร้างจากซอร์ส

บน Windows x64 ให้ดาวน์โหลดหรือโคลนซอร์สทั้งโปรเจกต์ แล้วเปิด [Build.cmd](KaraChat/Build.cmd) สคริปต์จะตรวจเครื่องมือที่จำเป็นและสร้างไฟล์ DisIsCord.exe ด้วย Rust เวอร์ชันที่กำหนดไว้ใน [rust-toolchain.toml](rust-toolchain.toml) ดูรายละเอียดใน [คู่มือ Build บน Windows](KaraChat/README.md)

หากต้องการแก้ชุดสีในซอร์ส เริ่มที่ [design.rs](crates/ui/src/design.rs) ส่วนข้อความในเมนูภาษาไทยอยู่ใน [main.ftl](crates/ui/locales/th/main.ftl)

## ที่มาและสัญญาอนุญาต

DisIsCord เป็นไคลเอนต์อิสระที่พัฒนาต่อจาก [Serein](https://github.com/ViceVerse-cz/Serein) โดยใช้ egui และ wgpu สำหรับส่วนติดต่อผู้ใช้ การเชื่อมต่อบัญชีผ่านไคลเอนต์ภายนอกมีความเสี่ยงต่อบัญชี โปรดอ่าน [ข้อมูลความเข้ากันได้กับ Discord](docs/discord-compatibility.md) ก่อนใช้งาน

โค้ดต้นฉบับของ Serein ใช้ได้ภายใต้ [MIT](LICENSE-MIT) หรือ [Apache 2.0](LICENSE-APACHE) ตามที่คุณเลือก เครดิตไลบรารี ฟอนต์ และทรัพยากรที่ใช้ในแอปอยู่ใน [Third-party notices](THIRD_PARTY_NOTICES.md) และ [สัญญาอนุญาตของฟอนต์ไทย](assets/fonts/NotoSansThai-OFL.txt)
