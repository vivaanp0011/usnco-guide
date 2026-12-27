# Design

A quiet white workspace for reading, with colour coming from the molecular images.

- **Type:** Hanken Grotesk everywhere. KaTeX sets mathematics; the monospace stack is only for problem IDs.
- **Colour:** neutrals for text, surfaces and main buttons. Blue (`--primary`) marks links, selections and plotted data. Study paths and subjects are not colour coded in the interface.
- **Surfaces:** separate content with space and 1px rules. Tinted panels (`--muted`) hold examples and asides. No shadows, gradients, side stripes or cards inside cards. The search dialog alone has a shadow.
- **Headings:** no small label above a heading, and no decorative numbering. Number lessons only where order matters.
- **Shape:** pill buttons, 12px panels and images.
- **Images:** `public/art` holds one scene per subject plus a wide cover, rendered by `scripts/molecule-renderer.html` from standard geometry. Check the chemistry before adding a scene. Use `SubjectArt` to place them.
- **Dark theme:** same structure with the `.dark` tokens in `src/app/globals.css`.
