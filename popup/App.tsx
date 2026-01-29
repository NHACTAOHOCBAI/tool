import { useState } from "react";

export default function App() {
  console.log("Popup loaded");
  const [json, setJson] = useState(`{
  "họ tên": "Nguyễn Văn A",
  "email": "abc@gmail.com",
  "số điện thoại": "0987654321",
  "giới tính": "Nam",
  "ngày sinh": "2002-10-12",
  "địa chỉ": "Hà Nội",
  "trường": "Đại học Bách Khoa"
}`);

  const fill = () => {
    chrome.runtime.sendMessage({
      type: "FILL_FORM",
      payload: JSON.parse(json)
    });
  };

  return (
    <div style={{ padding: 12, width: 320 }}>
      <h3>Google Form Auto Fill</h3>

      <textarea
        style={{ width: "100%", height: 220 }}
        value={json}
        onChange={(e) => setJson(e.target.value)}
      />

      <button
        style={{ width: "100%", marginTop: 10 }}
        onClick={fill}
      >
        🚀 AUTO FILL
      </button>
    </div>
  );
}
