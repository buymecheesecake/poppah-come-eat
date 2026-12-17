# POPPAH, Come EAT!

A static cookbook with no build step. From this folder, run `python3 -m http.server 8765 --bind 127.0.0.1` and visit http://127.0.0.1:8765.

To publish, commit this folder's contents to the root of your GitHub repository, then choose the branch and root folder under Settings → Pages → Deploy from a branch. The cover includes a personal photo. Review your intended audience before publishing.

To add another recipe, put its image in `art/` and add an entry in `book.js`. The optional `cut` and `pivot` fields control the first-open illustration motion.
