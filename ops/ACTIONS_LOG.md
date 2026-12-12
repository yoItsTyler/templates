# Production actions log

| Date (UTC) | Action | IDs | Counts | Result | Reversal |
|---|---|---|---|---|---|
| 2026-12-12 20:43 | Enabled Firestore API and created Firestore database (approved 2026-11-28). Created as a side effect of `firebase deploy --only firestore:rules --dry-run` — the CLI creates a missing database even on dry run. | project `lune-vista`, db `(default)`, nam5, Native | 1 database, 0 documents | OK, location verified nam5 | Delete database in console (location is permanent; re-create needs a new db id or waiting period) |
| 2026-12-12 | Deployed `firestore.rules` (create-only `leads`, deny all else) | project `lune-vista` | 1 ruleset | OK | Redeploy previous ruleset from console Rules history |
| 2026-12-12 20:44 | Deployed hosting to preview channel `preview`, 7-day expiry | site `lune-vista`, https://lune-vista--preview-ckwxc6er.web.app | 1 channel | OK; live channel untouched (last release 2024-05-08) | `firebase hosting:channel:delete preview` |
