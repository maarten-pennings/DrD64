const errorDialog = document.querySelector("#error-dialog");
const errorMessage = document.querySelector("#error-message");
const keyBindingsDialog = document.querySelector("#key-bindings-dialog");
const keyBindingsList = document.querySelector("#key-bindings-list");
const aboutDialog = document.querySelector("#about-dialog");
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
const infoBlocks = document.querySelector("#info-blocks");
const infoFiles = document.querySelector("#info-files");
const viewBlockDialog = document.querySelector("#view-block-dialog");
const viewBlockForm = document.querySelector("#view-block-form");
const viewBlockTrack = document.querySelector("#view-block-track");
const viewBlockSector = document.querySelector("#view-block-sector");
const viewBlockMaxSector = document.querySelector("#view-block-max-sector");
const cancelViewBlockButton = document.querySelector("#cancel-view-block-button");
const filePropertiesDialog = document.querySelector("#file-properties-dialog");
const filePropertiesName = document.querySelector("#file-properties-name");
const filePropertiesType = document.querySelector("#file-properties-type");
const filePropertiesBlocks = document.querySelector("#file-properties-blocks");
const filePropertiesBytes = document.querySelector("#file-properties-bytes");
const filePropertiesLoadRow = document.querySelector("#file-properties-load-row");
const filePropertiesLoad = document.querySelector("#file-properties-load");
const filePropertiesBasicHint = document.querySelector("#file-properties-basic-hint");
const filePropertiesDump = document.querySelector("#file-properties-dump");
const tidyDialog = document.querySelector("#tidy-dialog");
const tidyForm = document.querySelector("#tidy-form");
const cancelTidyButton = document.querySelector("#cancel-tidy-button");
const tidySummaryDialog = document.querySelector("#tidy-summary-dialog");
const tidySummarySplatCount = document.querySelector("#tidy-summary-splat-count");
const tidySummarySplatFiles = document.querySelector("#tidy-summary-splat-files");
const tidySummaryScratched = document.querySelector("#tidy-summary-scratched");
const tidySummaryOrphaned = document.querySelector("#tidy-summary-orphaned");
const tidySummaryZeroed = document.querySelector("#tidy-summary-zeroed");
const tidySummarySlack = document.querySelector("#tidy-summary-slack");
const tidySummaryMoved = document.querySelector("#tidy-summary-moved");
const deleteDialog = document.querySelector("#delete-dialog");
const deleteMessage = document.querySelector("#delete-message");
const confirmDeleteButton = document.querySelector("#confirm-delete-button");
const cancelDeleteButton = document.querySelector("#cancel-delete-button");
const renameDialog = document.querySelector("#rename-dialog");
const renameForm = document.querySelector("#rename-form");
const renameName = document.querySelector("#rename-name");
const renameLowercaseWarning = document.querySelector("#rename-lowercase-warning");
const cancelRenameButton = document.querySelector("#cancel-rename-button");
const uploadDialog = document.querySelector("#upload-dialog");
const uploadForm = document.querySelector("#upload-form");
const uploadLocalName = document.querySelector("#upload-local-name");
const uploadName = document.querySelector("#upload-name");
const uploadType = document.querySelector("#upload-type");
const uploadLowercaseWarning = document.querySelector("#upload-lowercase-warning");
const cancelUploadButton = document.querySelector("#cancel-upload-button");
const confirmUploadButton = document.querySelector("#confirm-upload-button");
const renameDiskDialog = document.querySelector("#rename-disk-dialog");
const renameDiskForm = document.querySelector("#rename-disk-form");
const renameDiskName = document.querySelector("#rename-disk-name");
const renameDiskId = document.querySelector("#rename-disk-id");
const renameDiskLowercaseWarning = document.querySelector("#rename-disk-lowercase-warning");
const cancelRenameDiskButton = document.querySelector("#cancel-rename-disk-button");
const newDiskDialog = document.querySelector("#new-disk-dialog");
const newDiskForm = document.querySelector("#new-disk-form");
const newDiskName = document.querySelector("#new-disk-name");
const newDiskId = document.querySelector("#new-disk-id");
const newDiskLowercaseWarning = document.querySelector("#new-disk-lowercase-warning");
const cancelNewDiskButton = document.querySelector("#cancel-new-disk-button");
const discardChangesDialog = document.querySelector("#discard-changes-dialog");

const dialogCancelButtons = new Map([
  [urlDialog, cancelUrlButton],
  [viewBlockDialog, cancelViewBlockButton],
  [tidyDialog, cancelTidyButton],
  [newDiskDialog, cancelNewDiskButton],
  [renameDiskDialog, cancelRenameDiskButton],
  [deleteDialog, cancelDeleteButton],
  [renameDialog, cancelRenameButton],
  [uploadDialog, cancelUploadButton],
  [discardChangesDialog, discardChangesDialog.querySelector('button[value="keep"]')],
]);

const shortcuts = [
  { action: "new-disk", keys: ["n"], label: "n" },
  { action: "open-local", keys: ["o"], label: "o" },
  { action: "open-url", keys: ["O"], label: "O" },
  { action: "download-disk", keys: ["Ctrl+s", "D"], label: "Ctrl+S, D" },
  { action: "info", keys: ["i"], label: "i" },
  { action: "view-disk", keys: ["m"], label: "m" },
  { action: "view-block", keys: ["b"], label: "b" },
  { action: "rename-disk", keys: ["R"], label: "R" },
  { action: "tidy-disk", keys: ["t"], label: "t" },
  { action: "close-disk", keys: ["x"], label: "x" },
  { action: "delete-file", keys: ["Delete", "e"], label: "Del, e" },
  { action: "rename-file", keys: ["F2", "r"], label: "F2, r" },
  { action: "toggle-lock", keys: ["l"], label: "l" },
  { action: "copy-to-other", keys: ["c"], label: "c" },
  { action: "upload-file", keys: ["u"], label: "u" },
  { action: "download-file", keys: ["d"], label: "d" },
  { action: "view-file", keys: ["v"], label: "v" },
  { action: "move-file-up", keys: ["Ctrl+ArrowUp"], label: "Ctrl+Up" },
  { action: "move-file-down", keys: ["Ctrl+ArrowDown"], label: "Ctrl+Down" },
  { action: "add-separator", keys: ["s"], label: "s" },
  { action: "add-hello-prg", keys: ["h"], label: "h" },
  { action: "file-properties", keys: ["p"], label: "p" },
  { action: "help", keys: ["?"], label: "?" },
  { action: "key-bindings", keys: ["k"], label: "k" },
  { action: "about", keys: ["a"], label: "a" },
];

function createDrive(root) {
  const action = (name) => root.querySelector(`[data-action="${name}"]`);
  return {
    root,
    elements: {
      diskMenu: root.querySelector(".disk-menu"),
      fileMenu: root.querySelector(".file-menu"),
      helpMenu: root.querySelector(".help-menu"),
      d64File: root.querySelector(".d64-file"),
      uploadFile: root.querySelector(".upload-file"),
      newDiskButton: action("new-disk"),
      openLocalButton: action("open-local"),
      openUrlButton: action("open-url"),
      downloadDiskButton: action("download-disk"),
      infoButton: action("info"),
      viewDiskButton: action("view-disk"),
      viewBlockButton: action("view-block"),
      renameDiskButton: action("rename-disk"),
      tidyDiskButton: action("tidy-disk"),
      closeDiskButton: action("close-disk"),
      deleteFileButton: action("delete-file"),
      renameFileButton: action("rename-file"),
      toggleLockButton: action("toggle-lock"),
      uploadFileButton: action("upload-file"),
      downloadFileButton: action("download-file"),
      viewFileButton: action("view-file"),
      moveFileUpButton: action("move-file-up"),
      moveFileDownButton: action("move-file-down"),
      copyToOtherButton: action("copy-to-other"),
      addSeparatorButton: action("add-separator"),
      addHelloPrgButton: action("add-hello-prg"),
      filePropertiesButton: action("file-properties"),
      keyfocusTag: root.querySelector(".keyfocus-tag"),
      changedTag: root.querySelector(".changed-tag"),
      directoryStatus: root.querySelector(".directory-status"),
      dropPrompt: root.querySelector(".drop-prompt"),
      directoryScreen: root.querySelector(".c64-screen"),
      diskHeader: root.querySelector(".disk-header"),
      directoryEntries: root.querySelector(".directory-entries"),
      blocksFree: root.querySelector(".blocks-free"),
      dropZone: root.querySelector(".disk-pane"),
    },
    currentDiskInfo: null,
    currentImage: null,
    selectedFileEntry: null,
    selectedFileRow: null,
    hasUnsavedChanges: false,
    pendingUpload: null,
  };
}

const drives = Array.from(document.querySelectorAll(".drive"), createDrive);
let activeDrive = null;
let keyfocusDrive = drives[0];
let dialogDrive = null;
let uploadContext = null;

let diskMenu;
let fileMenu;
let d64File;
let infoButton;
let viewDiskButton;
let viewBlockButton;
let renameDiskButton;
let tidyDiskButton;
let closeDiskButton;
let deleteFileButton;
let renameFileButton;
let toggleLockButton;
let uploadFileButton;
let downloadFileButton;
let viewFileButton;
let moveFileUpButton;
let moveFileDownButton;
let addSeparatorButton;
let addHelloPrgButton;
let filePropertiesButton;
let downloadDiskButton;
let changedTag;
let directoryStatus;
let dropPrompt;
let directoryScreen;
let diskHeader;
let directoryEntries;
let blocksFree;

const directoryTypes = ["DEL", "SEQ", "PRG", "USR", "REL", "Unknown", "Unknown", "Unknown"];
let currentDiskInfo = null;
let currentImage = null;
let selectedFileEntry = null;
let selectedFileRow = null;
let hasUnsavedChanges = false;

function warnBeforeUnload(event) {
  event.preventDefault();
  event.returnValue = "";
}

function saveActiveDriveState() {
  if (activeDrive) {
    Object.assign(activeDrive, {
      currentDiskInfo,
      currentImage,
      selectedFileEntry,
      selectedFileRow,
      hasUnsavedChanges,
    });
  }
  if (drives.some((drive) => drive.hasUnsavedChanges)) {
    window.addEventListener("beforeunload", warnBeforeUnload);
  } else {
    window.removeEventListener("beforeunload", warnBeforeUnload);
  }
}

