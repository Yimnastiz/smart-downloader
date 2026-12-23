// หา Element ของข้อความและปุ่มจาก id ที่ตั้งไว้ในไฟล์ popup.html
const messageElement = document.getElementById("message");
const clickButton = document.getElementById("clickBtn");

// ดักจับเหตุการณ์เมื่อผู้ใช้คลิกที่ปุ่ม
clickButton.addEventListener("click", () => {
  // เปลี่ยนข้อความเป็น "You did it!"
  messageElement.textContent = "You did it!";
  // เพิ่มคลาส success เพื่อเปลี่ยนสีข้อความให้ดูสดใสขึ้น
  messageElement.classList.add("success");
});
