# VIN YAN YUT Modpack

This repository supplies the VIN YAN YUT Fabric 1.20.1 modpack to ATPlauncher.

## วิธีอัปเดต

1. เพิ่ม ลบ หรือแทนที่ไฟล์ .jar ในโฟลเดอร์ mods
2. เปิด PowerShell ที่โฟลเดอร์นี้ แล้วรัน `node generate-manifest.js 1.0.1` โดยเปลี่ยนเลขเวอร์ชันทุกครั้ง
3. Commit และ push โฟลเดอร์ mods กับ modpack.json ไปยัง branch main พร้อมกัน

Launcher จะตรวจ manifest ตอนเปิดและดาวน์โหลดเฉพาะไฟล์ที่เปลี่ยน ไฟล์ที่นำออกจากรายการจะถูกสำรองก่อนลบ เฉพาะไฟล์ที่ระบบเคยจัดการเท่านั้น

ต้องใช้ repository ที่ผู้เล่นอ่านไฟล์ได้ และควรตรวจเงื่อนไขการแจกจ่ายของ mod แต่ละตัวก่อนเผยแพร่

หากเปลี่ยนเวอร์ชัน Minecraft หรือ loader ต้องปรับ Launcher และ manifest ให้ตรงกันด้วย