function activateDrive(drive) {
  if (!drive || activeDrive === drive) {
    return;
  }

  saveActiveDriveState();
  activeDrive = drive;
  currentDiskInfo = drive.currentDiskInfo;
  currentImage = drive.currentImage;
  selectedFileEntry = drive.selectedFileEntry;
  selectedFileRow = drive.selectedFileRow;
  hasUnsavedChanges = drive.hasUnsavedChanges;

  ({
    diskMenu,
    fileMenu,
    d64File,
    infoButton,
    viewDiskButton,
    viewBlockButton,
    renameDiskButton,
    tidyDiskButton,
    closeDiskButton,
    deleteFileButton,
    renameFileButton,
    toggleLockButton,
    uploadFileButton,
    downloadFileButton,
    viewFileButton,
    moveFileUpButton,
    moveFileDownButton,
    addSeparatorButton,
    addHelloPrgButton,
    filePropertiesButton,
    downloadDiskButton,
    changedTag,
    directoryStatus,
    dropPrompt,
    directoryScreen,
    diskHeader,
    directoryEntries,
    blocksFree,
  } = drive.elements);
  updateFileMenuState();
}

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
        isSplat: (fileType & 0x80) === 0,
        isLocked: (fileType & 0x40) !== 0,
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
  saveActiveDriveState();
  const hasDisk = currentDiskInfo !== null;
  deleteFileButton.disabled = !hasDisk || selectedFileEntry === null;
  renameFileButton.disabled = !hasDisk || selectedFileEntry === null;
  toggleLockButton.disabled = !hasDisk || !selectedFileEntry || selectedFileEntry.isSeparator;
  uploadFileButton.disabled = !hasDisk;
  downloadFileButton.disabled = !hasDisk || !selectedFileEntry || selectedFileEntry.isSeparator;
  viewFileButton.disabled = !hasDisk || !selectedFileEntry || selectedFileEntry.isSeparator;
  filePropertiesButton.disabled = !hasDisk || !selectedFileEntry || selectedFileEntry.isSeparator;
  addSeparatorButton.disabled = !hasDisk;
  addHelloPrgButton.disabled = !hasDisk;
  const selectedFileIndex = hasDisk && selectedFileEntry
    ? currentDiskInfo.files.findIndex((fileEntry) =>
      fileEntry.entryOffset === selectedFileEntry.entryOffset
    )
    : -1;
  moveFileUpButton.disabled = selectedFileIndex <= 0;
  moveFileDownButton.disabled = selectedFileIndex < 0
    || selectedFileIndex === currentDiskInfo.files.length - 1;
  renameDiskButton.disabled = !hasDisk;
  tidyDiskButton.disabled = !hasDisk;
  downloadDiskButton.disabled = !hasDisk;
  infoButton.disabled = !hasDisk;
  viewDiskButton.disabled = !hasDisk;
  viewBlockButton.disabled = !hasDisk;
  closeDiskButton.disabled = !hasDisk;
  for (const drive of drives) {
    const targetDrive = drives.find((candidate) => candidate !== drive);
    const sourceDiskInfo = drive === activeDrive ? currentDiskInfo : drive.currentDiskInfo;
    const sourceFileEntry = drive === activeDrive ? selectedFileEntry : drive.selectedFileEntry;
    const targetDiskInfo = targetDrive === activeDrive
      ? currentDiskInfo
      : targetDrive?.currentDiskInfo;
    drive.elements.copyToOtherButton.disabled = !sourceDiskInfo
      || !sourceFileEntry
      || sourceFileEntry.isSeparator
      || !targetDiskInfo;
  }
  saveActiveDriveState();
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
  activeDrive.elements.dropZone.classList.remove("has-disk");
  directoryScreen.hidden = true;
  currentDiskInfo = null;
  currentImage = null;
  selectedFileEntry = null;
  selectedFileRow = null;
  hasUnsavedChanges = false;
  changedTag.hidden = true;
  updateFileMenuState();
  directoryStatus.textContent = message;
  saveActiveDriveState();
}

function showError(message, drive = activeDrive) {
  if (drive) {
    activateDrive(drive);
    directoryStatus.textContent = "";
  }
  errorMessage.textContent = message;
  if (!errorDialog.open) {
    errorDialog.showModal();
  }
}

