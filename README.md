# DrD64

DrD64 is a browser-based viewer and editor for Commodore 1541 disk images
(`.d64` files). It uses plain HTML, CSS, and JavaScript and is hosted on GitHub
Pages.

## Result

The result is live on GitHub.
Give it a [try](https://maarten-pennings.github.io/DrD64).

[![Screenshot](screenshot.png)](https://maarten-pennings.github.io/DrD64)

## Background

This was my first vibe-coded project.
Goal was to learn how to do that,
having a tool for my retro hobby was a nice side-effect.
I did not do any coding. 
I hardly looked at the generated code.
I only wrote this `README.md`.

I started with a single pane version.
This offered viewing, but no editing.
I was pleasantly surprised by the AIs ability 
to interpret commodore disk images (BAM, dir, file chains).

Later, I asked AI to add a second pane, and to add
editing. This includes uploading a prg file to a disk.
But also the impressive "Tidy" operation.

One of the last actions was to add key bindings,
help and to restyle the web page.


## To do

- It is not nice the that File entry is grey when there is no disk.
  It should be possible to open it, but have all entries grey.

- When Disk a tagged as changed, and user closes web page, give pop-up with warning.

- Tidy window does not have checkmarks aligned with text.

- Add extra lines (below title) of dialog windows?

- Change BG color to light blue?


(end)
