const canvas = document.getElementById("card");
const ctx = canvas.getContext("2d");
const downloadBtn = document.getElementById("download");

let photo = null;      // chosen image
let idNumber = "";     // random sample ID

// Load the photo selected by the user (it stays on this device)
document.getElementById("photo").addEventListener("change", function () {
  const file = this.files[0];
  photo = null;
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function () {
    const image = new Image();
    image.onload = function () {
      photo = image;
      if (idNumber) drawCard();
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
});

function write(text, y, font, color) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.fillText(text, 175, y, 320);   // 320 = maximum text width
}

function drawCard() {
  const name = document.getElementById("name").value.trim();
  const course = document.getElementById("course").value.trim();
  const section = document.getElementById("section").value.trim();

  // Background and header
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 350, 500);
  ctx.fillStyle = "#047857";
  ctx.fillRect(0, 0, 350, 90);
  write("SAMPLE ID CARD", 55, "bold 24px Arial", "#ffffff");

  // Photo box (the image is cropped to a square)
  if (photo) {
    const side = Math.min(photo.width, photo.height);
    ctx.drawImage(photo, (photo.width - side) / 2, (photo.height - side) / 2, side, side, 100, 115, 150, 150);
  } else {
    ctx.fillStyle = "#d1fae5";
    ctx.fillRect(100, 115, 150, 150);
    write("PHOTO", 197, "18px Arial", "#047857");
  }

  write(name || "Your Name", 308, "bold 24px Arial", "#111827");
  write("Course: " + (course || "-"), 345, "17px Arial", "#374151");
  write("Section: " + (section || "-"), 375, "17px Arial", "#374151");
  write("ID: " + (idNumber || "STU-000000"), 415, "bold 18px Arial", "#047857");

  ctx.fillStyle = "#047857";
  ctx.fillRect(0, 450, 350, 50);
  write("Practice project - not a valid ID", 480, "14px Arial", "#ffffff");
}

document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  // Random 6-digit number
  idNumber = "STU-" + Math.floor(100000 + Math.random() * 900000);
  drawCard();
  downloadBtn.disabled = false;

  // Restart the flip animation
  canvas.classList.remove("flip");
  void canvas.offsetWidth;
  canvas.classList.add("flip");
});

downloadBtn.addEventListener("click", function () {
  const link = document.createElement("a");
  link.download = "id-card.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});

drawCard();   // empty preview when the page opens