function confirmDiscardChanges(drive = activeDrive) {
  activateDrive(drive);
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

function getFileProperties(data, fileEntry) {
  const visited = new Set();
  const sectors = collectSectorChain(data, fileEntry.startTrack, fileEntry.startSector, visited);
  const sideSectors = fileEntry.type === "REL"
    ? collectSectorChain(data, fileEntry.sideSectorTrack, fileEntry.sideSector, visited)
    : [];
  let bytes = 0;
  if (sectors.length) {
    const last = sectors[sectors.length - 1];
    const lastLength = data[sectorOffset(last.track, last.sector) + 1];
    if (lastLength === 0) {
      throw new Error("The file's final sector has an invalid byte count.");
    }
    bytes = (sectors.length - 1) * 254 + lastLength - 1;
  }
  const contents = new Uint8Array(bytes);
  sectors.forEach(({ track, sector }, index) => {
    const offset = sectorOffset(track, sector) + 2;
    const length = Math.min(254, bytes - index * 254);
    contents.set(data.subarray(offset, offset + length), index * 254);
  });
  let loadAddress = null;
  if (fileEntry.type === "PRG" && bytes >= 2) {
    loadAddress = contents[0] | (contents[1] << 8);
  }
  return {
    typeCode: data[fileEntry.entryOffset],
    blocks: sectors.length + sideSectors.length,
    bytes,
    slack: sectors.length * 254 - bytes,
    loadAddress,
    contents,
  };
}

function basicLineLinkOffsets(contents) {
  const links = new Set();
  if (contents.length < 9) {
    return links;
  }
  const loadAddress = contents[0] | (contents[1] << 8);
  let offset = 2;
  let previousLineNumber = -1;
  while (offset + 1 < contents.length) {
    const nextAddress = contents[offset] | (contents[offset + 1] << 8);
    if (nextAddress === 0) {
      if (previousLineNumber >= 0) {
        links.add(offset);
        links.add(offset + 1);
        return links;
      }
      break;
    }
    const nextOffset = 2 + nextAddress - loadAddress;
    if (offset + 4 >= contents.length || nextOffset < offset + 5 || nextOffset + 1 >= contents.length) {
      break;
    }
    const lineNumber = contents[offset + 2] | (contents[offset + 3] << 8);
    if (lineNumber <= previousLineNumber || lineNumber > 63999
        || contents[nextOffset - 1] !== 0
        || contents.subarray(offset + 4, nextOffset - 1).includes(0)) {
      break;
    }
    links.add(offset);
    links.add(offset + 1);
    previousLineNumber = lineNumber;
    offset = nextOffset;
  }
  return new Set();
}

function formatFileHexDump(contents, linkOffsets = new Set()) {
  const result = document.createDocumentFragment();
  if (contents.length === 0) {
    result.append("(empty file)");
    return result;
  }
  const lineCount = Math.ceil(contents.length / 16);
  const offsetWidth = Math.max(4, (contents.length - 1).toString(16).length);
  for (let line = 0; line < lineCount; line += 1) {
    if (line > 0) {
      result.append("\n");
    }
    if (lineCount > 7 && line === 5) {
      result.append("...\n");
      line = lineCount - 2;
    }
    const offset = line * 16;
    result.append(`${offset.toString(16).toUpperCase().padStart(offsetWidth, "0")}: `);
    let highlighted = null;
    for (let index = offset; index < Math.min(offset + 16, contents.length); index += 1) {
      const isLink = linkOffsets.has(index);
      if (index > offset) {
        (isLink && highlighted ? highlighted : result).append(" ");
      }
      if (isLink) {
        if (!highlighted) {
          highlighted = document.createElement("span");
          highlighted.className = "basic-line-link";
          highlighted.title = "BASIC line link";
          result.append(highlighted);
        }
        highlighted.append(contents[index].toString(16).toUpperCase().padStart(2, "0"));
      } else {
        highlighted = null;
        result.append(contents[index].toString(16).toUpperCase().padStart(2, "0"));
      }
    }
  }
  return result;
}

function analyzeDiskBlocks(data, diskInfo) {
  const fileSectors = new Set();
  for (const file of diskInfo.files) {
    collectSectorChain(data, file.startTrack, file.startSector, fileSectors);
    if (file.type === "REL") {
      collectSectorChain(data, file.sideSectorTrack, file.sideSector, fileSectors);
    }
  }

  const directorySectors = new Set(diskInfo.directorySectors.map(({ track, sector }) =>
    sectorKey(track, sector)
  ));
  const orphanSectors = [];
  const counts = { bam: 0, dir: 0, data: 0, orphan: 0, free: 0, total: 0 };
  const bamOffset = sectorOffset(18, 0);
  for (let track = 1; track <= 35; track += 1) {
    const trackBamOffset = bamOffset + 4 + (track - 1) * 4;
    let bitmapFreeCount = 0;
    for (let sector = 0; sector < sectorsOnTrack(track); sector += 1) {
      const key = sectorKey(track, sector);
      const isBam = track === 18 && sector === 0;
      const isDirectory = directorySectors.has(key);
      const isData = fileSectors.has(key);
      const isFree = (data[trackBamOffset + 1 + Math.floor(sector / 8)]
        & (1 << (sector % 8))) !== 0;
      if (isFree) {
        bitmapFreeCount += 1;
      }
      if ((isBam && (isDirectory || isData))
          || (isDirectory && isData)
          || (isFree && (isBam || isDirectory || isData))) {
        throw new Error(`Conflicting allocation for track ${track}, sector ${sector}.`);
      }
      if (isBam) {
        counts.bam += 1;
      } else if (isDirectory || (track === 18 && isFree)) {
        counts.dir += 1;
      } else if (isData) {
        counts.data += 1;
      } else if (isFree) {
        counts.free += 1;
      } else {
        counts.orphan += 1;
        orphanSectors.push({ track, sector });
      }
      counts.total += 1;
    }
    if (bitmapFreeCount !== data[trackBamOffset]) {
      throw new Error(`Track ${track} has an inconsistent BAM free-sector count.`);
    }
  }
  return { counts, directorySectors, orphanSectors };
}

function countDiskBlocks(data, diskInfo) {
  return analyzeDiskBlocks(data, diskInfo).counts;
}

function formatDiskSource(source) {
  return source.kind === "local"
    ? `${source.fileName} (local file)`
    : source.kind === "url"
      ? `${source.enteredUrl} (URL)`
      : "New disk image";
}

function collectFileSectors(data, file) {
  const visited = new Set();
  const sectors = collectSectorChain(data, file.startTrack, file.startSector, visited);
  if (file.type === "REL") {
    sectors.push(...collectSectorChain(data, file.sideSectorTrack, file.sideSector, visited));
  }
  return sectors;
}

function formatFileBlockReference(fileIndex, blockIndex, { track, sector }) {
  return `f${String(fileIndex).padStart(3, "0")}b${String(blockIndex).padStart(3, "0")}:t${String(track).padStart(2, "0")}s${String(sector).padStart(2, "0")}`;
}

function formatDiskView(data, diskInfo) {
  const files = diskInfo.files.filter((file) => !file.isSeparator);
  if (files.length > 1000) {
    throw new Error("Cannot view a disk with more than 1000 files.");
  }
  const allocation = analyzeDiskBlocks(data, diskInfo);
  const cells = new Map();
  cells.set(sectorKey(18, 0), "bam");
  diskInfo.directorySectors.forEach(({ track, sector }, index) => {
    cells.set(sectorKey(track, sector), `d${String(index).padStart(2, "0")}`);
  });
  for (const { track, sector } of allocation.orphanSectors) {
    cells.set(sectorKey(track, sector), "orphan");
  }

  const fileLines = files.map((file, fileIndex) => {
    const sectors = collectFileSectors(data, file);
    const fileLabel = `f${String(fileIndex).padStart(3, "0")}`;
    const blockLabels = sectors.map((location, blockIndex) => {
      const reference = formatFileBlockReference(fileIndex, blockIndex, location);
      cells.set(sectorKey(location.track, location.sector), reference.split(":")[0]);
      return reference;
    });
    return `${fileLabel} ${file.name.padEnd(16)} ${blockLabels.join(" ")}`.trimEnd();
  });

  const border = (count) => `+---+${"--------+".repeat(count)}`;
  const lines = [
    border(21),
    `|   |${Array.from({ length: 21 }, (_, sector) =>
      `s${String(sector).padStart(2, "0")}`.padEnd(8)
    ).join("|")}|`,
    border(21),
  ];
  for (let track = 1; track <= 35; track += 1) {
    const count = sectorsOnTrack(track);
    const row = Array.from({ length: count }, (_, sector) =>
      (cells.get(sectorKey(track, sector)) || "").padEnd(8)
    );
    lines.push(`|t${String(track).padStart(2, "0")}|${row.join("|")}|`);
    if ([17, 24, 30, 35].includes(track)) {
      lines.push(border(count));
    }
  }
  lines.push("", ...fileLines);
  return `${lines.join("\n")}\n`;
}

function openDiskView(data, diskInfo) {
  const text = `${formatDiskSource(diskInfo.source)}\n\n${formatDiskView(data, diskInfo)}`;
  openTextView(text, "disk view");
}

function openTextView(text, description) {
  const objectUrl = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const view = window.open("about:blank", "_blank");
  if (!view) {
    URL.revokeObjectURL(objectUrl);
    throw new Error(`Could not open the ${description}. Check whether pop-ups are blocked.`);
  }
  view.opener = null;
  view.location.replace(objectUrl);
}

function formatBlockView(data, diskInfo, track, sector) {
  if (!Number.isInteger(track) || track < 1 || track > 35) {
    throw new Error("Track must be an integer from 1 to 35.");
  }
  const maxSector = sectorsOnTrack(track) - 1;
  if (!Number.isInteger(sector) || sector < 0 || sector > maxSector) {
    throw new Error(`Sector must be an integer from 0 to ${maxSector} for track ${track}.`);
  }
  const lines = [
    `Disk ${formatDiskSource(diskInfo.source)}`,
    `Track ${String(track).padStart(2, "0")} Sector ${String(sector).padStart(2, "0")}`,
    "",
    formatBlockDump(data, track, sector),
  ];
  return `${lines.join("\n")}\n`;
}

function formatBlockDump(data, track, sector) {
  const offset = sectorOffset(track, sector);
  const lines = [];
  for (let index = 0; index < 256; index += 16) {
    const bytes = data.subarray(offset + index, offset + index + 16);
    const hex = Array.from(bytes, (byte) => byte.toString(16).toUpperCase().padStart(2, "0"));
    const ascii = Array.from(bytes, (byte) =>
      byte >= 0x20 && byte <= 0x7e ? String.fromCharCode(byte) : "."
    ).join("");
    lines.push(`${index.toString(16).toUpperCase().padStart(2, "0")}: ${hex.slice(0, 8).join(" ")} - ${hex.slice(8).join(" ")} |${ascii}|`);
  }
  return lines.join("\n");
}

function formatFileView(data, diskInfo, file) {
  const sectors = collectFileSectors(data, file);
  const lines = [
    `Disk ${formatDiskSource(diskInfo.source)}`,
    `File ${file.name}`,
  ];
  sectors.forEach(({ track, sector }, index) => {
    lines.push(
      "",
      `Track ${String(track).padStart(2, "0")} Sector ${String(sector).padStart(2, "0")} Block ${String(index).padStart(3, "0")}`,
      formatBlockDump(data, track, sector)
    );
  });
  return `${lines.join("\n")}\n`;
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

function containsLowercase(value) {
  return /[a-z]/.test(value);
}

function updateNewDiskLowercaseWarning() {
  newDiskLowercaseWarning.hidden = !(
    containsLowercase(newDiskName.value) || containsLowercase(newDiskId.value)
  );
}

function encodePetsciiCharacters(characters, length) {
  const bytes = new Uint8Array(length).fill(0xa0);
  characters.forEach((character, index) => {
    bytes[index] = character.charCodeAt(0);
  });
  return bytes;
}

function encodePetsciiName(value, ignoredEntryOffset = null) {
  const name = value.trim();
  const characters = Array.from(name);
  if (characters.length === 0 || characters.length > 16) {
    throw new Error("Enter a file name between 1 and 16 characters.");
  }
  validatePetsciiCharacters(characters, "File names");
  if (currentDiskInfo.files.some((fileEntry) =>
    fileEntry.entryOffset !== ignoredEntryOffset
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

  const encodedName = encodePetsciiName(name, selectedFileEntry.entryOffset);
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

function toggleSelectedFileLock() {
  if (!currentImage || !currentDiskInfo || !selectedFileEntry || selectedFileEntry.isSeparator) {
    return;
  }

  const entryOffset = selectedFileEntry.entryOffset;
  const { source, diskName } = currentDiskInfo;
  currentImage[entryOffset] ^= 0x40;
  displayD64(currentImage, diskName, source, entryOffset);
  setChanged(true);
}

function isUsableSector(data, offset) {
  return data.length !== 174848 + 683 || data[174848 + offset / 256] === 1;
}

function findFreeSectorOnTrack(track, firstSector = 0, avoidBadSectors = false) {
  const bamOffset = sectorOffset(18, 0);
  const trackBamOffset = bamOffset + 4 + (track - 1) * 4;
  for (let sector = firstSector; sector < sectorsOnTrack(track); sector += 1) {
    const bitmapOffset = trackBamOffset + 1 + Math.floor(sector / 8);
    const sectorMask = 1 << (sector % 8);
    if ((currentImage[bitmapOffset] & sectorMask) !== 0) {
      if (currentImage[trackBamOffset] === 0) {
        throw new Error(`Track ${track} has an inconsistent BAM free-sector count.`);
      }
      if (avoidBadSectors && !isUsableSector(currentImage, sectorOffset(track, sector))) {
        continue;
      }
      return {
        track,
        sector,
        offset: sectorOffset(track, sector),
        trackBamOffset,
        bitmapOffset,
        sectorMask,
      };
    }
  }

  return null;
}

function markSectorAllocated(freeSector) {
  if ((currentImage[freeSector.bitmapOffset] & freeSector.sectorMask) === 0
      || currentImage[freeSector.trackBamOffset] === 0) {
    throw new Error("The BAM no longer marks the selected sector as free.");
  }
  currentImage[freeSector.bitmapOffset] &= ~freeSector.sectorMask;
  currentImage[freeSector.trackBamOffset] -= 1;
}

function findFreeProgramSector() {
  for (let track = 1; track <= 35; track += 1) {
    if (track === 18) {
      continue;
    }
    const freeSector = findFreeSectorOnTrack(track);
    if (freeSector) {
      return freeSector;
    }
  }

  throw new Error("There are no free disk sectors for hello.prg.");
}

function appendDirectorySector(directorySector = null) {
  const lastDirectorySector = currentDiskInfo.directorySectors[
    currentDiskInfo.directorySectors.length - 1
  ];
  if (!lastDirectorySector) {
    throw new Error("The disk directory has no sector to extend.");
  }

  const freeDirectorySector = directorySector || findFreeSectorOnTrack(18, 2);
  if (!freeDirectorySector) {
    throw new Error("The directory is full and track 18 has no free sector for another directory sector.");
  }

  markSectorAllocated(freeDirectorySector);
  const newDirectoryOffset = freeDirectorySector.offset;
  currentImage.fill(0, newDirectoryOffset, newDirectoryOffset + 256);
  currentImage[newDirectoryOffset + 1] = 0xff;
  currentImage[lastDirectorySector.offset] = 18;
  currentImage[lastDirectorySector.offset + 1] = freeDirectorySector.sector;
  if (currentImage.length === 174848 + 683) {
    currentImage[174848 + newDirectoryOffset / 256] = 1;
  }

  return Array.from({ length: 8 }, (_, index) => newDirectoryOffset + 2 + index * 32);
}

function getDirectoryInsertionPlan(defaultPosition = "first", avoidBadSectors = false) {
  const slotOffsets = currentDiskInfo.directorySlotOffsets.slice();
  let insertionIndex;
  if (selectedFileEntry) {
    const selectedIndex = slotOffsets.indexOf(selectedFileEntry.entryOffset);
    if (selectedIndex < 0) {
      throw new Error("The selected entry is not in the disk directory.");
    }
    insertionIndex = selectedIndex + 1;
  } else if (defaultPosition === "end") {
    const lastEntry = currentDiskInfo.files[currentDiskInfo.files.length - 1];
    const lastEntryIndex = lastEntry
      ? slotOffsets.indexOf(lastEntry.entryOffset)
      : -1;
    if (lastEntry && lastEntryIndex < 0) {
      throw new Error("The last entry is not in the disk directory.");
    }
    insertionIndex = lastEntry ? lastEntryIndex + 1 : 0;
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

  const directorySector = freeIndex < 0
    ? findFreeSectorOnTrack(18, 2, avoidBadSectors)
    : null;
  if (freeIndex < 0 && !directorySector) {
    throw new Error(`The directory is full and track 18 has no ${avoidBadSectors ? "usable " : ""}free sector for another directory sector.`);
  }

  return { slotOffsets, insertionIndex, freeIndex, directorySector };
}

function insertDirectoryEntry(entryBytes, insertionPlan) {
  const { slotOffsets, insertionIndex } = insertionPlan;
  let { freeIndex } = insertionPlan;
  if (freeIndex < 0) {
    const newSlots = appendDirectorySector(insertionPlan.directorySector);
    freeIndex = slotOffsets.length;
    slotOffsets.push(...newSlots);
  }

  // Directory entries have 30-byte payloads; copying 32 bytes would cross a sector boundary.
  for (let index = freeIndex; index > insertionIndex; index -= 1) {
    const previousOffset = slotOffsets[index - 1];
    const previousEntry = currentImage.slice(previousOffset, previousOffset + 30);
    currentImage.set(previousEntry, slotOffsets[index]);
  }

  const entryOffset = slotOffsets[insertionIndex];
  currentImage.set(entryBytes, entryOffset);
  return entryOffset;
}

function findFreeDataSectors(requiredCount, { avoidBadSectors = false, diskDescription = "other disk" } = {}) {
  if (requiredCount === 0) {
    return [];
  }

  const freeSectors = [];
  const bamOffset = sectorOffset(18, 0);
  for (let track = 1; track <= 35; track += 1) {
    if (track === 18) {
      continue;
    }

    const trackBamOffset = bamOffset + 4 + (track - 1) * 4;
    let bitmapFreeCount = 0;
    for (let sector = 0; sector < sectorsOnTrack(track); sector += 1) {
      const bitmapOffset = trackBamOffset + 1 + Math.floor(sector / 8);
      const sectorMask = 1 << (sector % 8);
      if ((currentImage[bitmapOffset] & sectorMask) === 0) {
        continue;
      }
      if (currentImage[trackBamOffset] === 0) {
        throw new Error(`Track ${track} has an inconsistent BAM free-sector count.`);
      }

      bitmapFreeCount += 1;
      if (freeSectors.length < requiredCount
          && (!avoidBadSectors || isUsableSector(currentImage, sectorOffset(track, sector)))) {
        freeSectors.push({
          track,
          sector,
          offset: sectorOffset(track, sector),
          trackBamOffset,
          bitmapOffset,
          sectorMask,
        });
      }
    }

    if (bitmapFreeCount !== currentImage[trackBamOffset]) {
      throw new Error(`Track ${track} has an inconsistent BAM free-sector count.`);
    }
  }

  if (freeSectors.length < requiredCount) {
    throw new Error(`The ${diskDescription} does not have enough ${avoidBadSectors ? "usable " : ""}free blocks for this file.`);
  }

  return freeSectors;
}

function sectorKey(track, sector) {
  return `${track}:${sector}`;
}

function buildSectorMap(sourceSectors, targetSectors) {
  return new Map(sourceSectors.map((sector, index) => [
    sectorKey(sector.track, sector.sector),
    targetSectors[index],
  ]));
}

function copySectorChain(sourceImage, sourceSectors, targetSectors) {
  return sourceSectors.map((sourceSector, index) => {
    const sourceOffset = sectorOffset(sourceSector.track, sourceSector.sector);
    const bytes = sourceImage.slice(sourceOffset, sourceOffset + 256);
    const nextSector = targetSectors[index + 1];
    bytes[0] = nextSector ? nextSector.track : 0;
    bytes[1] = nextSector ? nextSector.sector : sourceImage[sourceOffset + 1];
    return { targetSector: targetSectors[index], bytes };
  });
}

function remapSectorReference(bytes, offset, sectorMap, description) {
  const track = bytes[offset];
  const sector = bytes[offset + 1];
  if (track === 0 && sector === 0) {
    return;
  }

  const mappedSector = sectorMap.get(sectorKey(track, sector));
  if (!mappedSector) {
    throw new Error(`The REL file contains an invalid ${description} sector reference.`);
  }
  bytes[offset] = mappedSector.track;
  bytes[offset + 1] = mappedSector.sector;
}

function tidyFileChains(data, diskInfo) {
  const visited = new Set();
  return diskInfo.files.map((file) => {
    if (file.type === "Unknown") {
      throw new Error("Cannot tidy a disk containing an unknown file type.");
    }
    const dataSectors = collectSectorChain(data, file.startTrack, file.startSector, visited);
    const sideSectors = file.type === "REL"
      ? collectSectorChain(data, file.sideSectorTrack, file.sideSector, visited)
      : [];
    const dataMap = buildSectorMap(dataSectors, dataSectors);
    const sideMap = buildSectorMap(sideSectors, sideSectors);
    for (const side of sideSectors) {
      const start = sectorOffset(side.track, side.sector);
      const bytes = data.slice(start, start + 256);
      for (let offset = 4; offset < 16; offset += 2) {
        remapSectorReference(bytes, offset, sideMap, "side-sector");
      }
      for (let offset = 16; offset < 256; offset += 2) {
        remapSectorReference(bytes, offset, dataMap, "data");
      }
    }
    return { file, dataSectors, sideSectors };
  });
}

function reclaimSplatFiles(data, diskInfo) {
  const occupied = new Set(diskInfo.directorySectors.map(({ track, sector }) =>
    sectorKey(track, sector)
  ));
  occupied.add(sectorKey(18, 0));
  const splatFiles = diskInfo.files.filter((file) => file.isSplat);
  for (const file of splatFiles) {
    if (file.type === "REL" || file.type === "Unknown") {
      throw new Error(`Cannot reclaim splat file "${file.name}": ${file.type} files are not supported.`);
    }
  }
  for (const file of diskInfo.files.filter((entry) => !entry.isSplat)) {
    collectSectorChain(data, file.startTrack, file.startSector, occupied);
    if (file.type === "REL") {
      collectSectorChain(data, file.sideSectorTrack, file.sideSector, occupied);
    }
  }

  const reclaimed = [];
  for (const file of splatFiles) {
    const directoryOffset = Math.floor(file.entryOffset / 256) * 256;
    if (!isUsableSector(data, directoryOffset)) {
      throw new Error(`Cannot reclaim splat file "${file.name}": its directory sector has error information.`);
    }
    let track = file.startTrack;
    let sector = file.startSector;
    const sectors = [];
    let truncated = false;
    while (track !== 0) {
      const offset = sectorOffset(track, sector);
      const key = sectorKey(track, sector);
      if (occupied.has(key)) {
        truncated = true;
        break;
      }
      if (!isUsableSector(data, offset)) {
        throw new Error(`Cannot reclaim splat file "${file.name}": a data sector has error information.`);
      }
      occupied.add(key);
      sectors.push(offset);
      track = data[offset];
      sector = data[offset + 1];
    }
    if (sectors.length === 0) {
      throw new Error(`Cannot reclaim splat file "${file.name}": no unshared data sector is available.`);
    }
    const last = sectors[sectors.length - 1];
    if (truncated) {
      data[last] = 0;
      data[last + 1] = 255;
    } else if (data[last + 1] === 0) {
      throw new Error(`Cannot reclaim splat file "${file.name}": the final sector has an invalid byte count.`);
    }
    data[file.entryOffset] |= 0x80;
    data[file.entryOffset + 28] = sectors.length & 0xff;
    data[file.entryOffset + 29] = sectors.length >> 8;
    reclaimed.push({ name: file.name, blocks: sectors.length, truncated });
  }
  return reclaimed;
}

function setBamSectorFree(data, track, sector, free) {
  const trackBamOffset = sectorOffset(18, 0) + 4 + (track - 1) * 4;
  const bitmapOffset = trackBamOffset + 1 + Math.floor(sector / 8);
  const mask = 1 << (sector % 8);
  const wasFree = (data[bitmapOffset] & mask) !== 0;
  if (wasFree !== free) {
    data[bitmapOffset] = free ? data[bitmapOffset] | mask : data[bitmapOffset] & ~mask;
    data[trackBamOffset] += free ? 1 : -1;
  }
}

function defragmentDisk(data, allocation, files) {
  const occupiedFiles = files.filter(({ dataSectors, sideSectors }) =>
    dataSectors.length + sideSectors.length > 0
  );
  const fragmented = occupiedFiles.some(({ dataSectors, sideSectors }) => {
    const sectors = [...dataSectors, ...sideSectors];
    return sectors.some((sector, index) => {
      if (index === 0) {
        return false;
      }
      const previous = sectors[index - 1];
      return sectorOffset(sector.track, sector.sector) !== sectorOffset(previous.track, previous.sector) + 256
        && !(previous.track === 17 && previous.sector === sectorsOnTrack(17) - 1
          && sector.track === 19 && sector.sector === 0);
    });
  });
  if (!fragmented) {
    return 0;
  }

  const hasErrorInfo = data.length === 174848 + 683;
  if (hasErrorInfo && occupiedFiles.some(({ dataSectors, sideSectors }) =>
    [...dataSectors, ...sideSectors].some(({ track, sector }) =>
      data[174848 + sectorOffset(track, sector) / 256] !== 1
    )
  )) {
    throw new Error("Cannot defragment files on sectors with error information.");
  }

  const orphans = new Set(allocation.orphanSectors.map(({ track, sector }) => sectorKey(track, sector)));
  const runs = [];
  let run = [];
  for (let track = 1; track <= 35; track += 1) {
    // Track 18 is reserved, so adjacent data runs may span it.
    if (track === 18) {
      continue;
    }
    for (let sector = 0; sector < sectorsOnTrack(track); sector += 1) {
      const key = sectorKey(track, sector);
      const offset = sectorOffset(track, sector);
      const available = !allocation.directorySectors.has(key)
        && !orphans.has(key) && (!hasErrorInfo || data[174848 + offset / 256] === 1);
      if (!available) {
        if (run.length) {
          runs.push(run);
          run = [];
        }
      } else {
        run.push({ track, sector, offset });
      }
    }
  }
  if (run.length) {
    runs.push(run);
  }

  const plans = occupiedFiles.slice().sort((a, b) =>
    b.dataSectors.length + b.sideSectors.length - a.dataSectors.length - a.sideSectors.length
  ).map((file) => {
    const size = file.dataSectors.length + file.sideSectors.length;
    const targetRun = runs.reduce((best, candidate) => {
      return candidate.length >= size && (!best || candidate.length < best.length) ? candidate : best;
    }, null);
    if (!targetRun) {
      throw new Error("Could not place every file in consecutive usable blocks safely.");
    }
    const targets = targetRun.splice(0, size);
    return { ...file, targets };
  });

  // Capture every source sector before writing to potentially overlapping destinations.
  const writes = [];
  let moved = 0;
  for (const plan of plans) {
    const targetData = plan.targets.slice(0, plan.dataSectors.length);
    const targetSide = plan.targets.slice(plan.dataSectors.length);
    const dataMap = buildSectorMap(plan.dataSectors, targetData);
    const sideMap = buildSectorMap(plan.sideSectors, targetSide);
    const copied = [
      ...copySectorChain(data, plan.dataSectors, targetData),
      ...copySectorChain(data, plan.sideSectors, targetSide),
    ];
    const sources = [...plan.dataSectors, ...plan.sideSectors];
    moved += sources.filter((sector, index) =>
      sector.track !== plan.targets[index].track || sector.sector !== plan.targets[index].sector
    ).length;
    for (const side of copied.slice(plan.dataSectors.length)) {
      for (let offset = 4; offset < 16; offset += 2) {
        remapSectorReference(side.bytes, offset, sideMap, "side-sector");
      }
      for (let offset = 16; offset < 256; offset += 2) {
        remapSectorReference(side.bytes, offset, dataMap, "data");
      }
    }
    if (targetData.length) {
      data[plan.file.entryOffset + 1] = targetData[0].track;
      data[plan.file.entryOffset + 2] = targetData[0].sector;
    }
    if (targetSide.length) {
      data[plan.file.entryOffset + 0x15] = targetSide[0].track;
      data[plan.file.entryOffset + 0x16] = targetSide[0].sector;
    }
    writes.push(...copied);
  }
  for (const plan of plans) {
    for (const { track, sector } of [...plan.dataSectors, ...plan.sideSectors]) {
      setBamSectorFree(data, track, sector, true);
    }
  }
  for (const { bytes, targetSector } of writes) {
    setBamSectorFree(data, targetSector.track, targetSector.sector, false);
    data.set(bytes, targetSector.offset);
  }
  return moved;
}

function tidyDiskImage(original, diskInfo, options) {
  const summary = { splatFiles: [], scratched: 0, orphaned: 0, zeroed: 0, slack: 0, moved: 0 };
  if (!options.splat && !options.scratched && !options.orphaned && !options.unused && !options.slack && !options.defragment) {
    return { image: original, summary };
  }
  const data = original.slice();
  if (options.splat) {
    summary.splatFiles = reclaimSplatFiles(data, diskInfo);
    diskInfo = parseD64(data);
  }
  let allocation = analyzeDiskBlocks(data, diskInfo);
  const files = tidyFileChains(data, diskInfo);
  if (options.scratched) {
    for (const offset of diskInfo.directorySlotOffsets) {
      if (data[offset] === 0 && data.subarray(offset + 1, offset + 30).some((byte) => byte !== 0)) {
        data.fill(0, offset, offset + 30);
        summary.scratched += 1;
      }
    }
  }
  if (options.orphaned) {
    summary.orphaned = allocation.orphanSectors.length;
    for (const { track, sector } of allocation.orphanSectors) {
      setBamSectorFree(data, track, sector, true);
    }
    allocation = analyzeDiskBlocks(data, diskInfo);
  }
  if (options.slack) {
    for (const { file, dataSectors } of files) {
      if (dataSectors.length === 0) {
        continue;
      }
      const last = dataSectors[dataSectors.length - 1];
      const offset = sectorOffset(last.track, last.sector);
      const finalLength = data[offset + 1];
      if (finalLength === 0) {
        throw new Error(`Cannot zero slack in "${file.name}": the final sector has an invalid byte count.`);
      }
      const start = offset + 1 + finalLength;
      if (data.subarray(start, offset + 256).some((byte) => byte !== 0)) {
        if (!isUsableSector(data, offset)) {
          throw new Error(`Cannot zero slack in "${file.name}": its final sector has error information.`);
        }
        data.fill(0, start, offset + 256);
        summary.slack += 1;
      }
    }
  }
  if (options.defragment) {
    summary.moved = defragmentDisk(data, allocation, files);
  }
  if (options.unused) {
    const bamOffset = sectorOffset(18, 0);
    for (let track = 1; track <= 35; track += 1) {
      const trackBamOffset = bamOffset + 4 + (track - 1) * 4;
      for (let sector = 0; sector < sectorsOnTrack(track); sector += 1) {
        if ((data[trackBamOffset + 1 + Math.floor(sector / 8)] & (1 << (sector % 8))) !== 0) {
          const offset = sectorOffset(track, sector);
          if (data.subarray(offset, offset + 256).some((byte) => byte !== 0)) {
            data.fill(0, offset, offset + 256);
            summary.zeroed += 1;
          }
        }
      }
    }
  }
  const result = parseD64(data);
  analyzeDiskBlocks(data, result);
  tidyFileChains(data, result);
  return { image: data, summary };
}

function copySelectedFileToOther(sourceDrive) {
  const sourceImage = sourceDrive === activeDrive ? currentImage : sourceDrive.currentImage;
  const sourceInfo = sourceDrive === activeDrive ? currentDiskInfo : sourceDrive.currentDiskInfo;
  const sourceFileEntry = sourceDrive === activeDrive
    ? selectedFileEntry
    : sourceDrive.selectedFileEntry;
  const targetDrive = drives.find((drive) => drive !== sourceDrive);
  if (!sourceImage || !sourceInfo || !sourceFileEntry || sourceFileEntry.isSeparator) {
    return;
  }
  if (!targetDrive?.currentDiskInfo) {
    throw new Error("Open a disk in the other pane before copying a file.");
  }

  activateDrive(targetDrive);
  const duplicate = currentDiskInfo.files.find((fileEntry) =>
    fileEntry.name.toUpperCase() === sourceFileEntry.name.toUpperCase()
  );
  if (duplicate) {
    throw new Error(`The other disk already contains a file named "${sourceFileEntry.name}".`);
  }

  const insertionPlan = getDirectoryInsertionPlan("end");
  const visitedSectors = new Set();
  const fileSectors = collectSectorChain(
    sourceImage,
    sourceFileEntry.startTrack,
    sourceFileEntry.startSector,
    visitedSectors
  );
  const sideSectors = sourceFileEntry.type === "REL"
    ? collectSectorChain(
      sourceImage,
      sourceFileEntry.sideSectorTrack,
      sourceFileEntry.sideSector,
      visitedSectors
    )
    : [];
  const freeSectors = findFreeDataSectors(fileSectors.length + sideSectors.length);
  const targetFileSectors = freeSectors.slice(0, fileSectors.length);
  const targetSideSectors = freeSectors.slice(fileSectors.length);
  const fileSectorMap = buildSectorMap(fileSectors, targetFileSectors);
  const sideSectorMap = buildSectorMap(sideSectors, targetSideSectors);
  const copiedSectors = [
    ...copySectorChain(sourceImage, fileSectors, targetFileSectors),
    ...copySectorChain(sourceImage, sideSectors, targetSideSectors),
  ];

  if (sourceFileEntry.type === "REL") {
    for (const copiedSector of copiedSectors.slice(fileSectors.length)) {
      for (let offset = 4; offset < 16; offset += 2) {
        remapSectorReference(copiedSector.bytes, offset, sideSectorMap, "side-sector");
      }
      for (let offset = 16; offset < 256; offset += 2) {
        remapSectorReference(copiedSector.bytes, offset, fileSectorMap, "data");
      }
    }
  }

  const copiedEntry = sourceImage.slice(
    sourceFileEntry.entryOffset,
    sourceFileEntry.entryOffset + 30
  );
  if (targetFileSectors.length > 0) {
    copiedEntry[1] = targetFileSectors[0].track;
    copiedEntry[2] = targetFileSectors[0].sector;
  } else {
    copiedEntry[1] = 0;
    copiedEntry[2] = 0;
  }
  if (sourceFileEntry.type === "REL") {
    copiedEntry[0x15] = targetSideSectors[0]?.track ?? 0;
    copiedEntry[0x16] = targetSideSectors[0]?.sector ?? 0;
  }
  const blockCount = copiedSectors.length;
  copiedEntry[28] = blockCount & 0xff;
  copiedEntry[29] = blockCount >> 8;

  for (const copiedSector of copiedSectors) {
    markSectorAllocated(copiedSector.targetSector);
    currentImage.set(copiedSector.bytes, copiedSector.targetSector.offset);
    if (currentImage.length === 174848 + 683) {
      currentImage[174848 + copiedSector.targetSector.offset / 256] = 1;
    }
  }

  const { source, diskName } = currentDiskInfo;
  const entryOffset = insertDirectoryEntry(copiedEntry, insertionPlan);
  setChanged(true);
  displayD64(currentImage, diskName, source, entryOffset);
  activateDrive(sourceDrive);
}

function addDirectorySeparator() {
  if (!currentImage || !currentDiskInfo) {
    return;
  }

  const insertionPlan = getDirectoryInsertionPlan("end");
  const separator = new Uint8Array(30);
  separator[0] = 0x80;
  separator.set(new Uint8Array(16).fill(0x2d), 3);
  const separatorOffset = insertDirectoryEntry(separator, insertionPlan);

  const { source, diskName } = currentDiskInfo;
  setChanged(true);
  displayD64(currentImage, diskName, source, separatorOffset);
}

function createHelloPrg() {
  const firstLine = [
    0x0a, 0x00, 0x99, 0x22, 0x48, 0x45, 0x4c, 0x4c, 0x4f, 0x22, 0x3b, 0x00,
  ];
  const endAddress = 0x0801 + 2 + firstLine.length;
  return new Uint8Array([
    0x01, 0x08,
    endAddress & 0xff, endAddress >> 8,
    ...firstLine,
    0x00, 0x00,
  ]);
}

function addHelloPrg() {
  if (!currentImage || !currentDiskInfo) {
    return;
  }

  const encodedName = encodePetsciiName("HELLO");
  const insertionPlan = getDirectoryInsertionPlan("end");
  const freeSector = findFreeProgramSector();
  const program = createHelloPrg();

  markSectorAllocated(freeSector);
  currentImage.fill(0, freeSector.offset, freeSector.offset + 256);
  currentImage[freeSector.offset + 1] = program.length + 1;
  currentImage.set(program, freeSector.offset + 2);
  if (currentImage.length === 174848 + 683) {
    currentImage[174848 + freeSector.offset / 256] = 1;
  }

  const fileEntry = new Uint8Array(30);
  fileEntry[0] = 0x82;
  fileEntry[1] = freeSector.track;
  fileEntry[2] = freeSector.sector;
  fileEntry.set(encodedName, 3);
  fileEntry[28] = 1;
  const entryOffset = insertDirectoryEntry(fileEntry, insertionPlan);

  const { source, diskName } = currentDiskInfo;
  setChanged(true);
  displayD64(currentImage, diskName, source, entryOffset);
}

function uploadFileContents(contents, name, type) {
  const typeCodes = { PRG: 0x82, SEQ: 0x81, USR: 0x83 };
  if (!Object.hasOwn(typeCodes, type)) {
    throw new Error("Choose PRG, SEQ, or USR as the file type.");
  }
  const encodedName = encodePetsciiName(name);
  analyzeDiskBlocks(currentImage, currentDiskInfo);
  const insertionPlan = getDirectoryInsertionPlan("end", true);
  const lastSlot = insertionPlan.freeIndex < 0
    ? insertionPlan.slotOffsets.length - 1
    : insertionPlan.freeIndex;
  const firstSlot = Math.max(0, Math.min(insertionPlan.insertionIndex, lastSlot));
  for (let index = firstSlot; index <= lastSlot; index += 1) {
    const offset = Math.floor(insertionPlan.slotOffsets[index] / 256) * 256;
    if (!isUsableSector(currentImage, offset)) {
      throw new Error("Cannot modify a directory sector with error information.");
    }
  }
  const blockCount = Math.max(1, Math.ceil(contents.length / 254));
  const sectors = findFreeDataSectors(blockCount, { avoidBadSectors: true, diskDescription: "disk" });
  const fileEntry = new Uint8Array(30);
  fileEntry[0] = typeCodes[type];
  fileEntry[1] = sectors[0].track;
  fileEntry[2] = sectors[0].sector;
  fileEntry.set(encodedName, 3);
  fileEntry[28] = blockCount & 0xff;
  fileEntry[29] = blockCount >> 8;

  const originalImage = currentImage;
  const updatedImage = currentImage.slice();
  let entryOffset;
  try {
    currentImage = updatedImage;
    sectors.forEach((sector, index) => {
      markSectorAllocated(sector);
      currentImage.fill(0, sector.offset, sector.offset + 256);
      const next = sectors[index + 1];
      const bytes = contents.subarray(index * 254, (index + 1) * 254);
      currentImage[sector.offset] = next ? next.track : 0;
      currentImage[sector.offset + 1] = next ? next.sector : bytes.length + 1;
      currentImage.set(bytes, sector.offset + 2);
    });
    entryOffset = insertDirectoryEntry(fileEntry, insertionPlan);
  } finally {
    currentImage = originalImage;
  }
  const { source, diskName } = currentDiskInfo;
  displayD64(updatedImage, diskName, source, entryOffset);
  setChanged(true);
}

function uploadTargetIsCurrent(context) {
  return currentImage === context.image
    && currentDiskInfo === context.diskInfo
    && selectedFileEntry === context.selectedEntry;
}

function downloadFilename() {
  const source = currentDiskInfo.source;
  if (source.kind === "new") {
    const diskName = currentDiskInfo.diskName || "disk-image";
    return `${diskName === diskName.toUpperCase() ? diskName.toLowerCase() : diskName}.d64`;
  }
  const name = source.kind === "local"
    ? source.fileName
    : source.kind === "url"
      ? new URL(source.fetchedUrl).pathname.split("/").pop()
      : null;
  return name && name.toLowerCase().endsWith(".d64")
    ? name
    : `${currentDiskInfo.diskName || "disk-image"}.d64`;
}

function downloadFileFilename(fileEntry) {
  const name = fileEntry.name === fileEntry.name.toUpperCase()
    ? fileEntry.name.toLowerCase()
    : fileEntry.name;
  let safeName = name.replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").replace(/[. ]+$/, "_");
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(safeName)) {
    safeName = `_${safeName}`;
  }
  const extension = fileEntry.type === "Unknown" ? "bin" : fileEntry.type.toLowerCase();
  return safeName.toLowerCase().endsWith(`.${extension}`) ? safeName : `${safeName}.${extension}`;
}

function downloadBytes(data, filename) {
  const blob = new Blob([data], { type: "application/octet-stream" });
  const objectUrl = URL.createObjectURL(blob);
  let link;
  try {
    link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.append(link);
    link.click();
  } finally {
    if (link) {
      link.remove();
    }
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }
}

function downloadDisk() {
  if (!currentImage || !currentDiskInfo) {
    return;
  }

  try {
    downloadBytes(currentImage, downloadFilename());
    setChanged(false);
  } catch (error) {
    showError(error instanceof Error
      ? `Could not download the disk image: ${error.message}`
      : "Could not download the disk image.");
  }
}

function downloadFile() {
  if (!currentImage || !selectedFileEntry || selectedFileEntry.isSeparator) {
    return;
  }
  try {
    const { contents } = getFileProperties(currentImage, selectedFileEntry);
    downloadBytes(contents, downloadFileFilename(selectedFileEntry));
  } catch (error) {
    showError(error instanceof Error
      ? `Could not download the file: ${error.message}`
      : "Could not download the file.");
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
  activeDrive.elements.dropZone.classList.add("has-disk");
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
    row.textContent = `${line.padEnd(fileEntry.isSplat ? 23 : 24)}${fileEntry.isSplat ? "*" : ""}${fileEntry.type}${fileEntry.isLocked ? "<" : ""}`;
    row.addEventListener("click", () => selectFileEntry(fileEntry, row));
    directoryEntries.append(row);
    if (fileEntry.entryOffset === selectedEntryOffset) {
      selectFileEntry(fileEntry, row);
    }
  }
  blocksFree.textContent = `${result.freeBlocks} BLOCKS FREE.`;
  directoryScreen.hidden = false;
  directoryStatus.textContent = "";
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

function clearFileSelection() {
  if (!selectedFileRow) {
    return;
  }

  selectedFileRow.classList.remove("selected");
  selectedFileRow.setAttribute("aria-pressed", "false");
  selectedFileEntry = null;
  selectedFileRow = null;
  updateFileMenuState();
}

async function showSelectedFile(file, drive, changesConfirmed = false) {
  activateDrive(drive);
  if (!file.name.toLowerCase().endsWith(".d64")) {
    d64File.value = "";
    showError("Please choose a file with the .d64 extension.", drive);
    return;
  }

  if (!changesConfirmed && !(await confirmDiscardChanges(drive))) {
    activateDrive(drive);
    d64File.value = "";
    return;
  }

  activateDrive(drive);
  clearDirectory("Reading disk image...");

  try {
    const data = new Uint8Array(await file.arrayBuffer());
    activateDrive(drive);
    displayD64(data, file.name, { kind: "local", fileName: file.name });
  } catch (error) {
    activateDrive(drive);
    showError(error instanceof Error
      ? `Could not read the selected file: ${error.message}`
      : "Could not read the disk image.", drive);
  }
}

async function loadD64FromUrl(url, source, drive) {
  activateDrive(drive);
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
    activateDrive(drive);
    displayD64(data, "D64 image from URL", source);
  } catch (error) {
    activateDrive(drive);
    showError(error instanceof TypeError
      ? "The browser could not fetch this URL. Check the address, network access, and whether the server allows cross-origin requests (CORS)."
      : error instanceof Error
        ? error.message
        : "An unexpected error occurred while loading the URL.", drive);
  } finally {
    loadUrlButton.disabled = false;
  }
}

async function handleDriveAction(drive, action) {
  activateDrive(drive);
  switch (action) {
    case "help":
      drive.elements.helpMenu.open = false;
      break;
    case "key-bindings":
      drive.elements.helpMenu.open = false;
      keyBindingsDialog.showModal();
      break;
    case "about":
      drive.elements.helpMenu.open = false;
      aboutDialog.showModal();
      break;
    case "new-disk":
      diskMenu.open = false;
      if (hasUnsavedChanges && !(await confirmDiscardChanges(drive))) {
        return;
      }
      activateDrive(drive);
      dialogDrive = drive;
      newDiskName.value = "NEWDISK";
      newDiskId.value = "ND";
      updateNewDiskLowercaseWarning();
      newDiskDialog.showModal();
      newDiskName.focus();
      newDiskName.select();
      break;
    case "open-local":
      diskMenu.open = false;
      if (hasUnsavedChanges && !(await confirmDiscardChanges(drive))) {
        return;
      }
      activateDrive(drive);
      drive.elements.d64File.value = "";
      drive.elements.d64File.click();
      break;
    case "open-url":
      diskMenu.open = false;
      if (hasUnsavedChanges && !(await confirmDiscardChanges(drive))) {
        return;
      }
      activateDrive(drive);
      dialogDrive = drive;
      urlDialog.showModal();
      d64Url.focus();
      break;
    case "download-disk":
      fileMenu.open = false;
      diskMenu.open = false;
      downloadDisk();
      break;
    case "view-disk":
      diskMenu.open = false;
      if (!currentImage || !currentDiskInfo) {
        return;
      }
      try {
        openDiskView(currentImage, currentDiskInfo);
      } catch (error) {
        showError(error instanceof Error ? error.message : "Could not open the disk view.", drive);
      }
      break;
    case "view-block":
      diskMenu.open = false;
      if (!currentImage || !currentDiskInfo) {
        return;
      }
      dialogDrive = drive;
      viewBlockTrack.value = "18";
      viewBlockSector.value = "0";
      viewBlockSector.max = String(sectorsOnTrack(18) - 1);
      viewBlockMaxSector.textContent = viewBlockSector.max;
      viewBlockDialog.showModal();
      viewBlockTrack.focus();
      viewBlockTrack.select();
      break;
    case "info": {
      if (!currentDiskInfo) {
        return;
      }
      diskMenu.open = false;
      dialogDrive = drive;
      const { source } = currentDiskInfo;
      infoSource.textContent = formatDiskSource(source);
      const showFetchedUrl = source.kind === "url" && source.fetchedUrl !== source.enteredUrl;
      infoFetchedUrlRow.hidden = !showFetchedUrl;
      infoFetchedUrl.textContent = showFetchedUrl ? source.fetchedUrl : "";
      infoDiskName.textContent = currentDiskInfo.diskName;
      infoDiskId.textContent = currentDiskInfo.diskId;
      infoDos.textContent = `${currentDiskInfo.dosType} (version byte '${currentDiskInfo.dosVersion}')`;
      try {
        const counts = countDiskBlocks(currentImage, currentDiskInfo);
        infoBlocks.replaceChildren(
          `${counts.bam} (BAM) ${counts.dir} (dir) ${counts.orphan} (orphan)`,
          document.createElement("br"),
          `${counts.data} (data) ${counts.free} (free) ${counts.total} (total)`
        );
      } catch (error) {
        if (!(error instanceof Error)) {
          throw error;
        }
        infoBlocks.textContent = `Unavailable: ${error.message}`;
      }
      const fileCount = currentDiskInfo.files.filter((fileEntry) => !fileEntry.isSeparator).length;
      infoFiles.textContent = `${fileCount} (+${currentDiskInfo.scratchedFiles} scratched)`;
      diskInfoDialog.showModal();
      break;
    }
    case "rename-disk":
      if (!currentDiskInfo) {
        return;
      }
      diskMenu.open = false;
      dialogDrive = drive;
      renameDiskName.value = currentDiskInfo.diskLabel;
      renameDiskId.value = currentDiskInfo.diskId;
      renameDiskLowercaseWarning.hidden = !(
        containsLowercase(renameDiskName.value) || containsLowercase(renameDiskId.value)
      );
      renameDiskDialog.showModal();
      renameDiskName.focus();
      renameDiskName.select();
      break;
    case "tidy-disk":
      if (!currentDiskInfo) {
        return;
      }
      diskMenu.open = false;
      dialogDrive = drive;
      tidyForm.reset();
      tidyDialog.showModal();
      break;
    case "close-disk":
      if (hasUnsavedChanges && !(await confirmDiscardChanges(drive))) {
        return;
      }
      activateDrive(drive);
      diskMenu.open = false;
      drive.elements.d64File.value = "";
      d64Url.value = "";
      clearDirectory("");
      dropPrompt.hidden = false;
      break;
    case "delete-file":
      if (!selectedFileEntry) {
        return;
      }
      fileMenu.open = false;
      dialogDrive = drive;
      deleteMessage.textContent = selectedFileEntry.isSeparator
        ? "Remove this directory separator?"
        : `Delete "${selectedFileEntry.name}" and free its disk blocks?`;
      deleteDialog.showModal();
      break;
    case "rename-file":
      if (!selectedFileEntry) {
        return;
      }
      fileMenu.open = false;
      dialogDrive = drive;
      renameName.value = selectedFileEntry.name;
      renameLowercaseWarning.hidden = !containsLowercase(renameName.value);
      renameDialog.showModal();
      renameName.focus();
      renameName.select();
      break;
    case "toggle-lock":
      fileMenu.open = false;
      toggleSelectedFileLock();
      break;
    case "upload-file":
      if (!currentImage || !currentDiskInfo) {
        return;
      }
      fileMenu.open = false;
      drive.pendingUpload = { drive, image: currentImage, diskInfo: currentDiskInfo, selectedEntry: selectedFileEntry };
      drive.elements.uploadFile.value = "";
      drive.elements.uploadFile.click();
      break;
    case "download-file":
      fileMenu.open = false;
      downloadFile();
      break;
    case "view-file":
      fileMenu.open = false;
      if (!currentImage || !currentDiskInfo || !selectedFileEntry || selectedFileEntry.isSeparator) {
        return;
      }
      try {
        openTextView(formatFileView(currentImage, currentDiskInfo, selectedFileEntry), "file view");
      } catch (error) {
        showError(error instanceof Error ? error.message : "Could not view the file.", drive);
      }
      break;
    case "move-file-up":
      fileMenu.open = false;
      moveSelectedFile(-1);
      break;
    case "move-file-down":
      fileMenu.open = false;
      moveSelectedFile(1);
      break;
    case "copy-to-other":
      fileMenu.open = false;
      try {
        copySelectedFileToOther(drive);
      } catch (error) {
        showError(error instanceof Error ? error.message : "Could not copy the file to the other disk.", drive);
      }
      break;
    case "add-separator":
      fileMenu.open = false;
      try {
        addDirectorySeparator();
      } catch (error) {
        showError(error instanceof Error ? error.message : "Could not add the directory separator.", drive);
      }
      break;
    case "add-hello-prg":
      fileMenu.open = false;
      try {
        addHelloPrg();
      } catch (error) {
        showError(error instanceof Error ? error.message : "Could not add hello.prg.", drive);
      }
      break;
    case "file-properties":
      if (!selectedFileEntry || selectedFileEntry.isSeparator) {
        return;
      }
      fileMenu.open = false;
      try {
        const properties = getFileProperties(currentImage, selectedFileEntry);
        filePropertiesName.textContent = selectedFileEntry.name;
        const splatStatus = selectedFileEntry.isSplat ? ", splat" : "";
        const lockStatus = selectedFileEntry.isLocked ? ", locked" : "";
        filePropertiesType.textContent = `${selectedFileEntry.type}${splatStatus}${lockStatus} ($${properties.typeCode.toString(16).toUpperCase().padStart(2, "0")})`;
        filePropertiesBlocks.textContent = properties.blocks;
        filePropertiesBytes.textContent = `${properties.bytes} (+${properties.slack} slack)`;
        filePropertiesLoadRow.hidden = selectedFileEntry.type !== "PRG";
        filePropertiesLoad.textContent = properties.loadAddress === null
          ? "Unavailable (fewer than 2 bytes)"
          : `$${properties.loadAddress.toString(16).toUpperCase().padStart(4, "0")}`;
        const links = selectedFileEntry.type === "PRG"
          ? basicLineLinkOffsets(properties.contents)
          : new Set();
        filePropertiesBasicHint.hidden = links.size === 0;
        filePropertiesDump.replaceChildren(formatFileHexDump(properties.contents, links));
        filePropertiesDialog.showModal();
      } catch (error) {
        showError(error instanceof Error ? error.message : "Could not read the file properties.", drive);
      }
      break;
  }
}

function connectDrive(drive) {
  const { root, elements } = drive;
  for (const shortcut of shortcuts) {
    const button = root.querySelector(`[data-action="${shortcut.action}"]`);
    button.setAttribute("aria-keyshortcuts", shortcut.keys.map((key) => {
      if (key.startsWith("Ctrl+")) return key.replace("Ctrl+", "Control+");
      return /^[A-Z]$/.test(key) ? `Shift+${key}` : key;
    }).join(" "));
    const label = document.createElement("span");
    label.className = "menu-shortcut";
    label.setAttribute("aria-hidden", "true");
    label.textContent = shortcut.label;
    button.append(label);
  }
  root.addEventListener("click", (event) => {
    activateDrive(drive);
    if (event.target instanceof Element && event.target.closest(".menu-bar, .disk-pane")) {
      setKeyfocus(drive);
    }
  }, true);
  root.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }
    const button = event.target.closest("[data-action]");
    if (button && !button.disabled) {
      handleDriveAction(drive, button.dataset.action);
    }
  });
  elements.d64File.addEventListener("change", () => {
    activateDrive(drive);
    const [file] = elements.d64File.files;
    if (file) {
      diskMenu.open = false;
      showSelectedFile(file, drive, true);
    }
  });
  elements.uploadFile.addEventListener("change", () => {
    const [file] = elements.uploadFile.files;
    const context = drive.pendingUpload;
    drive.pendingUpload = null;
    if (!file) {
      return;
    }
    activateDrive(drive);
    if (!context || !uploadTargetIsCurrent(context)) {
      showError("The disk or selection changed. Please start the upload again.", drive);
      return;
    }
    const extension = file.name.match(/\.(prg|seq|usr)$/i);
    uploadContext = { ...context, file };
    uploadLocalName.textContent = file.name;
    uploadName.value = extension ? file.name.slice(0, -extension[0].length) : file.name;
    uploadType.value = extension ? extension[1].toUpperCase() : "PRG";
    uploadLowercaseWarning.hidden = !containsLowercase(uploadName.value);
    confirmUploadButton.disabled = false;
    uploadDialog.showModal();
    uploadName.focus();
    uploadName.select();
  });
  elements.uploadFile.addEventListener("cancel", () => {
    drive.pendingUpload = null;
  });
  elements.dropZone.addEventListener("click", (event) => {
    if (!(event.target instanceof Element) || event.target.closest(".file-entry")) {
      return;
    }
    clearFileSelection();
  });
  elements.dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    activateDrive(drive);
    elements.dropZone.classList.add("dragging");
  });
  elements.dropZone.addEventListener("dragleave", (event) => {
    if (!elements.dropZone.contains(event.relatedTarget)) {
      elements.dropZone.classList.remove("dragging");
    }
  });
  elements.dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    activateDrive(drive);
    elements.dropZone.classList.remove("dragging");
    const [file] = event.dataTransfer.files;
    if (file) {
      showSelectedFile(file, drive);
    }
  });
}

