const d64File = document.querySelector("#d64-file");
const dropZone = document.querySelector("#drop-zone");
const errorDialog = document.querySelector("#error-dialog");
const errorMessage = document.querySelector("#error-message");
const diskMenu = document.querySelector(".disk-menu");
const openLocalButton = document.querySelector("#open-local-button");
const openUrlButton = document.querySelector("#open-url-button");
const infoButton = document.querySelector("#info-button");
const closeDiskButton = document.querySelector("#close-disk-button");
const urlDialog = document.querySelector("#url-dialog");
const urlForm = document.querySelector("#url-form");
const d64Url = document.querySelector("#d64-url");
const loadUrlButton = document.querySelector("#load-url-button");
const cancelUrlButton = document.querySelector("#cancel-url-button");
const diskInfoDialog = document.querySelector("#disk-info-dialog");
const infoSource = document.querySelector("#info-source");
const infoFetchedUrlRow = document.querySelector("#info-fetched-url-row");
const infoFetchedUrl = document.querySelector("#info-fetched-url");
const infoDiskName = document.querySelector("#info-disk-name");
const infoDiskId = document.querySelector("#info-disk-id");
const infoDos = document.querySelector("#info-dos");
const infoDirSector = document.querySelector("#info-dir-sector");
const infoTracks = document.querySelector("#info-tracks");
const infoBlocksFree = document.querySelector("#info-blocks-free");
const infoFiles = document.querySelector("#info-files");
const diskHeader = document.querySelector("#disk-header");
const directoryStatus = document.querySelector("#directory-status");
const dropPrompt = document.querySelector("#drop-prompt");
const directoryScreen = document.querySelector("#directory-screen");
const directoryEntries = document.querySelector("#directory-entries");
const blocksFree = document.querySelector("#blocks-free");

const directoryTypes = ["DEL", "SEQ", "PRG", "USR", "REL", "Unknown", "Unknown", "Unknown"];
let currentDiskInfo = null;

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
  const directoryTrack = data[bamOffset];
  const directorySector = data[bamOffset + 1];
  const diskLabel = decodePetscii(data.subarray(bamOffset + 0x90, bamOffset + 0xa0));
  const diskId = decodePetscii(data.subarray(bamOffset + 0xa2, bamOffset + 0xa4));
  const dosType = decodePetscii(data.subarray(bamOffset + 0xa5, bamOffset + 0xa7));
  const dosVersion = decodePetscii(data.subarray(bamOffset + 2, bamOffset + 3));
  let freeBlocks = 0;
  for (let track = 1; track <= 35; track += 1) {
    if (track !== 18) {
      freeBlocks += data[bamOffset + 4 + (track - 1) * 4];
    }
  }

  const files = [];
  let scratchedFiles = 0;
  const visitedSectors = new Set();
  let track = directoryTrack;
  let sector = directorySector;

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
        if (data.subarray(entryOffset + 1, entryOffset + 32).some((byte) => byte !== 0)) {
          scratchedFiles += 1;
        }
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

  return {
    diskLabel,
    diskId,
    dosType,
    dosVersion,
    directoryTrack,
    directorySector,
    freeBlocks,
    scratchedFiles,
    files,
  };
}

function clearDirectory(message) {
  diskHeader.textContent = "";
  directoryEntries.textContent = "";
  blocksFree.textContent = "";
  dropPrompt.hidden = true;
  directoryScreen.hidden = true;
  currentDiskInfo = null;
  infoButton.disabled = true;
  closeDiskButton.disabled = true;
  directoryStatus.textContent = message;
}

