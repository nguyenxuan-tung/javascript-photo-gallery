function upDate(previewPic) {
  console.log("Sự kiện upDate đã được kích hoạt.");
  console.log("Alt:", previewPic.alt);
  console.log("Source:", previewPic.src);

  const imageDiv = document.getElementById("image");

  imageDiv.textContent = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  imageDiv.setAttribute("aria-label", previewPic.alt);
}

function unDo() {
  const imageDiv = document.getElementById("image");

  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent =
    "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
  imageDiv.setAttribute("aria-label", "Khu vực xem trước hình ảnh");
}