drives.forEach(connectDrive);
activateDrive(drives[0]);

function populateKeyBindings() {
  const bindings = [
    { key: "Esc", action: "Cancel or close dialog" },
    { key: "Tab", action: "Switch key focus between disks" },
    { key: "Up", action: "Select previous entry" },
    { key: "Down", action: "Select next entry" },
  ];
  for (const shortcut of shortcuts) {
    const button = drives[0].root.querySelector(`[data-action="${shortcut.action}"]`);
    const menu = button.closest("details").querySelector("summary").textContent.trim();
    const action = `${menu} > ${button.firstChild.textContent.trim()}`;
    for (const key of shortcut.label.split(", ")) {
      bindings.push({ key, action });
    }
  }
  bindings.sort((a, b) => {
    const first = a.key.toLowerCase();
    const second = b.key.toLowerCase();
    if (first !== second) return first < second ? -1 : 1;
    return a.key === b.key ? 0 : a.key < b.key ? -1 : 1;
  });
  for (const binding of bindings) {
    const row = document.createElement("tr");
    const key = document.createElement("th");
    key.scope = "row";
    key.textContent = binding.key;
    const action = document.createElement("td");
    action.textContent = binding.action;
    row.append(key, action);
    keyBindingsList.append(row);
  }
}

populateKeyBindings();

