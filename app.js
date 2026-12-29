const d64File = document.querySelector("#d64-file");
const dropZone = document.querySelector("#drop-zone");
const errorDialog = document.querySelector("#error-dialog");
const errorMessage = document.querySelector("#error-message");
const diskMenu = document.querySelector(".disk-menu");
const fileMenu = document.querySelector(".file-menu");
const fileMenuSummary = document.querySelector("#file-menu-summary");
const newDiskButton = document.querySelector("#new-disk-button");
const openLocalButton = document.querySelector("#open-local-button");
const openUrlButton = document.querySelector("#open-url-button");
const infoButton = document.querySelector("#info-button");
const renameDiskButton = document.querySelector("#rename-disk-button");
const closeDiskButton = document.querySelector("#close-disk-button");
const deleteFileButton = document.querySelector("#delete-file-button");
const renameFileButton = document.querySelector("#rename-file-button");
const moveFileUpButton = document.querySelector("#move-file-up-button");
const moveFileDownButton = document.querySelector("#move-file-down-button");
const addSeparatorButton = document.querySelector("#add-separator-button");
const downloadDiskButton = document.querySelector("#download-disk-button");
const changedTag = document.querySelector("#changed-tag");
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
const deleteDialog = document.querySelector("#delete-dialog");
const deleteMessage = document.querySelector("#delete-message");
const confirmDeleteButton = document.querySelector("#confirm-delete-button");
const cancelDeleteButton = document.querySelector("#cancel-delete-button");
const renameDialog = document.querySelector("#rename-dialog");
const renameForm = document.querySelector("#rename-form");
const renameName = document.querySelector("#rename-name");
const cancelRenameButton = document.querySelector("#cancel-rename-button");
const renameDiskDialog = document.querySelector("#rename-disk-dialog");
const renameDiskForm = document.querySelector("#rename-disk-form");
const renameDiskName = document.querySelector("#rename-disk-name");
const renameDiskId = document.querySelector("#rename-disk-id");
const cancelRenameDiskButton = document.querySelector("#cancel-rename-disk-button");
const newDiskDialog = document.querySelector("#new-disk-dialog");
const newDiskForm = document.querySelector("#new-disk-form");
const newDiskName = document.querySelector("#new-disk-name");
const newDiskId = document.querySelector("#new-disk-id");
const cancelNewDiskButton = document.querySelector("#cancel-new-disk-button");
const diskHeader = document.querySelector("#disk-header");
const discardChangesDialog = document.querySelector("#discard-changes-dialog");
const directoryStatus = document.querySelector("#directory-status");
const dropPrompt = document.querySelector("#drop-prompt");
const directoryScreen = document.querySelector("#directory-screen");
const directoryEntries = document.querySelector("#directory-entries");
const blocksFree = document.querySelector("#blocks-free");

