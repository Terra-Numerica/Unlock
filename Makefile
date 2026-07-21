SHELL = /bin/bash

.ONESHELL:

-include .secrets.mk
include .env

VERSION?=$$(git describe --long 2>/dev/null | tr -d 'v' | cut -d- -f 1-2 | sed 's/-0$$//' || echo "0.0.0")$(BRANCH_SUFFIX)

APP_ID ?= unlock
REGISTRY_HOST ?= ghcr.io
IMAGE_REGISTRY = $(REGISTRY_HOST)/terra-numerica
IMAGE_NAME = $(APP_ID)
IMAGE_VERSION = $(VERSION)
IMAGE_FRONTEND = $(IMAGE_REGISTRY)/$(IMAGE_NAME)-frontend
IMAGE_BACKEND = $(IMAGE_REGISTRY)/$(IMAGE_NAME)-backend
BASE_PATH = /$(APP_ID)/
BRANCH_SUFFIX?=$$(echo "-"$$(git branch --show-current) | sed 's/-develop//' | sed 's!/!_!g')
LATEST=latest$(BRANCH_SUFFIX)


SERVER_DEPLOYMENT_PATH = "/srv/$(APP_ID)/"
SERVER_DEPLOYMENT_SRC = srv/$(APP_ID)
DEPLOYED_VERSION=$$(grep '^IMAGE_VERSION' $(SERVER_DEPLOYMENT_SRC)/.env | cut -d= -f2)


COMPOSE = -f srv/$(APP_ID)/docker-compose.yaml
COMPOSE_DEV = $(COMPOSE) -f docker-compose.dev.yaml

SSH_USER ?=
SERVER_HOST ?=

CSI_HIGH = \033[1;37m
CSI_RESET = \033[0m
CSI_PROMPT = \033[36m

.PHONY: help
help:
	@echo -e "\n$(CSI_HIGH)--- Unlock Escape Game (v$(VERSION)) ---$(CSI_RESET)\n"
	echo -e "Targets disponibles:\n"
	egrep -h '\s##\s' $(MAKEFILE_LIST) \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  $(CSI_PROMPT) %-20s$(CSI_RESET) %s\n", $$1, $$2}' \
		| sort
	echo ""

define env_usage
	$(error Erreur : $(1) n'est pas défini. Utilisez 'make [commande] SSH_USER=votre_user SSH_HOST=votre_serveur', ou bien créez un fichier .secrets.mk avec ces variables.)
endef

.PHONY: check-env
check-env:						## Vérifie la présence des variables d'environnement obligatoires
ifndef SSH_USER
	@$(call env_usage,SSH_USER)
endif
ifndef SSH_HOST
	@$(call env_usage,SSH_HOST)
endif
	@echo "Variables d'environnement OK."

.PHONY: build
build:							## Construit les images Docker frontend et backend
	@echo "--- Construction des images Docker ---"
	docker build \
		-t $(IMAGE_FRONTEND):$(IMAGE_VERSION) \
		-t $(IMAGE_FRONTEND):latest \
		--build-arg BASE_PATH=$(BASE_PATH) \
		-f frontend/Dockerfile ./frontend
	docker build \
		-t $(IMAGE_BACKEND):$(IMAGE_VERSION) \
		-t $(IMAGE_BACKEND):latest \
		-t $(IMAGE_REGISTRY)/$(IMAGE_NAME):latest \
		-f backend/Dockerfile ./backend

.PHONY: image
image: build

.PHONY: publish
publish: build					## Publication des images Docker sur le repo Git
	@echo "--- Publication sur ${IMAGE_REGISTRY} ---"
	echo $(CR_PAT) | docker login $(REGISTRY_HOST) -u $(GITHUB_ACTOR) --password-stdin
	docker push $(IMAGE_FRONTEND):$(IMAGE_VERSION)
	docker push $(IMAGE_FRONTEND):latest
	docker push $(IMAGE_BACKEND):$(IMAGE_VERSION)
	docker push $(IMAGE_BACKEND):latest

.PHONY: push
push: publish

.last-deployed: $(SERVER_DEPLOYMENT_SRC)/.env
	@echo "---------- Deploying version $(DEPLOYED_VERSION) on server..."
	rsync $< $(SERVER_DEPLOYMENT_SRC)/docker-compose.yaml $(SERVER_HOST):$(SERVER_DEPLOYMENT_PATH)/
	#ssh -tt $(SERVER_HOST) "cd $(SERVER_DEPLOYMENT_PATH) && docker-compose up -d"
	#echo $(DEPLOYED_VERSION) > $@

.PHONY: deploy
deploy:	.last-deployed	## deploy a new version on the server

# .PHONY: deploy
# deploy: check-env publish			## Déploiement sur le serveur (compose + .env)
# 	@echo "# Copie des fichiers de configuration du stack"
# 	rsync -avz src/srv/$(APP_ID)/*  $(SSH_USER)@$(SSH_HOST):$(SERVER_DEPLOYMENT_PATH)

.PHONY: update-service
update-service: check-env		## Mise à jour du service sur le serveur
	@echo "--- Mise à jour du service ---"
	ssh $(SSH_USER)@$(SSH_HOST) "cd $(SERVER_DEPLOYMENT_PATH) && docker compose -p $(APP_ID) pull && docker compose -p $(APP_ID) up -d"

.PHONY: release
release: deploy update-service	## Publie, déploie et met à jour le service
	@echo "--- Mise en production terminée avec succès ! ---"

.PHONY: app-up
app-up:					## Démarre l'application en local (compose production)
	@echo "--- Démarrage du docker-compose (production) ---"
	docker compose $(COMPOSE) -p $(APP_ID) up -d

.PHONY: app-up-dev
app-up-dev:				## Démarre l'application en local (compose dev + hot reload)
	@echo "--- Démarrage du docker-compose (développement) ---"
	docker compose $(COMPOSE_DEV) -p $(APP_ID) up -d --build

.PHONY: app-down
app-down:				## Arrête l'application en local (compose production)
	@echo "--- Arrêt du docker-compose (production) ---"
	docker compose $(COMPOSE) -p $(APP_ID) down

.PHONY: app-down-dev
app-down-dev:				## Arrête l'application en local (compose dev)
	@echo "--- Arrêt du docker-compose (développement) ---"
	docker compose $(COMPOSE_DEV) -p $(APP_ID) down

.PHONY: app-logs
app-logs:				## Affiche les logs (compose production)
	@echo "--- Affichage des logs (production) ---"
	docker compose $(COMPOSE) -p $(APP_ID) logs -f

.PHONY: app-logs-dev
app-logs-dev:				## Affiche les logs (compose dev)
	@echo "--- Affichage des logs (développement) ---"
	docker compose $(COMPOSE_DEV) -p $(APP_ID) logs -f

.PHONY: app-ps
app-ps:					## Affiche les conteneurs (compose production)
	@echo "--- Conteneurs (production) ---"
	docker compose $(COMPOSE) -p $(APP_ID) ps

.PHONY: app-ps-dev
app-ps-dev:				## Affiche les conteneurs (compose dev)
	@echo "--- Conteneurs (développement) ---"
	docker compose $(COMPOSE_DEV) -p $(APP_ID) ps