function setKeyfocus(drive) {
  if (drive === keyfocusDrive) {
    return;
  }
  keyfocusDrive.elements.keyfocusTag.hidden = true;
  keyfocusDrive = drive;
  keyfocusDrive.elements.keyfocusTag.hidden = false;
}

function switchKeyfocus() {
  const transferFocus = document.activeElement === keyfocusDrive.elements.dropZone;
  setKeyfocus(drives[(drives.indexOf(keyfocusDrive) + 1) % drives.length]);
  if (transferFocus) {
    keyfocusDrive.elements.dropZone.focus({ preventScroll: true });
  }
}

function moveFileSelection(direction) {
  const diskInfo = keyfocusDrive === activeDrive ? currentDiskInfo : keyfocusDrive.currentDiskInfo;
  if (!diskInfo || diskInfo.files.length === 0) {
    return;
  }

  activateDrive(keyfocusDrive);
  const files = currentDiskInfo.files;
  const index = (selectedFileEntry
    ? files.indexOf(selectedFileEntry)
    : direction > 0 ? -1 : files.length) + direction;

  if (index < 0 || index >= files.length) {
    clearFileSelection();
    keyfocusDrive.elements.dropZone.focus({ preventScroll: true });
    return;
  }

  const row = directoryEntries.children[index];
  selectFileEntry(files[index], row);
  row.focus({ preventScroll: true });
  row.scrollIntoView({ block: "nearest", inline: "nearest" });
}

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.metaKey || event.isComposing || event.defaultPrevented) {
    return;
  }
  if (event.key === "Escape" && !event.ctrlKey && !event.shiftKey) {
    const dialog = event.target instanceof Element ? event.target.closest("dialog[open]") : null;
    if (dialog) {
      event.preventDefault();
      const button = dialogCancelButtons.get(dialog) || dialog.querySelector('form[method="dialog"] button');
      if (button) {
        button.click();
      } else {
        dialog.close();
      }
    }
    return;
  }
  if (document.querySelector("dialog[open]") ||
      (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])"))) {
    return;
  }
  if (!event.ctrlKey && !event.shiftKey && event.key === "Tab") {
    event.preventDefault();
    switchKeyfocus();
  } else if (!event.ctrlKey && !event.shiftKey && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
    event.preventDefault();
    moveFileSelection(event.key === "ArrowDown" ? 1 : -1);
  } else if (!event.shiftKey || (!event.ctrlKey && /^[A-Z?]$/.test(event.key))) {
    const key = event.ctrlKey ? `Ctrl+${event.key.length === 1 ? event.key.toLowerCase() : event.key}` : event.key;
    const shortcut = shortcuts.find((entry) => entry.keys.includes(key));
    if (shortcut) {
      event.preventDefault();
      const button = keyfocusDrive.root.querySelector(`[data-action="${shortcut.action}"]`);
      if (!button.disabled) {
        button.click();
      }
    }
  }
});

