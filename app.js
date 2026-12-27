const d64File = document.querySelector("#d64-file");
const dropZone = document.querySelector("#drop-zone");
const fileStatus = document.querySelector("#file-status");

function showSelectedFile(file) {
  if (!file.name.toLowerCase().endsWith(".d64")) {
    fileStatus.textContent = "Please choose a file with the .d64 extension.";
    d64File.value = "";
    return;
  }

  fileStatus.textContent = `Selected: ${file.name}. Reading disk contents is not implemented yet.`;
}

d64File.addEventListener("change", () => {
  const [file] = d64File.files;
  if (file) {
    showSelectedFile(file);
  }
});

dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropZone.classList.add("dragging");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragging");
});

dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("dragging");

  const [file] = event.dataTransfer.files;
  if (file) {
    showSelectedFile(file);
  }
});
