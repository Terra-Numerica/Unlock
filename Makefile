.PHONY: help install clean run dev dev-backend dev-frontend build test test-backend test-frontend lint push deploy-cc deploy-local show-version bump-patch bump-minor bump-major health leaderboard check-version release
help:            ## List targets
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-16s %s\n",$$1,$$2}'
install:         ## Install the backend and frontend dependencies, as locked (never run `npm install` at the root)
	npm --prefix backend ci
	npm --prefix frontend ci
clean:           ## Remove the dependencies and the built frontend (the database is kept)
	rm -rf backend/node_modules frontend/node_modules backend/public
run:             ## Run locally as in production: build the frontend, serve everything on http://localhost:3001
	deploy/build-frontend.sh /
	npm start
dev:             ## Dev mode: backend (3001, --watch) + Vite frontend with hot reload (5173)
	trap 'kill 0' INT TERM EXIT; \
	npm run dev:backend & npm run dev:frontend & wait
dev-backend:     ## Dev mode, backend only (3001, --watch)
	npm run dev:backend
dev-frontend:    ## Dev mode, Vite frontend only (5173)
	npm run dev:frontend
build:           ## Build the frontend into backend/public (BASE_PATH=/)
	deploy/build-frontend.sh $(or $(BASE_PATH),/)
test:            ## Run backend + frontend tests
	npm test
test-backend:    ## Run the backend tests only
	npm --prefix backend test
test-frontend:   ## Run the frontend tests only
	npm --prefix frontend test
lint:            ## Check the frontend code (ESLint)
	npm --prefix frontend run lint
push:            ## Push the commits and version tags to GitHub
	git push --follow-tags
deploy-cc:       ## Push the runtime subtree to Clever Cloud (clever deploy), from main only
	$(if $(shell git status --porcelain --untracked-files=no),$(error Git repository has uncommitted changes))
	$(if $(filter-out main,$(shell git branch --show-current)),$(error Deployment is only allowed from main))
	deploy/clever.sh
deploy-local:    ## Deploy to the internal server: make deploy-local HOST=apps@server
	deploy/local.sh $(HOST)

# The version lives in the root package.json; `npm version` copies it to backend/ and frontend/
# (scripts/sync-version.mjs), commits and creates the annotated vX.Y.Z tag. Publish with `git push --follow-tags`.
show-version:    ## Display the current version
	@node -p "require('./package.json').version"
bump-patch:      ## Bump the patch version (1.0.0 -> 1.0.1): commit + tag, from main only
	$(call check-bump)
	npm version patch
bump-minor:      ## Bump the minor version (1.0.0 -> 1.1.0): commit + tag, from main only
	$(call check-bump)
	npm version minor
bump-major:      ## Bump the major version (1.0.0 -> 2.0.0): commit + tag, from main only
	$(call check-bump)
	npm version major

define check-bump
$(if $(shell git status --porcelain --untracked-files=no),$(error Git repository has uncommitted changes))
$(if $(filter-out main,$(shell git branch --show-current)),$(error A version can only be bumped from main))
endef

# API of a running instance. Target: HOST (a host name, https is assumed, or a full URL such as
# http://localhost:3001). Without HOST, the Clever Cloud application of .clever.json is used
# (CC_ALIAS selects another one when several are linked): https://app-<id>.cleverapps.io
# APP_URL is distinct from HOST, which deploy-local uses as an ssh target.
CC_URL = $(shell node -p "const a = require('./.clever.json').apps.find(a => !process.env.CC_ALIAS || a.alias === process.env.CC_ALIAS); 'https://' + a.app_id.replace('_', '-') + '.cleverapps.io'" 2>/dev/null)
APP_URL = $(if $(HOST),$(if $(filter http%,$(HOST)),$(HOST),https://$(HOST)),$(CC_URL))
define check-url
$(if $(APP_URL),,$(error No target: set HOST=<host or URL>, or link the application with 'clever link'))
endef

health:          ## GET /api/health of a running instance (HOST=host or URL, default: the Clever app of .clever.json)
	$(call check-url)
	@echo "$(APP_URL)/api/health" >&2
	@curl -fsS -m 15 $(APP_URL)/api/health; echo

check-version:   ## Check that the served JavaScript carries the current version (same HOST rule)
	$(call check-url)
	@v=$$(node -p "require('./package.json').version"); \
	js=$$(curl -fsS -m 15 $(APP_URL)/ | grep -oE 'assets/index-[^"]+\.js' | head -1); \
	if curl -fsS -m 60 "$(APP_URL)/$$js" | grep -F "\"$$v\"" >/dev/null; then echo "Version $$v is served by $(APP_URL)"; \
	else echo "Version $$v is NOT served by $(APP_URL)" >&2; exit 1; fi

# Publication in one go. Everything that can fail without leaving a trace (tests, build, Clever setup)
# runs before the version is tagged. HOST is emptied: the checks must target what deploy-cc deployed.
LEVEL ?= patch
release:         ## Test, bump, push, deploy to Clever Cloud and check: make release [LEVEL=patch|minor|major]
	$(if $(filter-out patch minor major,$(LEVEL)),$(error LEVEL must be patch, minor or major))
	$(call check-bump)
	@command -v clever >/dev/null && test -f .clever.json || { echo "Clever CLI or 'clever link' missing" >&2; exit 1; }
	$(MAKE) test
	$(MAKE) build BASE_PATH=/
	$(MAKE) bump-$(LEVEL)
	$(MAKE) push
	$(MAKE) deploy-cc
	$(MAKE) health HOST=
	$(MAKE) check-version HOST=

leaderboard:     ## GET /api/leaderboard: pseudo and temps_secondes of the best games (same HOST rule)
	$(call check-url)
	@echo "$(APP_URL)/api/leaderboard" >&2
	@curl -fsS -m 15 $(APP_URL)/api/leaderboard | (jq . 2>/dev/null || cat); echo
