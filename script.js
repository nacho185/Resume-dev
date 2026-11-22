const year = document.getElementById("y");
const picker = document.getElementById("picker");
const pdf = document.getElementById("pdf");
const openBtn = document.getElementById("openBtn");
const downloadBtn = document.getElementById("dlBtn");
const fallbackLink = document.getElementById("fallbackLink");

year.textContent = new Date().getFullYear();

const pdfSettings = "#toolbar=1&navpanes=0&zoom=page-width";

function changeResume(file) {
  pdf.data = file + pdfSettings;
  openBtn.href = file;
  downloadBtn.href = file;

  if (fallbackLink) {
    fallbackLink.href = file;
  }
}

picker.addEventListener("change", function () {
  changeResume(picker.value);
});

changeResume(picker.value);