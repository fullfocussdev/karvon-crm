SHELL := /bin/sh

.PHONY: api-format-check api-mod-verify api-vet api-test api-build web-install web-lint web-typecheck web-test web-build db-config check

api-format-check:
	test -z "$$(gofmt -l services/api)"

api-mod-verify:
	cd services/api && go mod verify

api-vet:
	cd services/api && go vet ./...

api-test:
	cd services/api && go test -race ./...

api-build:
	cd services/api && go build ./...

web-install:
	pnpm install --frozen-lockfile

web-lint:
	pnpm web:lint

web-typecheck:
	pnpm web:typecheck

web-test:
	pnpm web:test

web-build:
	pnpm web:build

db-config:
	POSTGRES_USER=karvon_ci POSTGRES_PASSWORD=ci-config-only POSTGRES_DB=karvon_ci docker compose config --quiet

check: api-format-check api-mod-verify api-vet api-test api-build web-lint web-typecheck web-test web-build db-config
