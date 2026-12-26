.PHONY: help run dev build test deploy-cc deploy-local show-version bump-patch bump-minor bump-major
help:            ## List targets
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-16s %s\n",$$1,$$2}'
run:             ## Run locally as in production: build the frontend, serve everything on http://localhost:3001
	deploy/build-frontend.sh /
	npm start
dev:             ## Dev mode: backend (3001, --watch) + Vite frontend with hot reload (5173)
	trap 'kill 0' INT TERM EXIT; \
	npm run dev:backend & npm run dev:frontend & wait
build:           ## Build the frontend into backend/public (BASE_PATH=/)
	deploy/build-frontend.sh $(or $(BASE_PATH),/)
test:            ## Run backend + frontend tests
	npm test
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
