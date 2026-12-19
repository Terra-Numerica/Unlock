.PHONY: help dev build test deploy-cc deploy-local
help:            ## List targets
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-16s %s\n",$$1,$$2}'
dev:             ## Backend (3001) + Vite frontend (5173): run in two terminals with npm run dev:backend / dev:frontend
	@echo "npm run dev:backend  &&  npm run dev:frontend"
build:           ## Build the frontend into backend/public (BASE_PATH=/)
	deploy/build-frontend.sh $(or $(BASE_PATH),/)
test:            ## Run backend + frontend tests
	npm test
deploy-cc:       ## Push the runtime subtree to Clever Cloud (clever deploy)
	deploy/clever.sh
deploy-local:    ## Deploy to the internal server: make deploy-local HOST=apps@server
	deploy/local.sh $(HOST)
