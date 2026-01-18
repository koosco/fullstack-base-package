.PHONY: help install dev build start clean test lint type-check db-setup db-push db-generate db-studio db-seed docker-up docker-down docker-logs docker-clean setup-env

# Default target
.DEFAULT_GOAL := help

# Colors for output
BLUE := \033[0;34m
GREEN := \033[0;32m
YELLOW := \033[0;33m
RED := \033[0;31m
NC := \033[0m # No Color

##@ General

help: ## Display this help message
	@echo "$(BLUE)Available commands:$(NC)"
	@awk 'BEGIN {FS = ":.*##"; printf "\n"} /^[a-zA-Z_-]+:.*?##/ { printf "  $(GREEN)%-20s$(NC) %s\n", $$1, $$2 } /^##@/ { printf "\n$(YELLOW)%s$(NC)\n", substr($$0, 5) } ' $(MAKEFILE_LIST)

##@ Setup

install: ## Install dependencies
	@echo "$(BLUE)Installing dependencies...$(NC)"
	npm install

setup-env: ## Create .env file from .env.example
	@if [ ! -f .env ]; then \
		echo "$(BLUE)Creating .env file...$(NC)"; \
		cp .env.example .env; \
		echo "$(GREEN).env file created. Please update with your credentials.$(NC)"; \
	else \
		echo "$(YELLOW).env file already exists.$(NC)"; \
	fi

setup: install setup-env db-setup db-seed ## Complete project setup (install + env + db)
	@echo "$(GREEN)✓ Project setup complete!$(NC)"
	@echo "$(YELLOW)Run 'make dev' to start development server$(NC)"

##@ Development

dev: ## Start development server
	@echo "$(BLUE)Starting development server...$(NC)"
	npm run dev

build: ## Build for production
	@echo "$(BLUE)Building project...$(NC)"
	npm run build

start: ## Start production server
	@echo "$(BLUE)Starting production server...$(NC)"
	npm start

clean: ## Clean build artifacts and node_modules
	@echo "$(BLUE)Cleaning project...$(NC)"
	rm -rf .next
	rm -rf node_modules
	rm -rf out
	@echo "$(GREEN)✓ Clean complete$(NC)"

clean-all: clean ## Clean everything including database
	@echo "$(BLUE)Cleaning database...$(NC)"
	rm -rf drizzle
	@echo "$(GREEN)✓ Full clean complete$(NC)"

##@ Code Quality

lint: ## Run ESLint
	@echo "$(BLUE)Running ESLint...$(NC)"
	npm run lint

lint-fix: ## Run ESLint with auto-fix
	@echo "$(BLUE)Running ESLint with auto-fix...$(NC)"
	npm run lint -- --fix

type-check: ## Run TypeScript type checking
	@echo "$(BLUE)Running TypeScript type check...$(NC)"
	npm run type-check

format: ## Format code with Prettier (if configured)
	@echo "$(BLUE)Formatting code...$(NC)"
	npx prettier --write "**/*.{ts,tsx,js,jsx,json,css,md}"

check: lint type-check ## Run all checks (lint + type-check)
	@echo "$(GREEN)✓ All checks passed$(NC)"

##@ Database

db-generate: ## Generate Drizzle migrations
	@echo "$(BLUE)Generating database migrations...$(NC)"
	npm run db:generate

db-push: ## Push schema to database
	@echo "$(BLUE)Pushing schema to database...$(NC)"
	npm run db:push

db-studio: ## Open Drizzle Studio
	@echo "$(BLUE)Opening Drizzle Studio...$(NC)"
	npm run db:studio

db-seed: ## Seed database with sample data
	@echo "$(BLUE)Seeding database...$(NC)"
	npm run db:seed

db-setup: db-push ## Setup database (generate + push)
	@echo "$(GREEN)✓ Database setup complete$(NC)"

db-reset: ## Reset database (push + seed)
	@echo "$(YELLOW)Resetting database...$(NC)"
	npm run db:push
	npm run db:seed
	@echo "$(GREEN)✓ Database reset complete$(NC)"

##@ Docker

docker-up: ## Start Docker services
	@echo "$(BLUE)Starting Docker services...$(NC)"
	docker-compose up -d
	@echo "$(GREEN)✓ Docker services started$(NC)"

docker-down: ## Stop Docker services
	@echo "$(BLUE)Stopping Docker services...$(NC)"
	docker-compose down
	@echo "$(GREEN)✓ Docker services stopped$(NC)"

docker-logs: ## View Docker logs
	docker-compose logs -f

docker-build: ## Build Docker images
	@echo "$(BLUE)Building Docker images...$(NC)"
	docker-compose build
	@echo "$(GREEN)✓ Docker images built$(NC)"

docker-restart: docker-down docker-up ## Restart Docker services

docker-clean: ## Remove Docker containers and volumes
	@echo "$(YELLOW)Removing Docker containers and volumes...$(NC)"
	docker-compose down -v
	@echo "$(GREEN)✓ Docker cleaned$(NC)"

docker-shell: ## Open shell in app container
	docker-compose exec app sh

##@ Deployment

deploy-build: ## Build for deployment
	@echo "$(BLUE)Building for deployment...$(NC)"
	npm run build
	@echo "$(GREEN)✓ Build complete$(NC)"

deploy-docker: docker-build docker-up ## Deploy with Docker
	@echo "$(GREEN)✓ Deployed with Docker$(NC)"

##@ Utilities

new-component: ## Create new component (usage: make new-component name=MyComponent)
	@if [ -z "$(name)" ]; then \
		echo "$(RED)Error: Please provide component name$(NC)"; \
		echo "Usage: make new-component name=MyComponent"; \
		exit 1; \
	fi
	@mkdir -p components/$(name)
	@echo "'use client'\n\nexport function $(name)() {\n  return (\n    <div>\n      $(name)\n    </div>\n  )\n}" > components/$(name)/$(name).tsx
	@echo "$(GREEN)✓ Component created at components/$(name)/$(name).tsx$(NC)"

new-action: ## Create new server action (usage: make new-action name=myAction)
	@if [ -z "$(name)" ]; then \
		echo "$(RED)Error: Please provide action name$(NC)"; \
		echo "Usage: make new-action name=myAction"; \
		exit 1; \
	fi
	@echo "'use server'\n\nimport { auth } from '@/lib/auth'\nimport { db } from '@/lib/db'\n\nexport async function $(name)() {\n  const session = await auth()\n  if (!session?.user) {\n    throw new Error('Unauthorized')\n  }\n\n  // Your action logic here\n}" > app/actions/$(name).ts
	@echo "$(GREEN)✓ Server action created at app/actions/$(name).ts$(NC)"

update-deps: ## Update dependencies
	@echo "$(BLUE)Updating dependencies...$(NC)"
	npm update
	@echo "$(GREEN)✓ Dependencies updated$(NC)"

check-updates: ## Check for outdated dependencies
	@echo "$(BLUE)Checking for updates...$(NC)"
	npm outdated

##@ Information

info: ## Display project information
	@echo "$(BLUE)Project Information:$(NC)"
	@echo "  Name: linkarchive"
	@echo "  Node: $$(node --version)"
	@echo "  npm: $$(npm --version)"
	@echo ""
	@echo "$(BLUE)Quick Start:$(NC)"
	@echo "  1. make setup      - Complete project setup"
	@echo "  2. make dev        - Start development"
	@echo ""
	@echo "$(BLUE)Docker:$(NC)"
	@echo "  make docker-up     - Start services"
	@echo "  make docker-down   - Stop services"
	@echo ""
	@echo "Run $(GREEN)make help$(NC) for all available commands"

version: ## Display versions
	@echo "$(BLUE)Versions:$(NC)"
	@echo "  Node: $$(node --version)"
	@echo "  npm: $$(npm --version)"
	@which docker > /dev/null && echo "  Docker: $$(docker --version)" || echo "  Docker: not installed"
	@which docker-compose > /dev/null && echo "  Docker Compose: $$(docker-compose --version)" || echo "  Docker Compose: not installed"
