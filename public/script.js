document.getElementById("sendBtn").addEventListener("click", sendMessage);
document.getElementById("userInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const input = document.getElementById("userInput").value.trim();
  if (!input) return;

  // sementara tampilkan dulu sebelum API
  document.getElementById("charText").textContent = "....";

  try {
    // panggil API kamu di backend (index.js Express)
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: input })
    });

    const data = await res.json();

    if (data.answer) {
      document.getElementById("charText").textContent = data.answer;
      
      changeExpression(data.answer);
    } else {
      document.getElementById("charText").textContent = "Eh? I don't understand, senpai~";
    }
  } catch (err) {
    console.error(err);
    document.getElementById("charText").textContent = "Ups! Ada error...";
  }

  document.getElementById("userInput").value = "";
}

function changeExpression(text) {
  const img = document.getElementById("character");

  if (text.includes("senang") || text.includes("yay")) {
    img.src = "waguri2.png";
  } else if (text.includes("sedih") || text.includes("maaf")) {
    img.src = "waguri2.png";
  } else if (text.includes("blush") || text.includes("malu")) {
    img.src = "waguri2.png";
  } else {
    img.src = "waguri2.png";
  }
}
