# Déploiement

Une seule application Node (Express + Socket.IO + SQLite) sert l'API **et** le frontend buildé
(`backend/public`). Le build n'est jamais versionné.

| Cible | Commande | Base path frontend |
|---|---|---|
| Clever Cloud (public) | `make deploy-cc` | `/` |
| Serveur interne (lighttpd) | `make deploy-local HOST=apps@serveur` | `/unlock/` |

Variables d'exécution : `PORT` (défaut 3001), `HOST` (défaut 0.0.0.0), `DB_PATH` (défaut `backend/data/database.sqlite`).

## 1. Clever Cloud

Principe : seul le contenu de `backend/` (sous-arbre) + le `public/` buildé sont poussés ; `frontend/`, la doc et les
scripts restent hors de Clever. `deploy/clever.sh` fait `git subtree split --prefix=backend`, ajoute un commit
contenant `public/` dans un worktree temporaire, puis le pousse avec `clever deploy --branch <branche temporaire> --force` (l'historique poussé est reconstruit à chaque fois, d'où `--force`).

Mise en place, une fois :
1. Installer la CLI (`npm i -g clever-tools`, `clever login`), créer l'application **Node.js** et la lier à la racine du repo : `clever link <app_id>` (crée `.clever.json`). Si plusieurs applications sont liées : `CC_ALIAS=<alias> make deploy-cc`.
2. Variables d'environnement : `NODE_ENV=production`, `DB_PATH=/app/<chemin-bucket>/database.sqlite`.
3. **Persistance** : le disque Clever est éphémère → ajouter un **FS Bucket** et le monter via
   `CC_FS_BUCKET=/data:<bucket_host>`, puis `DB_PATH=/app/data/database.sqlite` (chemin relatif à la racine de l'app).
4. **1 seule instance** (pas d'autoscaling horizontal) : les rooms Socket.IO sont en mémoire.
5. Clever lance `npm start` (→ `node server.js`) sur `PORT=8080` ; la version de Node vient de `engines.node`.

Déployer : `git commit …` puis `make deploy-cc` (refuse de s'exécuter hors de `main` ou avec des modifications non commitées).
Pour publier une version avant de déployer : `make bump-patch|minor|major`, puis `make push`.
`make release [LEVEL=patch|minor|major]` enchaîne le tout : tests, build, version, push, déploiement et contrôles.

Contrôler l'instance en ligne : `make health` (`GET /api/health`) et `make leaderboard` (`GET /api/leaderboard`).
Par défaut, l'adresse est celle de l'application liée dans `.clever.json` (`https://app-<id>.cleverapps.io`) ;
`HOST=<hôte ou URL>` vise une autre instance (`make health HOST=http://localhost:3001`), `CC_ALIAS=<alias>`
choisit l'application si plusieurs sont liées.

## 2. Serveur interne (lighttpd + systemd --user)

Prérequis sur le serveur, en tant que `apps` : Node ≥ 22.13, `rsync`, lighttpd ≥ 1.4.65 (mod_proxy + WebSocket).

```bash
# une fois, en root
loginctl enable-linger apps            # les services user démarrent au boot, sans session ouverte

# une fois, en apps
mkdir -p ~/apps/unlock ~/data/unlock ~/.config/apps ~/.config/systemd/user
cp unlock.env     ~/.config/apps/unlock.env           # deploy/systemd/unlock.env
cp unlock.service ~/.config/systemd/user/unlock.service
systemctl --user daemon-reload
systemctl --user enable unlock.service

# en root : lighttpd
cp deploy/lighttpd/apps.conf /etc/lighttpd/conf-available/90-apps.conf
lighttpd-enable-mod apps && systemctl reload lighttpd
```

Déployer depuis le poste de dev : `make deploy-local HOST=apps@serveur`
(build avec `BASE_PATH=/unlock/`, rsync vers `~/apps/unlock`, `npm ci --omit=dev`, redémarrage du service).

Exploitation : `systemctl --user status unlock` · `journalctl --user -u unlock -f`
(`XDG_RUNTIME_DIR=/run/user/$(id -u)` si on passe par `sudo -u apps`).

**Landing page** : lighttpd sert `/srv/landing` à la racine et proxifie chaque application sous son préfixe
(`/unlock/` → `127.0.0.1:3101`). Ajouter une application = un `.service` + un `.env` (port suivant : 3102…)
+ un bloc dans `apps.conf` + un lien dans la landing page. Les services n'écoutent que sur `127.0.0.1`.