const directoryTypes = ["DEL", "SEQ", "PRG", "USR", "REL", "Unknown", "Unknown", "Unknown"];
let currentDiskInfo = null;
let currentImage = null;
let selectedFileEntry = null;
let selectedFileRow = null;
let hasUnsavedChanges = false;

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
  const directorySlotOffsets = [];
  const directorySectors = [];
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
    directorySectors.push({ track, sector, offset });
    for (let index = 0; index < 8; index += 1) {
      const entryOffset = offset + 2 + index * 32;
      directorySlotOffsets.push(entryOffset);
      const fileType = data[entryOffset];
      if (fileType === 0) {
        if (data.subarray(entryOffset + 1, entryOffset + 30).some((byte) => byte !== 0)) {
          scratchedFiles += 1;
        }
        continue;
      }

      const name = decodePetscii(data.subarray(entryOffset + 3, entryOffset + 19));
      const blocks = data[entryOffset + 28] | (data[entryOffset + 29] << 8);
      files.push({
        name: name || "(unnamed)",
        type: directoryTypes[fileType & 0x07],
        blocks,
        isSeparator: fileType === 0x80
          && name === "----------------"
          && blocks === 0
          && data[entryOffset + 1] === 0
          && data[entryOffset + 2] === 0,
        entryOffset,
        startTrack: data[entryOffset + 1],
        startSector: data[entryOffset + 2],
        sideSectorTrack: data[entryOffset + 0x15],
        sideSector: data[entryOffset + 0x16],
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
    directorySlotOffsets,
    directorySectors,
    files,
  };
}

function updateFileMenuState() {
  const hasDisk = currentDiskInfo !== null;
  fileMenuSummary.setAttribute("aria-disabled", String(!hasDisk));
  if (!hasDisk) {
    fileMenu.open = false;
  }
  deleteFileButton.disabled = !hasDisk || selectedFileEntry === null;
  renameFileButton.disabled = !hasDisk || selectedFileEntry === null;
  addSeparatorButton.disabled = !hasDisk;
  const selectedFileIndex = hasDisk && selectedFileEntry
    ? currentDiskInfo.files.findIndex((fileEntry) =>
      fileEntry.entryOffset === selectedFileEntry.entryOffset
    )
    : -1;
  moveFileUpButton.disabled = selectedFileIndex <= 0;
  moveFileDownButton.disabled = selectedFileIndex < 0
    || selectedFileIndex === currentDiskInfo.files.length - 1;
  renameDiskButton.disabled = !hasDisk;
  downloadDiskButton.disabled = !hasDisk || !hasUnsavedChanges;
}

function setChanged(changed) {
  hasUnsavedChanges = changed;
  changedTag.hidden = !changed;
  updateFileMenuState();
}

function clearDirectory(message) {
  diskHeader.textContent = "";
  directoryEntries.textContent = "";
  blocksFree.textContent = "";
  dropPrompt.hidden = true;
  directoryScreen.hidden = true;
  currentDiskInfo = null;
  currentImage = null;
  selectedFileEntry = null;
  selectedFileRow = null;
  hasUnsavedChanges = false;
  changedTag.hidden = true;
  infoButton.disabled = true;
  closeDiskButton.disabled = true;
  updateFileMenuState();
  directoryStatus.textContent = message;
}

function showError(message) {
  directoryStatus.textContent = "";
  errorMessage.textContent = message;
  if (!errorDialog.open) {
    errorDialog.showModal();
  }
}

function confirmDiscardChanges() {
  if (!hasUnsavedChanges) {
    return Promise.resolve(true);
  }

  discardChangesDialog.returnValue = "";
  return new Promise((resolve) => {
    discardChangesDialog.addEventListener("close", () => {
      resolve(discardChangesDialog.returnValue === "discard");
    }, { once: true });
    discardChangesDialog.showModal();
  });
}

function collectSectorChain(data, track, sector, visitedSectors) {
  const sectors = [];
  while (track !== 0) {
    const key = `${track}:${sector}`;
    if (visitedSectors.has(key)) {
      throw new Error("The file contains a sector loop or shared sector.");
    }
    visitedSectors.add(key);

    const offset = sectorOffset(track, sector);
    sectors.push({ track, sector });
    track = data[offset];
    sector = data[offset + 1];
  }
  return sectors;
}

function scratchFileEntry(fileEntry) {
  if (!currentImage || !currentDiskInfo) {
    return;
  }

  const visitedSectors = new Set();
  const sectors = collectSectorChain(
    currentImage,
    fileEntry.startTrack,
    fileEntry.startSector,
    visitedSectors
  );
  if (fileEntry.type === "REL") {
    sectors.push(...collectSectorChain(
      currentImage,
      fileEntry.sideSectorTrack,
      fileEntry.sideSector,
      visitedSectors
    ));
  }

  const bamOffset = sectorOffset(18, 0);
  for (const { track, sector } of sectors) {
    const trackBamOffset = bamOffset + 4 + (track - 1) * 4;
    const bitmapOffset = trackBamOffset + 1 + Math.floor(sector / 8);
    const sectorMask = 1 << (sector % 8);
    if ((currentImage[bitmapOffset] & sectorMask) === 0) {
      currentImage[bitmapOffset] |= sectorMask;
      currentImage[trackBamOffset] += 1;
    }
  }

  currentImage[fileEntry.entryOffset] = 0;
  const { source, diskName } = currentDiskInfo;
  setChanged(true);
  displayD64(currentImage, diskName, source);
}

function validatePetsciiCharacters(characters, fieldName) {
  if (characters.some((character) => {
    const code = character.charCodeAt(0);
    return code < 0x20 || code > 0x7e || character === '"';
  })) {
    throw new Error(`${fieldName} must use printable ASCII characters and cannot contain quotes.`);
  }
}

function encodePetsciiCharacters(characters, length) {
  const bytes = new Uint8Array(length).fill(0xa0);
  characters.forEach((character, index) => {
    bytes[index] = character.charCodeAt(0);
  });
  return bytes;
}

function encodePetsciiName(value) {
  const name = value.trim();
  const characters = Array.from(name);
  if (characters.length === 0 || characters.length > 16) {
    throw new Error("Enter a file name between 1 and 16 characters.");
  }
  validatePetsciiCharacters(characters, "File names");
  if (currentDiskInfo.files.some((fileEntry) =>
    fileEntry.entryOffset !== selectedFileEntry.entryOffset
      && fileEntry.name.toUpperCase() === name.toUpperCase()
  )) {
    throw new Error("A file with that name already exists on this disk.");
  }

  return encodePetsciiCharacters(characters, 16);
}

function encodeDiskName(value) {
  const characters = Array.from(value.trim());
  if (characters.length > 16) {
    throw new Error("Disk names can contain at most 16 characters.");
  }
  validatePetsciiCharacters(characters, "Disk names");
  return encodePetsciiCharacters(characters, 16);
}

function encodeDiskId(value) {
  const characters = Array.from(value.trim());
  if (characters.length < 1 || characters.length > 2) {
    throw new Error("Enter a disk ID of one or two characters.");
  }
  validatePetsciiCharacters(characters, "Disk IDs");
  return encodePetsciiCharacters(characters, 2);
}

function createBlankD64(name, id) {
  const diskName = name.trim();
  if (diskName.length === 0 || Array.from(diskName).length > 16) {
    throw new Error("Enter a disk name between 1 and 16 characters.");
  }

  const encodedName = encodeDiskName(diskName);
  const encodedId = encodeDiskId(id);
  const image = new Uint8Array(174848);
  const bamOffset = sectorOffset(18, 0);
  image[bamOffset] = 18;
  image[bamOffset + 1] = 1;
  image[bamOffset + 2] = 0x41;

  for (let track = 1; track <= 35; track += 1) {
    const trackBamOffset = bamOffset + 4 + (track - 1) * 4;
    let freeSectors = 0;
    for (let sector = 0; sector < sectorsOnTrack(track); sector += 1) {
      if (track === 18 && sector < 2) {
        continue;
      }

      freeSectors += 1;
      const bitmapOffset = trackBamOffset + 1 + Math.floor(sector / 8);
      image[bitmapOffset] |= 1 << (sector % 8);
    }
    image[trackBamOffset] = freeSectors;
  }

  image.set(encodedName, bamOffset + 0x90);
  image.fill(0xa0, bamOffset + 0xa0, bamOffset + 0xa5);
  image.set(encodedId, bamOffset + 0xa2);
  image[bamOffset + 0xa5] = 0x32;
  image[bamOffset + 0xa6] = 0x41;
  image[sectorOffset(18, 1) + 1] = 0xff;
  return image;
}

function renameSelectedFile(name) {
  if (!currentImage || !currentDiskInfo || !selectedFileEntry) {
    return;
  }

  const encodedName = encodePetsciiName(name);
  const entryOffset = selectedFileEntry.entryOffset;
  currentImage.set(encodedName, entryOffset + 3);
  const { source, diskName } = currentDiskInfo;
  setChanged(true);
  displayD64(currentImage, diskName, source, entryOffset);
}

function renameDisk(name, id) {
  if (!currentImage || !currentDiskInfo) {
    return;
  }

  const diskName = name.trim();
  const diskId = id.trim();
  const nameChanged = diskName !== currentDiskInfo.diskLabel;
  const idChanged = diskId !== currentDiskInfo.diskId;
  if (!nameChanged && !idChanged) {
    return;
  }

  const encodedName = nameChanged ? encodeDiskName(diskName) : null;
  const encodedId = idChanged ? encodeDiskId(diskId) : null;
  const bamOffset = sectorOffset(18, 0);
  if (encodedName) {
    currentImage.set(encodedName, bamOffset + 0x90);
  }
  if (encodedId) {
    currentImage.set(encodedId, bamOffset + 0xa2);
  }

  const { source, diskName: fallbackName } = currentDiskInfo;
  const selectedEntryOffset = selectedFileEntry?.entryOffset ?? null;
  setChanged(true);
  displayD64(currentImage, fallbackName, source, selectedEntryOffset);
}

function moveSelectedFile(direction) {
  if (!currentImage || !currentDiskInfo || !selectedFileEntry) {
    return;
  }

  const selectedIndex = currentDiskInfo.files.findIndex((fileEntry) =>
    fileEntry.entryOffset === selectedFileEntry.entryOffset
  );
  const adjacentIndex = selectedIndex + direction;
  if (selectedIndex < 0 || adjacentIndex < 0 || adjacentIndex >= currentDiskInfo.files.length) {
    return;
  }

  const selectedEntry = currentDiskInfo.files[selectedIndex];
  const adjacentEntry = currentDiskInfo.files[adjacentIndex];
  // The last slot has only 30 bytes before the next directory sector begins.
  const entryLength = 30;
  const selectedBytes = currentImage.slice(
    selectedEntry.entryOffset,
    selectedEntry.entryOffset + entryLength
  );
  const adjacentBytes = currentImage.slice(
    adjacentEntry.entryOffset,
    adjacentEntry.entryOffset + entryLength
  );
  currentImage.set(adjacentBytes, selectedEntry.entryOffset);
  currentImage.set(selectedBytes, adjacentEntry.entryOffset);

  const { source, diskName } = currentDiskInfo;
  setChanged(true);
  displayD64(currentImage, diskName, source, adjacentEntry.entryOffset);
}

function appendDirectorySector() {
  const lastDirectorySector = currentDiskInfo.directorySectors[
    currentDiskInfo.directorySectors.length - 1
  ];
  if (!lastDirectorySector) {
    throw new Error("The disk directory has no sector to extend.");
  }

  const bamOffset = sectorOffset(18, 0);
  const trackBamOffset = bamOffset + 4 + 17 * 4;
  let newSector = -1;
  let newBitmapOffset = -1;
  let newSectorMask = 0;
  for (let sector = 2; sector < sectorsOnTrack(18); sector += 1) {
    const bitmapOffset = trackBamOffset + 1 + Math.floor(sector / 8);
    const sectorMask = 1 << (sector % 8);
    if ((currentImage[bitmapOffset] & sectorMask) !== 0) {
      newSector = sector;
      newBitmapOffset = bitmapOffset;
      newSectorMask = sectorMask;
      break;
    }
  }

  if (newSector < 0) {
    throw new Error("The directory is full and track 18 has no free sector for another directory sector.");
  }

  const newDirectoryOffset = sectorOffset(18, newSector);
  currentImage[newBitmapOffset] &= ~newSectorMask;
  currentImage[trackBamOffset] -= 1;
  currentImage.fill(0, newDirectoryOffset, newDirectoryOffset + 256);
  currentImage[newDirectoryOffset + 1] = 0xff;
  currentImage[lastDirectorySector.offset] = 18;
  currentImage[lastDirectorySector.offset + 1] = newSector;
  if (currentImage.length === 174848 + 683) {
    currentImage[174848 + newDirectoryOffset / 256] = 1;
  }

  return Array.from({ length: 8 }, (_, index) => newDirectoryOffset + 2 + index * 32);
}

function addDirectorySeparator() {
  if (!currentImage || !currentDiskInfo) {
    return;
  }

  const slotOffsets = currentDiskInfo.directorySlotOffsets.slice();
  let insertionIndex;
  if (selectedFileEntry) {
    const selectedIndex = slotOffsets.indexOf(selectedFileEntry.entryOffset);
    if (selectedIndex < 0) {
      throw new Error("The selected entry is not in the disk directory.");
    }
    insertionIndex = selectedIndex + 1;
  } else {
    const firstEntryOffset = currentDiskInfo.files[0]?.entryOffset;
    const firstEntryIndex = firstEntryOffset === undefined
      ? 0
      : slotOffsets.indexOf(firstEntryOffset);
    if (firstEntryIndex < 0) {
      throw new Error("The first entry is not in the disk directory.");
    }

    insertionIndex = firstEntryIndex;
    for (let index = 0; index < firstEntryIndex; index += 1) {
      if (currentImage[slotOffsets[index]] === 0) {
        insertionIndex = index;
        break;
      }
    }
  }

  let freeIndex = -1;
  for (let index = insertionIndex; index < slotOffsets.length; index += 1) {
    if (currentImage[slotOffsets[index]] === 0) {
      freeIndex = index;
      break;
    }
  }

  if (freeIndex < 0) {
    const newSlots = appendDirectorySector();
    freeIndex = slotOffsets.length;
    slotOffsets.push(...newSlots);
  }

  // Directory entries have 30-byte payloads; copying 32 bytes would cross a sector boundary.
  for (let index = freeIndex; index > insertionIndex; index -= 1) {
    const previousOffset = slotOffsets[index - 1];
    const previousEntry = currentImage.slice(previousOffset, previousOffset + 30);
    currentImage.set(previousEntry, slotOffsets[index]);
  }

  const separator = new Uint8Array(30);
  separator[0] = 0x80;
  separator.set(new Uint8Array(16).fill(0x2d), 3);
  const separatorOffset = slotOffsets[insertionIndex];
  currentImage.set(separator, separatorOffset);

  const { source, diskName } = currentDiskInfo;
  setChanged(true);
  displayD64(currentImage, diskName, source, separatorOffset);
}

function downloadFilename() {
  const source = currentDiskInfo.source;
  const name = source.kind === "local"
    ? source.fileName
    : source.kind === "url"
      ? new URL(source.fetchedUrl).pathname.split("/").pop()
      : null;
  return name && name.toLowerCase().endsWith(".d64")
    ? name
    : `${currentDiskInfo.diskName || "disk-image"}.d64`;
}

function downloadModifiedDisk() {
  if (!currentImage || !currentDiskInfo || !hasUnsavedChanges) {
    return;
  }

  try {
    const blob = new Blob([currentImage], { type: "application/octet-stream" });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = downloadFilename();
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    setChanged(false);
  } catch (error) {
    showError(error instanceof Error
      ? `Could not download the disk image: ${error.message}`
      : "Could not download the disk image.");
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

function displayD64(data, fallbackName, source, selectedEntryOffset = null) {
  const result = parseD64(data);
  const label = (result.diskLabel || fallbackName).slice(0, 16).padEnd(16);
  diskHeader.textContent = `0 "${label}" ${result.diskId} ${result.dosType}`;
  currentImage = data;
  currentDiskInfo = { ...result, diskName: result.diskLabel || fallbackName, source };
  dropPrompt.hidden = true;
  directoryEntries.replaceChildren();
  selectedFileEntry = null;
  selectedFileRow = null;
  for (const fileEntry of result.files) {
    const name = fileEntry.name.slice(0, 16);
    const line = `${String(fileEntry.blocks).padEnd(3)}  "${name}"`;
    const row = document.createElement("button");
    row.type = "button";
    row.className = "file-entry";
    row.setAttribute("aria-pressed", "false");
    row.textContent = `${line.padEnd(24)}${fileEntry.type}`;
    row.addEventListener("click", () => selectFileEntry(fileEntry, row));
    directoryEntries.append(row);
    if (fileEntry.entryOffset === selectedEntryOffset) {
      selectFileEntry(fileEntry, row);
    }
  }
  blocksFree.textContent = `${result.freeBlocks} BLOCKS FREE.`;
  directoryScreen.hidden = false;
  directoryStatus.textContent = "";
  infoButton.disabled = false;
  closeDiskButton.disabled = false;
  updateFileMenuState();
}

function selectFileEntry(fileEntry, row) {
  if (selectedFileRow) {
    selectedFileRow.classList.remove("selected");
    selectedFileRow.setAttribute("aria-pressed", "false");
  }
  selectedFileEntry = fileEntry;
  selectedFileRow = row;
  row.classList.add("selected");
  row.setAttribute("aria-pressed", "true");
  updateFileMenuState();
}

async function showSelectedFile(file, changesConfirmed = false) {
  if (!file.name.toLowerCase().endsWith(".d64")) {
    d64File.value = "";
    showError("Please choose a file with the .d64 extension.");
    return;
  }

  if (!changesConfirmed && !(await confirmDiscardChanges())) {
    d64File.value = "";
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
    showSelectedFile(file, true);
  }
});

openLocalButton.addEventListener("click", async () => {
  diskMenu.open = false;
  if (hasUnsavedChanges && !(await confirmDiscardChanges())) {
    return;
  }
  d64File.click();
});

openUrlButton.addEventListener("click", async () => {
  diskMenu.open = false;
  if (hasUnsavedChanges && !(await confirmDiscardChanges())) {
    return;
  }
  urlDialog.showModal();
  d64Url.focus();
});

fileMenuSummary.addEventListener("click", (event) => {
  if (!currentDiskInfo) {
    event.preventDefault();
  }
});

document.addEventListener("click", (event) => {
  if (!diskMenu.contains(event.target)) {
    diskMenu.open = false;
  }
  if (!fileMenu.contains(event.target)) {
    fileMenu.open = false;
  }
});

infoButton.addEventListener("click", () => {
  if (!currentDiskInfo) {
    return;
  }

  diskMenu.open = false;
  const { source } = currentDiskInfo;
  infoSource.textContent = source.kind === "local"
    ? `Local file: ${source.fileName}`
    : source.kind === "url"
      ? `URL: ${source.enteredUrl}`
      : "New disk image";
  const showFetchedUrl = source.kind === "url" && source.fetchedUrl !== source.enteredUrl;
  infoFetchedUrlRow.hidden = !showFetchedUrl;
  infoFetchedUrl.textContent = showFetchedUrl ? source.fetchedUrl : "";
  infoDiskName.textContent = currentDiskInfo.diskName;
  infoDiskId.textContent = currentDiskInfo.diskId;
  infoDos.textContent = `${currentDiskInfo.dosType} (version byte '${currentDiskInfo.dosVersion}')`;
  infoDirSector.textContent = `${currentDiskInfo.directoryTrack}/${currentDiskInfo.directorySector}`;
  infoTracks.textContent = "35";
  infoBlocksFree.textContent = `${currentDiskInfo.freeBlocks} of 664`;
  const fileCount = currentDiskInfo.files.filter((fileEntry) => !fileEntry.isSeparator).length;
  infoFiles.textContent = `${fileCount} (+${currentDiskInfo.scratchedFiles} scratched)`;
  diskInfoDialog.showModal();
});

newDiskButton.addEventListener("click", async () => {
  diskMenu.open = false;
  if (hasUnsavedChanges && !(await confirmDiscardChanges())) {
    return;
  }

  newDiskName.value = "NEW DISK";
  newDiskId.value = "00";
  newDiskDialog.showModal();
  newDiskName.focus();
  newDiskName.select();
});

newDiskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const name = newDiskName.value.trim();
    const image = createBlankD64(name, newDiskId.value);
    displayD64(image, name, { kind: "new" });
    setChanged(true);
    newDiskDialog.close();
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not create the new disk.");
  }
});

