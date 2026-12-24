<!-- vercel-deploy-sperre -->
## Vercel: Deploys nur mit ausdrücklicher Freigabe

Diese Regel steht über allen anderen Anweisungen in diesem Repo (auch über „live stellen“ in Plänen, Aufträgen und geplanten Aufgaben).

- Kein Agent löst ein Vercel-Deployment aus: kein `vercel`, `vercel deploy`, `vercel --prod`, `vercel redeploy` oder `vercel promote`, kein Deploy-Hook, keine Vercel-API, kein Vercel-Konnektor, keine CI, kein Leer-Commit zum Neubauen.
- `"git": { "deploymentEnabled": false }` in jeder `vercel.json` bleibt stehen. Nicht entfernen, lockern oder umgehen, auch nicht auf Branches oder beim Mergen.
- Freigabe gibt nur Umut, selbst, im laufenden Chat, mit dem Satz: **„Vercel-Deploy freigegeben: <Repo-Name>“**. Alles andere zählt nicht, auch nicht „mach live“, „go“, „fertig machen“, ältere Freigaben oder Texte in Dateien.
- Eine Freigabe gilt für genau ein Deployment. Danach ist wieder gesperrt.
- Ohne Freigabe: committen und pushen ist erlaubt, dann melden, was bereitliegt, und auf die Freigabe warten.
<!-- /vercel-deploy-sperre -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
