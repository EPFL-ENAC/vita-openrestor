---
status: accepted
issue: 7
last_updated: 2026-12-04
summary: Dataset downloads use a resumable aws s3 sync command. The first data is the smoke test set.
---

# Download interface for the datasets

## Context

Issue 7 asks for a download interface for the small test dataset at
https://datasets.epfl.ch/openrestor. The real splits will be in the terabyte range. For
example, the mock catalog lists 2.19 TB for the SyntheticSimple train split.

Before this change, the download buttons on the Datasets page did nothing.
`frontend/src/components/datasets/SplitDownload.vue` had no click handler.

The page needs these downloads:

- One button that gets everything of a track: train and test, original and degraded.
- One button per split and per part (original or degraded), as today.
- Downloads that continue after a dropped connection, because a full split takes hours or days.

## Decision

Each download button opens a dialog with a command that the user copies into a terminal.
The command is `aws s3 sync` on one prefix of the bucket. A prefix is the folder path of a
group of files in the bucket.

```
AWS_RESPONSE_CHECKSUM_VALIDATION=when_required aws s3 sync s3://openrestor/<prefix> ./openrestor/<prefix> --no-sign-request --endpoint-url https://datasets.epfl.ch
```

`aws s3 sync` copies files in parallel and skips files that are already complete. If the
download stops, the user runs the same command again and it continues.

### Why not a download in the browser

- A browser download of one terabyte file restarts from zero after most failures.
- A zip archive of each split doubles the storage of the bucket.
- The bucket sends no CORS headers. CORS (cross-origin resource sharing) lets a page read files from another domain. Without it, the page cannot read the files and zip them itself.

### Facts tested on the bucket (2026-12-04)

- The bucket answers anonymous S3 list requests: `aws s3 ls --no-sign-request --endpoint-url https://datasets.epfl.ch s3://openrestor/smoke/` lists the five smoke files.
- The bucket supports byte ranges (`HTTP 206`, `accept-ranges: bytes`).
- AWS CLI 2.36 sends the header `x-amz-checksum-mode: ENABLED` on each download. The proxy in front of the bucket answers `403 SignatureDoesNotMatch` to any request with this header. `AWS_RESPONSE_CHECKSUM_VALIDATION=when_required` stops the header, and then the sync works. Older CLI versions ignore the variable.

### Layout of the bucket

The smoke data uses this layout:

```
smoke/2026-11-12-v1/
  README.md
  SHA256SUMS.json
  clean/audio/dash-smoke-001.wav
  degraded/audio/dash-smoke-001.wav
  degraded/index.jsonl
```

For the real dataset, the publish script must use
`<version>/<track>/<split>/<original|degraded>/`. Then each button maps to one prefix.

## Changes

1. `frontend/src/types/datasets.ts`
   - Add `DatasetInfo.storage: { endpoint: string; bucket: string }`.
   - Add `DatasetTrack.ranked: boolean`. A track that is not ranked is on the datasets page only.
   - Add `DatasetTrack.downloadPrefix: string | null`, the prefix of all files of the track.
   - Add `DatasetSplit.download: { prefix: string; parts: Record<SplitPart, string> } | null`. The value `null` means that the data is not published yet, and the buttons are disabled.
2. `frontend/src/mocks/datasets.json`
   - Set `storage` to `{ "endpoint": "https://datasets.epfl.ch", "bucket": "openrestor" }`.
   - Add a last track `smoke-test` ("Smoke test", `ranked: false`) with one `test` split, 1 clip, and `sizeBytes: 15877844` (the sum of the five files). It is last, so the default track stays SyntheticSimple.
   - Set its prefixes: all files `smoke/2026-11-12-v1/`, original `smoke/2026-11-12-v1/clean/`, degraded `smoke/2026-11-12-v1/degraded/`.
   - Add one sample `dash-smoke-001` that plays the real WAV files from the bucket. The player sets no `crossOrigin`, so playback from another domain works.
   - Set `ranked: true`, `downloadPrefix: null` and `download: null` on the other tracks.
3. `frontend/src/api/datasets.ts`: use the mock audio only for samples that have no `audio` in the JSON.
4. New `frontend/src/components/datasets/download.ts`: `syncCommand(storage, prefix)` builds the command. `formatSize` moves here from `SplitCard.vue` and adds MB for small data.
5. New `frontend/src/components/datasets/DownloadDialog.vue`: a `q-dialog` that shows the title, the size, and the command in a terminal box.
   - A copy icon is in the top right corner of the terminal box. After a click, it shows a check mark for two seconds.
   - A cross in the top right corner of the dialog closes it. The dialog has no footer buttons.
   - A hint says that a second run continues the download. A link goes to the AWS CLI install page.
   - The root element is a `div`, because Quasar gives pointer events back only to a `div` child of the dialog.
6. `SplitDownload.vue` accepts `disable`. `SplitCard.vue` has Original, Degraded and All buttons for each split. Each button opens the dialog for its prefix.
7. `frontend/src/pages/DatasetsPage.vue`: add an accent button "Download all" above the recipes button in the side panel. It opens the dialog for `track.downloadPrefix`. If the prefix is `null`, the button is disabled. The heading counts ranked tracks only.
8. `frontend/src/stores/datasets.ts`: add `rankedTracks` and `selectRankedTrack()`. `LeaderboardPage.vue` shows `rankedTracks` as tabs. Both leaderboard pages call `selectRankedTrack()`, because `fetchLeaderboard` throws for a track that it does not score.
9. `frontend/src/i18n/datasets.ts`: add English and French text for the new buttons and the dialog.

## Verification

1. In `frontend/`, run `npm run lint` and the type check.
2. Start the dev server, open Datasets, and select "Smoke test".
3. Click Original, Degraded, and Download all. Copy each command.
4. Run each command in an empty folder. Make sure that the files arrive.
5. Run the command again. Make sure that no file downloads a second time.
6. Compare the WAV hashes with `SHA256SUMS.json` (`shasum -a 256`).
7. Play the smoke sample in the player, in both versions.
8. Make sure that the buttons of the other tracks are disabled.

## Later work

- If the anonymous rclone form `:s3,provider=Other` works on this proxy, add rclone as a second command.
- Ask the bucket owners to accept `x-amz-checksum-mode`, so that the environment variable is no longer necessary.
- A `SHA256SUMS` file per split in the publish script, so that users can check a terabyte download.