cancelNewDiskButton.addEventListener("click", () => {
  newDiskDialog.close();
});

renameDiskButton.addEventListener("click", () => {
  if (!currentDiskInfo) {
    return;
  }

  diskMenu.open = false;
  renameDiskName.value = currentDiskInfo.diskLabel;
  renameDiskId.value = currentDiskInfo.diskId;
  renameDiskDialog.showModal();
  renameDiskName.focus();
  renameDiskName.select();
});

renameDiskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    renameDisk(renameDiskName.value, renameDiskId.value);
    renameDiskDialog.close();
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not rename the disk.");
  }
});

cancelRenameDiskButton.addEventListener("click", () => {
  renameDiskDialog.close();
});

closeDiskButton.addEventListener("click", async () => {
  if (hasUnsavedChanges && !(await confirmDiscardChanges())) {
    return;
  }

  diskMenu.open = false;
  d64File.value = "";
  d64Url.value = "";
  clearDirectory("");
  dropPrompt.hidden = false;
});

deleteFileButton.addEventListener("click", () => {
  if (!selectedFileEntry) {
    return;
  }

  fileMenu.open = false;
  deleteMessage.textContent = selectedFileEntry.isSeparator
    ? "Remove this directory separator?"
    : `Delete "${selectedFileEntry.name}" and free its disk blocks?`;
  deleteDialog.showModal();
});