document.addEventListener("click", (event) => {
  for (const drive of drives) {
    if (!drive.elements.diskMenu.contains(event.target)) {
      drive.elements.diskMenu.open = false;
    }
    if (!drive.elements.fileMenu.contains(event.target)) {
      drive.elements.fileMenu.open = false;
    }
    if (!drive.elements.helpMenu.contains(event.target)) {
      drive.elements.helpMenu.open = false;
    }
  }
});

viewBlockTrack.addEventListener("input", () => {
  const track = viewBlockTrack.valueAsNumber;
  if (Number.isInteger(track) && track >= 1 && track <= 35) {
    viewBlockSector.max = String(sectorsOnTrack(track) - 1);
    viewBlockMaxSector.textContent = viewBlockSector.max;
  }
});

viewBlockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const drive = dialogDrive;
  if (!drive) {
    return;
  }
  activateDrive(drive);
  try {
    if (!currentImage || !currentDiskInfo) {
      throw new Error("The disk is no longer available.");
    }
    const text = formatBlockView(currentImage, currentDiskInfo,
      viewBlockTrack.valueAsNumber, viewBlockSector.valueAsNumber);
    openTextView(text, "block view");
    viewBlockDialog.close();
    dialogDrive = null;
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not view the block.", drive);
  }
});

