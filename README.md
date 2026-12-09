# corso-github-actions-s3

App Angular di esempio del corso *AWS per Sviluppatori Web*. A ogni push su `main`, GitHub Actions compila l'app
(Node.js 24, `npm ci`, `npm run build`), ottiene credenziali AWS temporanee con OIDC (nessuna chiave salvata su GitHub)
e pubblica `dist/corso-github-actions-s3/browser/` in un bucket S3 configurato come sito statico con
`aws s3 sync --delete`.

- `.github/workflows/deploy.yml`: il workflow
- `iam/trust-policy.json`: chi può assumere il ruolo (solo questo repository, solo il branch `main`)
- `iam/deploy-policy.json`: cosa può fare il ruolo (solo il bucket del sito)

Variabili del repository: `AWS_ROLE_ARN`, `S3_BUCKET`.
