<p align="center"><img src="packaging/windows/karachat.png" width="104" height="104" alt="โลโก้ DisIsCord"></p>

# DisIsCord

DisIsCord คือแอปเดสก์ท็อปสำหรับใช้ Discord บนเดสก์ท็อป เขียนด้วย Rust คุณใช้บัญชี Discord ของตัวเองเพื่อคุยกับเพื่อน เข้าห้องเสียง และติดตามเซิร์ฟเวอร์ได้ พร้อมเลือกเมนูภาษาไทยและออกแบบสีห้องแชตให้เข้ากับหน้าจอของคุณ

## เลือกไฟล์ให้ตรงกับเครื่อง

ดูแพ็กเกจที่บิลด์สำเร็จใน [GitHub Releases](https://github.com/watggwp/DisIsCord/releases/latest)

| ระบบ | สถาปัตยกรรมที่ตั้งให้บิลด์ | ไฟล์ |
| --- | --- | --- |
| Windows | x64, x86 (32 บิต), ARM64 | `DisIsCord-Setup-*.exe` |
| macOS | Intel 64 บิต, Apple Silicon | `DisIsCord-macOS-*.dmg` |
| Linux ตระกูล Debian | amd64, i386, arm64, armhf (ARMv7) | `DisIsCord-*.deb` |

บน macOS เปิด DMG แล้วคัดลอก DisIsCord ไปที่ Applications รุ่นนี้ใช้ลายเซ็น ad hoc และยังไม่ผ่าน Apple notarization บน Debian ติดตั้งด้วย `sudo apt install ./ชื่อไฟล์.deb` การอัปเดตสองระบบนี้ทำโดยดาวน์โหลดแพ็กเกจรุ่นใหม่

## ติดตั้งบน Windows

1. เปิด [GitHub Releases ของ DisIsCord](https://github.com/watggwp/DisIsCord/releases/latest) แล้วดาวน์โหลดตัวติดตั้งที่ตรงกับเครื่อง เช่น **DisIsCord-Setup-x64.exe**
2. เปิดตัวติดตั้ง กด **Install** แล้วเปิด **DisIsCord** จากเมนู Start
3. ในการตั้งค่าอัปเดต ให้เปิดการดาวน์โหลดอัตโนมัติ เมื่อมีรุ่นใหม่ แอปจะตรวจ SHA-256 ของแพ็กเกจและแสดงปุ่ม **รีสตาร์ตเพื่ออัปเดต** เมื่อพร้อมติดตั้ง

หากใช้รุ่นเดิมที่แสดงลิงก์ไป GitHub Actions ให้ดาวน์โหลดรุ่นที่รองรับระบบนี้ด้วยตัวเองหนึ่งครั้ง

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