cancelViewBlockButton.addEventListener("click", () => {
  viewBlockDialog.close();
  dialogDrive = null;
});

tidyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const drive = dialogDrive;
  if (!drive) {
    return;
  }
  activateDrive(drive);
  try {
    const options = {
      splat: tidyForm.elements.namedItem("splat").checked,
      scratched: tidyForm.elements.namedItem("scratched").checked,
      orphaned: tidyForm.elements.namedItem("orphaned").checked,
      unused: tidyForm.elements.namedItem("unused").checked,
      slack: tidyForm.elements.namedItem("slack").checked,
      defragment: tidyForm.elements.namedItem("defragment").checked,
    };
    const { image, summary } = tidyDiskImage(currentImage, currentDiskInfo, options);
    if (image.some((byte, index) => byte !== currentImage[index])) {
      const { source, diskName } = currentDiskInfo;
      const selectedEntryOffset = selectedFileEntry?.entryOffset ?? null;
      displayD64(image, diskName, source, selectedEntryOffset);
      setChanged(true);
    }
    tidyDialog.close();
    dialogDrive = null;
    tidySummarySplatCount.textContent = summary.splatFiles.length;
    tidySummarySplatFiles.replaceChildren(...summary.splatFiles.map((file) => {
      const item = document.createElement("li");
      item.textContent = `${file.name}: ${file.blocks} block${file.blocks === 1 ? "" : "s"}${file.truncated ? " (truncated)" : ""}`;
      return item;
    }));
    tidySummaryScratched.textContent = summary.scratched;
    tidySummaryOrphaned.textContent = summary.orphaned;
    tidySummaryZeroed.textContent = summary.zeroed;
    tidySummarySlack.textContent = summary.slack;
    tidySummaryMoved.textContent = summary.moved;
    tidySummaryDialog.showModal();
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not tidy the disk.", drive);
  }
});