function showError(message) {
  directoryStatus.textContent = "";
  errorMessage.textContent = message;
  if (!errorDialog.open) {
    errorDialog.showModal();
  }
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

function displayD64(data, fallbackName, source) {
  const result = parseD64(data);
  const label = (result.diskLabel || fallbackName).slice(0, 16).padEnd(16);
  diskHeader.textContent = `0 "${label}" ${result.diskId} ${result.dosType}`;
  directoryEntries.textContent = result.files.map((fileEntry) => {
    const name = fileEntry.name.slice(0, 16);
    const line = `${String(fileEntry.blocks).padEnd(3)}  "${name}"`;
    return `${line.padEnd(30)}${fileEntry.type}`;
  }).join("\n");
  blocksFree.textContent = `${result.freeBlocks} BLOCKS FREE.`;
  directoryScreen.hidden = false;
  directoryStatus.textContent = "";
  currentDiskInfo = { ...result, diskName: result.diskLabel || fallbackName, source };
  infoButton.disabled = false;
  closeDiskButton.disabled = false;
}

async function showSelectedFile(file) {
  if (!file.name.toLowerCase().endsWith(".d64")) {
    d64File.value = "";
    clearDirectory("");
    dropPrompt.hidden = false;
    showError("Please choose a file with the .d64 extension.");
    return;
  }

  clearDirectory("Reading disk image...");

  try {
    const data = new Uint8Array(await file.arrayBuffer());
    displayD64(data, file.name, { kind: "local", fileName: file.name });
  } catch (error) {
    showError(error instanceof Error
      ? `Could not read the selected file: ${error.message}`
      : "Could not read the disk image.");
  }
}

async function loadD64FromUrl(url, source) {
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
    displayD64(data, "D64 image from URL", source);
  } catch (error) {
    showError(error instanceof TypeError
      ? "The browser could not fetch this URL. Check the address, network access, and whether the server allows cross-origin requests (CORS)."
      : error instanceof Error
        ? error.message
        : "An unexpected error occurred while loading the URL.");
  } finally {
    loadUrlButton.disabled = false;
  }
}

d64File.addEventListener("change", () => {
  const [file] = d64File.files;
  if (file) {
    diskMenu.open = false;
    showSelectedFile(file);
  }
});

openLocalButton.addEventListener("click", () => {
  diskMenu.open = false;
  d64File.click();
});

openUrlButton.addEventListener("click", () => {
  diskMenu.open = false;
  urlDialog.showModal();
  d64Url.focus();
});

infoButton.addEventListener("click", () => {
  if (!currentDiskInfo) {
    return;
  }

  diskMenu.open = false;
  const { source } = currentDiskInfo;
  infoSource.textContent = source.kind === "local"
    ? `Local file: ${source.fileName}`
    : `URL: ${source.enteredUrl}`;
  const showFetchedUrl = source.kind === "url" && source.fetchedUrl !== source.enteredUrl;
  infoFetchedUrlRow.hidden = !showFetchedUrl;
  infoFetchedUrl.textContent = showFetchedUrl ? source.fetchedUrl : "";
  infoDiskName.textContent = currentDiskInfo.diskName;
  infoDiskId.textContent = currentDiskInfo.diskId;
  infoDos.textContent = `${currentDiskInfo.dosType} (version byte '${currentDiskInfo.dosVersion}')`;
  infoDirSector.textContent = `${currentDiskInfo.directoryTrack}/${currentDiskInfo.directorySector}`;
  infoTracks.textContent = "35";
  infoBlocksFree.textContent = `${currentDiskInfo.freeBlocks} of 664`;
  infoFiles.textContent = `${currentDiskInfo.files.length} (+${currentDiskInfo.scratchedFiles} scratched)`;
  diskInfoDialog.showModal();
});

closeDiskButton.addEventListener("click", () => {
  diskMenu.open = false;
  d64File.value = "";
  d64Url.value = "";
  clearDirectory("");
  dropPrompt.hidden = false;
});

cancelUrlButton.addEventListener("click", () => {
  urlDialog.close();
});

urlForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let url;
  try {
    url = new URL(d64Url.value);
  } catch {
    showError("Enter a valid URL.");
    return;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    showError("Use an HTTP or HTTPS URL.");
    return;
  }

  urlDialog.close();
  const enteredUrl = d64Url.value;
  const fetchedUrl = normalizeGitHubFileUrl(new URL(url.href));
  loadD64FromUrl(fetchedUrl, { kind: "url", enteredUrl, fetchedUrl });
});

dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropZone.classList.add("dragging");
});

dropZone.addEventListener("dragleave", (event) => {
  if (!dropZone.contains(event.relatedTarget)) {
    dropZone.classList.remove("dragging");
  }
});

dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("dragging");

  const [file] = event.dataTransfer.files;
  if (file) {
    showSelectedFile(file);
  }
});
