# D64 sample files

- [`recursion.d64`](recursion.d64)
  A disk with several files, just an example of a plain disk.
  Copied from [C64HowTo](https://github.com/maarten-pennings/C64howto/blob/main/recursion/recursion.d64).

- [`lock.d64`](lock.d64)
  A disk with one file, a BASIC program called `lock`, which 
  toggles the lock bit of the first entry in the directory.
  The program has been run once, effectively setting the lock bit 
  of `lock` itself.

- [`splat.d64`](splat.d64)
  A disk with three files. The first is a basic program that creates 
  the other two. One is a plain file with 600 bytes.
  The other would have been the same if it were CLOSEd.
  But it wasn't, resulting in a splat file.
  
(end)
