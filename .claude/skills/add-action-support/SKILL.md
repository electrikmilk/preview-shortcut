---
name: add-action-support
description: Use when adding or improving how an action renders in preview-shortcut, when an action shows raw parameters or a "Missing formal definition" warning, or when a rendered action does not look like it does in the Shortcuts app.
---

# Add action support

The Shortcuts app is the source of truth for how an action looks, and the plist it stored is the input the renderer gets. Build every state, screenshot it, then render that same plist and compare.

The Cherri skills live in `~/cherri/.claude/skills/`. Read `shortcuts-sync/SKILL.md` to find parameters and enum values, and `shortcut-format/SKILL.md` to read the plist.

## Steps

1. **List the states.** Check `src/actions.ts` for an existing renderer first. `grep -rn -A4 "'<identifier without is.workflow.actions.>'" ~/cherri/actions/` finds the Cherri functions, parameters and enums. One identifier can back several functions, and `cherri --action=` takes those function names. Cover each enum value, each optional parameter set and unset, literal and variable values, and every control flow mode.
2. **Build them** in the scratchpad, one action per state, with a `#define name` not already in `shortcuts list`, then `cherri states.cherri --output=<scratchpad>/<name>.shortcut`. The file name becomes the imported name, so keep them identical. `rawAction("is.workflow.actions.<identifier>")` with no parameters shows each action's placeholders and defaults, and it writes other states no function covers.
3. **Import.** `open` the file and ask the user to click **Add Shortcut**. Ask them to set by hand any state Cherri cannot write, such as Ask Each Time. Importing the same name again makes a duplicate that step 5 rejects, so pick a new name.
4. **Screenshot** from the repo root, telling the user not to touch the mouse while it runs:

   ```bash
   swift .claude/skills/add-action-support/capture.swift "<name>" <scratchpad>/shots
   ```

   It scrolls from the top and saves one image per screenful until the view stops changing. Use a new output directory each run, and read every image.
5. **Get the stored plist.** It is what Shortcuts kept, which can differ from what Cherri wrote:

   ```bash
   bash ~/cherri/.claude/skills/shortcuts-sync/scripts/shortcut-plist.sh "<name>" > .claude/skills/add-action-support/reference.plist
   ```

   A placeholder where you set a value, or a default where you chose another, means Cherri wrote a key or value Shortcuts ignores. Take the right one from the ToolKit database (see `shortcuts-sync`), render that, and tell the user about the Cherri bug.

   Options behind a disclosure arrow need it clicked before capturing, to get their labels.
6. **Render** in `src/actions/<action>.ts` and register it in `src/actions.ts`.
7. **Compare.** Run `yarn dev`, open `/.claude/skills/add-action-support/preview.html` on the port it prints and screenshot it with Chrome DevTools, emulating the color scheme Shortcuts uses. Fix differences until each state matches, then run `yarn build`. Stop the dev server and browser, and tell the user which test shortcuts they can delete.

## Capture only the window you need

Capture only the Shortcuts window of the shortcut under test, as `capture.swift` does with `screencapture -l<window id>`. Never capture the whole screen or another window.

Open menus and popovers are outside what the script reaches. Ask the user for a screenshot of just that part.

## Styling

Use what exists, in this order:

1. The helpers in `src/render.ts` and `src/value.ts`, as other actions do.
2. Framework7 components and classes.
3. A few rules in `src/style.css`, only for a visible difference the first two cannot close. PurgeCSS drops any selector whose class does not appear in `src/**/*.ts`.

The goal is a close match, not a pixel copy. The editor's remove buttons and the action library sidebar are not part of the preview. Icons come from Framework7 Icons, so pick the nearest one.

## When capture fails

`could not create image from display`, or the script's permission message, means the app that launched the session (the IDE or terminal, not Claude) lacks **Screen Recording** or **Accessibility** under System Settings > Privacy & Security. The user has to grant both, then quit and reopen that app.
