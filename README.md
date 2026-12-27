# Stash — App edition

One static, responsive PWA using the existing Stash v5.8 mobile UI and desktop v2 layout. Both layouts use the same revised import flow, financial engine, Supabase project, and account-owned data. No database migration is needed.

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

Updates activate when the old app windows close; don't clear browser storage to update. Increment the version in sw.js with each deployment. Do not replace the cloud records just to install the app. No push notifications or bank/email/SMS integrations are included.
