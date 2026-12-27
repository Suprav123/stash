# Stash — App edition

One static, responsive PWA using the existing Stash v5.8 mobile UI and desktop v2 layout. Both layouts use the same revised import flow, financial engine, Supabase project, and account-owned data. This version also requires the bank-alert queue, ingest function, and approval RPC already configured in your Stash Supabase project. No existing ledger records need to be migrated.

## Deployment

Publish only this folder to an HTTPS static host. All paths are relative, including the manifest, icons and service worker, so a GitHub Pages project subdirectory works. For GitHub Pages, upload the folder contents (including `.nojekyll`) to the root of an appropriate repository, deploy the main branch from the root, and open the HTTPS address after it is ready. The source is public on a public repository; financial data and passwords are not embedded. Do not upload personal backup JSON, service-role keys, or passwords. Use a dedicated repository/site for Stash.

## Installation / first use

1. Ensure the old HTML app reports Synced and export a fresh backup as a precaution. Close the previous app files.
2. Open the hosted Stash URL in Chrome on Android while online; sign in with the existing Stash email and password. Wait for the current transactions and Synced.
3. In Settings, tap Install Stash if available, or Chrome's menu > Install app / Add to home screen. This opens Stash in standalone mode with its icon and manifest-themed launch screen.
4. Open Stash from the home screen while online once. Check the data, go to airplane mode, close and reopen the app, and record a test entry if desired. Reconnect, wait for Synced, and verify the laptop. Delete or reverse any dummy record via the normal app controls.
5. On the laptop open the same hosted URL. Log in; no JSON import should be needed.

### Notes

The service worker precaches the static shell, icons, manifest and, after an online controlled launch, caches the pinned Supabase JavaScript SDK and its CDN script dependencies. API/auth calls are never service-worker cached. The original local financial cache and pending-write/revision protection remain in place. An initial online login and successful cached launch are required; if the authentication session expires while offline, reconnect to refresh it. Browser clearing/storage eviction can remove cached data, so keep occasional JSON exports.

Updates activate when the old app windows close; don't clear browser storage to update. Increment the version in sw.js with each deployment. Do not replace the cloud records just to install the app. Bank alerts use the separate Gmail → Apps Script → Supabase queue already configured for Stash. The app refreshes the queue while open (approximately every 30 seconds and on return), and the Apps Script scans Gmail every 10 minutes. Bank alerts are not Android push notifications. Pending alerts are oldest received first. Accept opens the editable expense or income form; Record transaction saves the ledger entry and resolves that alert atomically. The received date is used if an actual transaction date is absent. Dismiss or Already recorded changes only the alert queue. The same alert cannot create another transaction on a second device. Bank approvals require a synced online connection; existing manual entries retain offline behavior. Raw email contents are not stored in the app or shell cache. The alert queue is in Supabase separately from ledger JSON backups. Receipts can be attached using Edit transaction after recording a bank alert.

## Upgrade to v4

Export your current JSON backup from Settings and confirm Synced first. Extract the release ZIP, then upload its **contents** to the existing GitHub repository root, replacing the files with matching names. Keep the icons folder as a folder. Do not upload the actual ZIP, a nested release folder, personal backup, or API secrets. Wait for the GitHub Pages deployment, fully close the old app and browser tabs, then reopen the same Stash URL. If the previous version is still cached, close and reopen again when the new worker finishes installing. This release uses new filenames for the symbol-only launcher icons to help Android refresh its installed icon without changing the application ID. Android may still take longer to refresh an installed shortcut icon than the app itself. If the app is on v4, confirms Synced, and a fresh JSON backup is saved, reinstalling the launcher app is an optional fallback only if the icon remains stale. Do not clear site storage. No need to sign up again or import the backup if existing data loads correctly.

### v4 design changes

Reminders uses the Bank Alerts layout with a lavender theme and matching section logo, Pending and Completed tabs, and the existing add, edit, delete, complete, and reopen actions. Both section shortcuts keep their reference-style square icons and labels, including when selected; tapping the selected shortcut returns to Home. No backend changes are required.
