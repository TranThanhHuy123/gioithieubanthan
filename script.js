document.querySelector("form").addEventListener("submit", function(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "") {
    alert("Vui lòng nhập họ tên!");
    return;
  }
  if (!emailPattern.test(email)) {
    alert("Email không hợp lệ!");
    return;
  }
  if (message.length < 10) {
    alert("Tin nhắn phải có ít nhất 10 ký tự!");
    return;
  }
  alert("Gửi thông tin thành công!");
  this.reset();
});

document.querySelectorAll("table input[type='checkbox']").forEach(cb => {
  cb.addEventListener("change", function() {
    const row = this.closest("tr");
    if (this.checked) {
      row.style.backgroundColor = "#c6f5c6";
      row.style.textDecoration = "line-through";
    } else {
      row.style.backgroundColor = "";
      row.style.textDecoration = "";
    }
  });
});

const avatar = document.querySelector(".avatar");
avatar.addEventListener("mouseover", () => {
  avatar.style.transform = "scale(1.05)";
  avatar.style.transition = "0.3s";
});
avatar.addEventListener("mouseout", () => {
  avatar.style.transform = "scale(1)";
});

const topBtn = document.createElement("button");
topBtn.textContent = "⬆";
Object.assign(topBtn.style, {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  display: "none",
  padding: "10px 15px",
  borderRadius: "10px",
  border: "none",
  background: "#d8b4f8",
  cursor: "pointer"
});
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
