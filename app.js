const d64File = document.querySelector("#d64-file");
const dropZone = document.querySelector("#drop-zone");
const fileStatus = document.querySelector("#file-status");
const urlForm = document.querySelector("#url-form");
const d64Url = document.querySelector("#d64-url");
const loadUrlButton = document.querySelector("#load-url-button");
const diskName = document.querySelector("#disk-name");
const directoryStatus = document.querySelector("#directory-status");
const directoryTable = document.querySelector("#directory-table");
const directoryEntries = document.querySelector("#directory-entries");

const directoryTypes = ["DEL", "SEQ", "PRG", "USR", "REL", "Unknown", "Unknown", "Unknown"];

function sectorsOnTrack(track) {
  if (track <= 17) {
    return 21;
  }
  if (track <= 24) {
    return 19;
  }
  if (track <= 30) {
    return 18;
  }
  return 17;
}

function sectorOffset(track, sector) {
  if (track < 1 || track > 35 || sector < 0 || sector >= sectorsOnTrack(track)) {
    throw new Error("The disk directory points to an invalid sector.");
  }

  let precedingSectors = 0;
  for (let currentTrack = 1; currentTrack < track; currentTrack += 1) {
    precedingSectors += sectorsOnTrack(currentTrack);
  }

  return (precedingSectors + sector) * 256;
}

function decodePetscii(bytes) {
  return Array.from(bytes, (byte) => {
    if (byte === 0xa0) {
      return " ";
    }
    if (byte >= 0xc1 && byte <= 0xda) {
      return String.fromCharCode(byte - 0x60);
    }
    if (byte >= 0x20 && byte <= 0x7e) {
      return String.fromCharCode(byte);
    }
    return "?";
  }).join("").trim();
}

function parseD64(data) {
  const standardSize = 174848;
  const sizeWithErrorInfo = standardSize + 683;
  if (data.length !== standardSize && data.length !== sizeWithErrorInfo) {
    throw new Error("This version supports standard 35-track D64 images only.");
  }

  const bamOffset = sectorOffset(18, 0);
  const diskLabel = decodePetscii(data.subarray(bamOffset + 0x90, bamOffset + 0xa0));
  const files = [];
  const visitedSectors = new Set();
  let track = 18;
  let sector = 1;

  while (track !== 0) {
    const key = `${track}:${sector}`;
    if (visitedSectors.has(key)) {
      throw new Error("The disk directory contains a loop.");
    }
    visitedSectors.add(key);

    const offset = sectorOffset(track, sector);
    for (let index = 0; index < 8; index += 1) {
      const entryOffset = offset + 2 + index * 32;
      const fileType = data[entryOffset];
      if (fileType === 0) {
        continue;
      }

      const name = decodePetscii(data.subarray(entryOffset + 3, entryOffset + 19));
      files.push({
        name: name || "(unnamed)",
        type: directoryTypes[fileType & 0x07],
        blocks: data[entryOffset + 28] | (data[entryOffset + 29] << 8),
      });
    }

    track = data[offset];
    sector = data[offset + 1];
  }

  return { diskLabel, files };
}

function clearDirectory(message) {
  diskName.textContent = "";
  directoryEntries.replaceChildren();
  directoryTable.hidden = true;
  directoryStatus.textContent = message;
}

function normalizeGitHubFileUrl(url) {
  if (url.hostname !== "github.com") {
    return url.href;
  }

  const path = url.pathname.match(/^\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+)$/);
  if (!path) {
    return url.href;
  }

  url.host = "raw.githubusercontent.com";
  url.pathname = `/${path[1]}/${path[2]}/${path[3]}`;
  return url.href;
}

function displayD64(data, fallbackName) {
  try {
    const result = parseD64(data);
    diskName.textContent = result.diskLabel || fallbackName;

    for (const fileEntry of result.files) {
      const row = document.createElement("tr");
      for (const value of [fileEntry.name, fileEntry.type, String(fileEntry.blocks)]) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      }
      directoryEntries.append(row);
    }

    directoryTable.hidden = false;
    directoryStatus.textContent = result.files.length === 0
      ? "No files found."
      : `Found ${result.files.length} ${result.files.length === 1 ? "file" : "files"}.`;
  } catch (error) {
    directoryStatus.textContent = error instanceof Error
      ? error.message
      : "Could not read the disk image.";
  }
}

async function showSelectedFile(file) {
  if (!file.name.toLowerCase().endsWith(".d64")) {
    fileStatus.textContent = "Please choose a file with the .d64 extension.";
    d64File.value = "";
    clearDirectory("Choose a D64 image to display its directory.");
    return;
  }

  fileStatus.textContent = `Selected: ${file.name}.`;
  clearDirectory("Reading disk image...");

  try {
    const data = new Uint8Array(await file.arrayBuffer());
    displayD64(data, file.name);
  } catch (error) {
    directoryStatus.textContent = error instanceof Error
      ? `Could not read the selected file: ${error.message}`
      : "Could not read the disk image.";
  }
}

async function loadD64FromUrl(url) {
  fileStatus.textContent = "Loading disk image from URL...";
  clearDirectory("Downloading disk image...");
  loadUrlButton.disabled = true;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`The server responded with HTTP ${response.status}.`);
    }

    const contentType = response.headers.get("content-type") || "";
    if (contentType.toLowerCase().includes("text/html")) {
      throw new Error("This URL returned a web page, not a D64 image. Use a direct raw or download URL.");
    }

    const data = new Uint8Array(await response.arrayBuffer());
    displayD64(data, "D64 image from URL");
    fileStatus.textContent = "Loaded disk image from URL.";
  } catch (error) {
    fileStatus.textContent = "Could not load the URL.";
    directoryStatus.textContent = error instanceof TypeError
      ? "The browser could not fetch this URL. Check the address, network access, and whether the server allows cross-origin requests (CORS)."
      : error instanceof Error
        ? error.message
        : "An unexpected error occurred while loading the URL.";
  } finally {
    loadUrlButton.disabled = false;
  }
}

d64File.addEventListener("change", () => {
  const [file] = d64File.files;
  if (file) {
    showSelectedFile(file);
  }
});

urlForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const url = new URL(d64Url.value);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    fileStatus.textContent = "Use an HTTP or HTTPS URL.";
    clearDirectory("Enter a direct URL to a D64 image.");
    return;
  }

  loadD64FromUrl(normalizeGitHubFileUrl(url));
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
