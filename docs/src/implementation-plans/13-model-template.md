---
status: accepted
issue: 13
last_updated: 2026-12-09
summary: The Download template buttons open a dialog that explains the template and links to its ZIP on GitHub. The draft upload takes a ZIP of the project.
---

# Download and explanation of the model template

## Context

Issue 13 asks for a download and an explanation of the model template. The template is the
public repository https://github.com/vita-epfl/OpenRestor-audio-restoration-template. It has
four files: `model.py`, `run_inference.py`, `requirements.txt` and `Dockerfile`. Its model is
an identity baseline: it copies each degraded input to the output.

Before this change, the two "Download template" buttons of
`frontend/src/components/submission/DockerfileCard.vue` did nothing.

## Decision

Both buttons open a dialog. The dialog explains the template and has two links:

- "Download ZIP" goes to `archive/HEAD.zip` of the repository. `HEAD` is the default branch.
  If the branch name changes, the link stays valid. Today the default branch is
  `feat/container-interface`.
- "View on GitHub" opens the repository in a new tab.

The ZIP comes from GitHub and is not copied into this repository. Then the site always gives
the current version of the template.

The dialog has these parts:

1. An introduction: the template follows the scoring rules, and its model does not restore audio.
2. The files, laid out like the file list of a GitHub repository. Each file name links to the file on GitHub.
3. The input and the output of the container, from the README of the template.
4. A command that builds the image and runs it on a folder of degraded audio, with a copy button.

## Changes

1. New `frontend/src/components/CommandBox.vue`: the terminal box with the copy button, taken out of `DownloadDialog.vue`. Both dialogs use it. It keeps the line breaks of a command.
2. New `frontend/src/constants/template.ts`: the repository URL, the ZIP URL, the file list and the test command.
3. New `frontend/src/components/submission/TemplateDialog.vue`. On phones, each file description goes under its file name.
4. `DockerfileCard.vue`: both "Download template" buttons open the dialog. The drop zone takes a project ZIP.
5. `frontend/src/i18n/common.ts`: the copy and close texts move here from `datasets.ts`, as `command.copy`, `command.copied` and `dialog.close`.
6. `frontend/src/i18n/submission.ts`: the texts of the dialog. The "How it works" steps now name `/input/degraded` and say that the outputs keep the ID, not the file name.

## Verification

1. In `frontend/`, run `npm run lint` and `npm run typecheck`.
2. Open `/submissions/new` and click "Download template", on desktop and on a phone width.
3. Download the ZIP. Download `degraded/` of the Smoke test track.
4. In the template folder, run the command of the dialog with the smoke `degraded` folder.
   Make sure that `outputs/restoration_outputs.jsonl` has one line with the ID
   `dash-smoke-001--fixture-gain-noise`. This test passed on 2026-12-09.

### The upload takes a ZIP of the project

The template `Dockerfile` copies `model.py`, `run_inference.py` and `requirements.txt` into
the image. A Dockerfile alone cannot build it. The drop zone of the draft now takes one ZIP
of the template folder, with the `Dockerfile` at its root. The file picker offers `.zip`
files only. If the user drops another file, the card shows an error and keeps the old file.
The card title is "Project", and the texts say "project ZIP". The checks still name the
Dockerfile, because they examine the Dockerfile in the ZIP.

This is a frontend change only. No backend upload exists yet. The backend must unpack the
ZIP and build the image with the folder as the build context.

## Review changes

1. `CommandBox.vue` catches a failed copy. Then the copy button shows an error icon and tells the user to select the command and copy it by hand.
2. The test hint says that the command is for bash or zsh (macOS, Linux or WSL).
3. The "How it works" step 2 names `/output/audio` and `/output/restoration_outputs.jsonl`.
4. A new global class `.plain-link` in `app.scss` removes the browser look of a link, like `.plain-button` for buttons. It replaces the `text-decoration: none` rules of `BackButton`, `AppBrand`, `PrimaryNav`, `MySubmissions`, `ComparePanel`, `RankingTable` and `TemplateDialog`.
