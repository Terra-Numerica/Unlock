.PHONY: help run dev build test deploy-cc deploy-local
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
deploy-cc:       ## Push the runtime subtree to Clever Cloud (clever deploy)
	deploy/clever.sh
deploy-local:    ## Deploy to the internal server: make deploy-local HOST=apps@server
	deploy/local.sh $(HOST)