confirmDeleteButton.addEventListener("click", () => {
  const fileEntry = selectedFileEntry;
  deleteDialog.close();
  if (!fileEntry) {
    return;
  }

  try {
    scratchFileEntry(fileEntry);
    setChanged(true);
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not delete the selected file.");
  }
});

cancelDeleteButton.addEventListener("click", () => {
  deleteDialog.close();
});

moveFileUpButton.addEventListener("click", () => {
  fileMenu.open = false;
  moveSelectedFile(-1);
});

moveFileDownButton.addEventListener("click", () => {
  fileMenu.open = false;
  moveSelectedFile(1);
});

addSeparatorButton.addEventListener("click", () => {
  fileMenu.open = false;
  try {
    addDirectorySeparator();
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not add the directory separator.");
  }
});

renameFileButton.addEventListener("click", () => {
  if (!selectedFileEntry) {
    return;
  }

  fileMenu.open = false;
  renameName.value = selectedFileEntry.name;
  renameDialog.showModal();
  renameName.focus();
  renameName.select();
});

renameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    renameSelectedFile(renameName.value);
    renameDialog.close();
    setChanged(true);
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not rename the selected file.");
  }
});

cancelRenameButton.addEventListener("click", () => {
  renameDialog.close();
});

downloadDiskButton.addEventListener("click", () => {
  fileMenu.open = false;
  diskMenu.open = false;
  downloadModifiedDisk();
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