cancelTidyButton.addEventListener("click", () => {
  tidyDialog.close();
  dialogDrive = null;
});

newDiskName.addEventListener("input", updateNewDiskLowercaseWarning);
newDiskId.addEventListener("input", updateNewDiskLowercaseWarning);

newDiskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const drive = dialogDrive;
  if (!drive) {
    return;
  }
  activateDrive(drive);
  try {
    const name = newDiskName.value.trim();
    const image = createBlankD64(name, newDiskId.value);
    displayD64(image, name, { kind: "new" });
    setChanged(true);
    newDiskDialog.close();
    dialogDrive = null;
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not create the new disk.", drive);
  }
});

cancelNewDiskButton.addEventListener("click", () => {
  newDiskDialog.close();
  dialogDrive = null;
});

renameDiskName.addEventListener("input", () => {
  renameDiskLowercaseWarning.hidden = !(
    containsLowercase(renameDiskName.value) || containsLowercase(renameDiskId.value)
  );
});

renameDiskId.addEventListener("input", () => {
  renameDiskLowercaseWarning.hidden = !(
    containsLowercase(renameDiskName.value) || containsLowercase(renameDiskId.value)
  );
});

renameDiskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const drive = dialogDrive;
  if (!drive) {
    return;
  }
  activateDrive(drive);
  try {
    renameDisk(renameDiskName.value, renameDiskId.value);
    renameDiskDialog.close();
    dialogDrive = null;
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not rename the disk.", drive);
  }
});

cancelRenameDiskButton.addEventListener("click", () => {
  renameDiskDialog.close();
  dialogDrive = null;
});

confirmDeleteButton.addEventListener("click", () => {
  const drive = dialogDrive;
  if (!drive) {
    return;
  }
  activateDrive(drive);
  const fileEntry = selectedFileEntry;
  deleteDialog.close();
  if (!fileEntry) {
    return;
  }

  try {
    scratchFileEntry(fileEntry);
    setChanged(true);
    dialogDrive = null;
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not delete the selected file.", drive);
  }
});

cancelDeleteButton.addEventListener("click", () => {
  deleteDialog.close();
  dialogDrive = null;
});

renameName.addEventListener("input", () => {
  renameLowercaseWarning.hidden = !containsLowercase(renameName.value);
});

renameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const drive = dialogDrive;
  if (!drive) {
    return;
  }
  activateDrive(drive);
  try {
    renameSelectedFile(renameName.value);
    renameDialog.close();
    setChanged(true);
    dialogDrive = null;
  } catch (error) {
    showError(error instanceof Error ? error.message : "Could not rename the selected file.", drive);
  }
});

cancelRenameButton.addEventListener("click", () => {
  renameDialog.close();
  dialogDrive = null;
});

uploadName.addEventListener("input", () => {
  uploadLowercaseWarning.hidden = !containsLowercase(uploadName.value);
});

uploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const context = uploadContext;
  if (!context || confirmUploadButton.disabled) {
    return;
  }
  const { drive, file } = context;
  activateDrive(drive);
  confirmUploadButton.disabled = true;
  try {
    if (!uploadTargetIsCurrent(context)) {
      throw new Error("The disk or selection changed. Please cancel and start the upload again.");
    }
    const name = uploadName.value;
    const type = uploadType.value;
    encodePetsciiName(name);
    if (file.size > 664 * 254) {
      throw new Error("The file is too large to fit on a D64 disk.");
    }
    const contents = new Uint8Array(await file.arrayBuffer());
    if (uploadContext !== context) {
      return;
    }
    activateDrive(drive);
    if (!uploadTargetIsCurrent(context)) {
      throw new Error("The disk or selection changed. Please cancel and start the upload again.");
    }
    uploadFileContents(contents, name, type);
    uploadDialog.close();
    uploadContext = null;
  } catch (error) {
    if (uploadContext === context) {
      showError(error instanceof Error ? `Could not upload the file: ${error.message}` : "Could not upload the file.", drive);
    }
  } finally {
    if (uploadContext === context) {
      confirmUploadButton.disabled = false;
    }
  }
});

cancelUploadButton.addEventListener("click", () => {
  uploadContext = null;
  uploadDialog.close();
});

cancelUrlButton.addEventListener("click", () => {
  urlDialog.close();
  dialogDrive = null;
});

urlForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const drive = dialogDrive;
  if (!drive) {
    return;
  }
  activateDrive(drive);
  let url;
  try {
    url = new URL(d64Url.value);
  } catch {
    showError("Enter a valid URL.", drive);
    return;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    showError("Use an HTTP or HTTPS URL.", drive);
    return;
  }

  urlDialog.close();
  const enteredUrl = d64Url.value;
  const fetchedUrl = normalizeGitHubFileUrl(new URL(url.href));
  dialogDrive = null;
  loadD64FromUrl(fetchedUrl, { kind: "url", enteredUrl, fetchedUrl }, drive);
});
