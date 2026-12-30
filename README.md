# DrD64

DrD64 is a browser-based viewer and editor for Commodore 1541 disk images
(`.d64` files). It uses plain HTML, CSS, and JavaScript and is hosted on GitHub
Pages.

Give it a [try](https://maarten-pennings.github.io/DrD64/).

## Initial single-pane version

The application started as a single-disk viewer:

- Open a local `.d64` file by dragging and dropping it onto the page.
- Alternatively, load a `.d64` file from a URL.
- Show the disk's directory and its files.

The application is intended to run in the browser and be published with
GitHub Pages. Loading a URL will depend on the remote server permitting
cross-origin access.

## Running the page

Open `index.html` in a web browser. Drop a `.d64` file onto the disk contents
pane, or use that pane's **Disk** menu to open a local image or load one from a
URL. The application has two independent disk panes, each with its own **Disk**
and **File** menus. They sit side by side when there is room and wrap on narrow
screens; loading or editing one does not affect the other. The directory is
shown in a C64-style blue screen with block counts, quoted file names, file
types, the disk ID and DOS type, and free blocks. The reader supports standard
35-track D64 images, with or without error-info bytes.
Each pane also has a **Help** menu with the [manual](manual.html), a key
binding list, and an **About** dialog.
The **keyfocus** tag marks the pane for keyboard shortcuts; press Tab or click
a pane's menu bar or contents to switch it between panes. Use Up and Down to
select the previous or next directory entry, including separators; after the first or last entry, the
selection clears. Esc cancels or closes a dialog; Tab and arrow keys retain
their normal behavior in dialogs, and Shift+Tab retains its usual browser behavior.
Menu commands show their keyboard shortcuts at the right. Shortcuts apply only
to enabled commands on the key-focused pane and are case-sensitive: `o` opens
a local disk, while `O` opens a URL; `D` downloads a D64, while `d` downloads
a file; `R` renames a disk, while `r` renames a file. Ctrl+S is reserved for
downloading the D64 instead of the browser's Save Page command, even when no
disk is loaded.
Use **Disk → New** to create a blank disk image, **Disk → Info** to view the
source and disk metadata, or **Disk → Rename** to change the disk name or ID.
The Info block counts include BAM, directory, file data, allocated orphan
blocks, free blocks and total blocks. Free sectors on track 18 are counted as
directory space reserved for growth.
**Disk → Tidy** can remove scratched entries, free orphaned blocks,
defragment file blocks and zero unused blocks. All options are selected by
default; changes are applied to the working copy only after validation.
A summary reports the entries removed and blocks reclaimed, zeroed or moved;
already-zero blocks and blocks that remain in place are not included in those counts.
Orphaned blocks may contain intentional data, and tidying or defragmenting
nonstandard disks can make them unusable. Defragmentation requires enough
consecutive usable blocks (skipping reserved track 18) and leaves the directory
order unchanged.
Use **Disk → Close** to unload the image and return to the initial prompt.
Select a directory entry
to use the **File** menu to rename, scratch, or move it up and down in the
directory, or choose **File → Add separator** to insert one after it (or at the
end if no entry is selected). **File → Upload** (`u`) adds a local file
after the selection, or at the end when nothing is selected. Review its D64
name and PRG, SEQ or USR type in the dialog; a matching extension suggests the
type and is removed from the suggested name. The file bytes are preserved
exactly, including any PRG load address. REL record metadata cannot be uploaded.
**File → Download** saves the selected file's
raw bytes, including the load address for PRG files. All-uppercase names are
lowercased, unsafe filename characters are replaced, and a type extension is
added (`.bin` for unknown types). REL record metadata is not included.
**File → Properties** shows the file's type byte,
actual block and byte counts, and the load address for PRG files. Block counts
include REL side sectors; byte counts include the PRG load address. Slack is the
unused payload space in file data sectors, excluding REL side sectors.
Properties also displays a hex dump of the first five and last two 16-byte
lines, labeled with file offsets; shorter files are shown in full.
For PRG files with a valid-looking BASIC line chain, line-link bytes and the
end-of-program marker are underlined.
The **changed** indicator marks edits; use
**Disk → Download D64** to save a copy, whether or not it has been changed.
For a new disk, an all-uppercase disk name becomes lowercase in the suggested
download filename; mixed-case names are preserved.
The original file or URL is not modified. Opening another image or closing a
changed disk asks for confirmation before discarding edits.
Choose **File → Add hello.prg** to add a runnable BASIC program named `HELLO`;
it is inserted after the selected entry, or at the end if none is selected.
The **File → Rename**, **Disk → Rename**, and **Disk → New** dialogs warn when a
name or disk ID contains lowercase characters; uppercase is recommended for C64
compatibility.
URL loading requires the remote server to permit browser cross-origin access.
GitHub file-view and raw-button links are converted to a direct raw-file URL
to avoid GitHub's CORS restrictions on those page URLs.

Open `tests/upload.html`, `tests/tidy.html`, `tests/properties.html`, `tests/help.html`,
`tests/keyfocus.html`, `tests/shortcuts.html`, or `tests/dialogs.html` in a
browser to run the corresponding tests.

## Two-pane follow-up

The two-pane view has independent menus and disk state. Select a file and choose
**File → Copy to other** to copy it to the other loaded disk. The copy is
inserted after the target's selected entry, or at the end of its directory when
no target entry is selected. A duplicate filename is rejected without changing
either disk. The target disk is marked as changed; the source disk is not.

## Learning GitHub Copilot

This project is also an opportunity to learn how to work with GitHub Copilot
in VS Code. This section records the steps we take, including decisions and
lessons learned.

1. Described the project idea and chose plain HTML, CSS, and JavaScript.
2. Discussed starting with a single disk pane before adding two-pane transfers.
3. Discussed model costs, skills, and controlling which files Copilot changes.
4. Asked Copilot to update only this README with the project plans and this log.
5. Asked Copilot to create a minimal page as the starting point for the app.
6. Added a `.d64` file picker and drop area that displays the selected filename.
7. Added a reader for standard 35-track D64 directories and displayed file names,
   types, and block counts.
8. Added URL loading that reuses the D64 reader, reports fetch errors, and
   converts GitHub file-view/raw-button links to direct raw-file URLs.
9. Replaced the separate loading section with a **Disk** menu above the disk
   contents pane, with local-file and URL actions.
10. Styled the directory like a C64 screen, including the BAM disk ID, DOS
    type, and free-block count.
11. Replaced the selected-file status message with a **Disk → Info** dialog
    showing the image source and disk metadata.
12. Added **Disk → Close** to unload the current image and reset the page.
13. Added file selection, **File → Delete/Rename**, a changed indicator, and
    downloading the edited D64 as a separate copy.
14. Added discard confirmation when opening, dropping, or closing a changed disk.
15. Added **Disk → Rename** to edit the disk name and ID in the working copy.
16. Added **File → Move up/Move down** to reorder directory entries.
17. Added **Disk → New** to create a blank, changed D64 working copy.
18. Added **File → Add separator** to insert a zero-block DEL entry after the
    selected entry, initially at the start when nothing was selected.
19. Added **File → Add hello.prg** to add a runnable BASIC program to the disk.
20. Added lowercase-input warnings to the file and disk rename dialogs.
21. Added lowercase-input warnings to the **Disk → New** dialog.
22. Added a second independent virtual disk pane with its own menus and
    responsive side-by-side layout.
23. Added **File → Copy to other**, including directory insertion, disk-space
    allocation, and duplicate-name protection.
