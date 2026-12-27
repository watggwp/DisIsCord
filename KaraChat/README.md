# DisIsCord สำหรับ Windows x64

โปรเจกต์ Rust ส่วนตัวที่ต่อยอดจาก [Serein](https://github.com/ViceVerse-cz/Serein) ที่ commit `49d46e8b75dc1b8215475f0681282be6d93cd41a` ใช้ egui และ wgpu เช่นเดียวกับต้นฉบับ ไฟล์ลิขสิทธิ์และรายชื่อไลบรารีอยู่ที่รากของซอร์ส

## ลองออกแบบก่อนคอมไพล์

1. ดับเบิลคลิก **Studio.html** ในโฟลเดอร์นี้ เปิดด้วย Edge หรือ Chrome โดยเก็บไฟล์ JS ในโฟลเดอร์เดียวกัน ตัวอย่างใช้ข้อความสมมติและไม่เชื่อมต่อ Discord
2. เลือก Iris, Lagoon หรือ Camellia แล้วสลับโหมดมืดและสว่างเพื่อแก้สีแต่ละโหมด ขนาดอักษรและมุมโค้งใช้ร่วมกัน การแก้ไขอยู่ในหน่วยความจำจนกว่าจะปิดหน้า
3. กด **ส่งออกธีม** ก่อนปิดหน้า ไฟล์มีทั้งสองโหมด แต่ละการส่งออกได้รหัสธีมใหม่
4. ใน DisIsCord หรือ Serein ที่รองรับธีม ให้เปิด Settings → Themes → Import แล้วเลือกไฟล์ .serein-extension จากนั้นเลือก Use theme มีชุดสีสำเร็จให้ใช้ในโฟลเดอร์ themes ด้วย
5. ในแอป Rust เลือก Settings → Appearance เพื่อเปลี่ยนชุดสี หรือ Settings → Themes → Create theme เพื่อออกแบบต่อพร้อมภาพพื้นหลัง หากใช้สีหลักแบบกำหนดเอง สีปุ่มอาจต่างจากตัวอย่าง

## สร้างแอป

เปิด **Build.cmd** ในโฟลเดอร์นี้ หรือ **Build-KaraChat.cmd** ที่โฟลเดอร์หลัก เครื่องมือตรวจ Rustup, Visual Studio C++ Build Tools, LLVM, CMake และ NASM หากขาดจะแสดงรายการให้ยืนยันก่อนดาวน์โหลดผ่าน winget อาจต้องใช้สิทธิ์ผู้ดูแลและพื้นที่หลาย GB หากมี Visual Studio อยู่แล้วแต่ขาด C++ ให้เพิ่ม Desktop development with C++ และ Windows SDK ผ่าน Visual Studio Installer

สคริปต์ใช้ Rust MSVC 1.100.1 ตาม rust-toolchain.toml และ Cargo.lock ต้องใช้อินเทอร์เน็ตครั้งแรก ปิดแอป DisIsCord ก่อนสร้างซ้ำ รอจนขึ้น Built แล้วเปิด **app\\DisIsCord.exe** ในโฟลเดอร์หลักที่อยู่ข้างโฟลเดอร์ซอร์ส ตัวช่วยจะคัดลอกไฟล์แจ้งลิขสิทธิ์และสคริปต์ลงทะเบียนการแจ้งเตือนแบบเลือกใช้ไปด้วย หากจะใช้การแจ้งเตือน ให้จัดวางโฟลเดอร์ app ในตำแหน่งถาวรก่อนใช้ install-notifications.ps1

อย่าใช้ตัวติดตั้ง NSIS หรือ setup.ps1 ของ Serein กับสำเนานี้ เพราะตัวติดตั้งเดิมอ้างถึง Serein รุ่นทางการของโครงการ ตัวแอปส่วนตัวปิดการอัปเดตอัตโนมัติจากต้นทางไว้ ต้องรวมการแก้ไขต้นทางและสร้างใหม่เพื่อรับการอัปเดต

## การใช้งาน Discord

ข้อมูลเริ่มต้นของ build นี้อยู่ที่ `%LOCALAPPDATA%\\DisIsCord` และใช้ชื่อบริการเฉพาะใน Windows Credential Manager เข้าสู่ระบบใหม่ในแอปด้วยตัวเอง เก็บ Serein และ Discord เดิมไว้ได้ ไม่ต้องคัดลอกฐานข้อมูลหรือนำข้อมูลเข้าสู่ระบบของแอปอื่นมาใช้ร่วมกัน

Serein เป็นไคลเอนต์ที่ Discord ไม่ได้รับรอง การใช้งานบัญชีกับไคลเอนต์ภายนอกมีความเสี่ยง โปรดอ่าน [คำเตือนและขอบเขตการรองรับ](https://github.com/ViceVerse-cz/Serein#downloads--installation) ก่อนตัดสินใจ รุ่นนี้คงโค้ดแชต การโทร และการแชร์หน้าจอจากต้นทาง ยังไม่มีผลทดสอบกับบัญชีจริง

## จุดแก้ไขสำหรับนักพัฒนา

- `crates/ui/src/design.rs` กำหนดชุดสี IRIS, LAGOON, CAMELLIA
- `crates/ui/src/settings.rs` วาดการ์ดชุดสีในหน้าตั้งค่า
- `crates/ui/src/notifications.rs` วาดแถบสถานะเซิร์ฟเวอร์
- `crates/ui/src/icons.rs` วาดสัญลักษณ์ K ในแอป
- `tools/karachat-assets.cjs` สร้างไอคอน Windows และไฟล์ธีมจากตารางสีใน Rust ด้วย Node.js 24
- `KaraChat/check-studio.cjs` ทดสอบสถานะตัวออกแบบและการส่งออกโดยจำลอง DOM
- `apps/desktop/src/main.rs` กำหนดชื่อหน้าต่างและปิดการอัปเดตจาก Serein

หลักฐาน REA จากไฟล์ serein.exe ที่ติดตั้งในเครื่องเป็นการตรวจแบบสถิตเท่านั้น ไม่พบข้อมูลรายชื่อ dependency แบบ cargo-auditable จึงอ้างอิงสถาปัตยกรรมและพฤติกรรมจากซอร์สใน repo โดยตรง

- Rust metadata — `ev_88a83e7afc6358d22c1a1a7c0dbcec71bfee1b6126277b2556343fdc498db5c7`
- PE resources — `ev_ba8e7e7ce52fc0e0022a8fc5c6bf8b04fce56d5412efa1e7388c00a3ec4ae69f`
