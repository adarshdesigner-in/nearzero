# Control plane API documentation

These files describe the control plane's own JSON API under `/api/v1`, which the web console uses.

## Shared rules

Errors, session cookies, and `Cache-Control: no-store` conventions are defined in [identity.md](identity.md). Workspace scoping, IDs, and permission words for services and related objects are defined in [projects.md](projects.md).

## API areas

| File | What it covers |
| --- | --- |
| [agent.md](agent.md) | Agent sessions, streamed turns, secure chat forms, permission cards, attachments, research, and suggestions. |
| [analytics.md](analytics.md) | Request analytics across Nearzero host and server routers for each workspace. |
| [backups.md](backups.md) | Backup destinations, database and volume backups, restores, and the backup scheduler. |
| [compose.md](compose.md) | Compose stack deployments, previews, lifecycle controls, container logs, terminals, and volumes. |
| [deploys.md](deploys.md) | Application and database sources, builders, deployment pipeline, runtime logs, terminals, webhooks, and teardown. |
| [domains.md](domains.md) | Domains, hostnames, TLS certificates, managed DNS, and the console address. |
| [firewall.md](firewall.md) | Per-server draft and published firewall rules applied by the runner to Traefik. |
| [git-providers.md](git-providers.md) | Connected GitHub, GitLab, Bitbucket, and Gitea accounts, remote reads, provider sources, and push deploys. |
| [identity.md](identity.md) | Sign-in, registration, two-factor auth, workspaces, members, invitations, access policies, and API keys. |
| [migration.md](migration.md) | Exporting, importing, rolling back, and finalizing a 0.1.x install upgrade to 1.0. |
| [monitoring.md](monitoring.md) | Server CPU, memory, disk, and uptime charts plus threshold alerts. |
| [notifications.md](notifications.md) | Workspace notification channels for chat apps, email, push services, and webhooks. |
| [previews.md](previews.md) | Per-pull-request preview deployments and automatic cleanup for connected Git repositories. |
| [projects.md](projects.md) | Projects, environments, services, cross-environment copies, variables, and delete plans. |
| [screenshots.md](screenshots.md) | Post-deploy app screenshots captured by the runner for cards and pull request previews. |
| [security.md](security.md) | Two-factor rules, SSO (OIDC and SAML), SCIM, sessions, audit log, and access reports. |
| [server-setup.md](server-setup.md) | Bootstrapping servers over SSH, setup validation, security audits, cleanup, and server deletion. |
| [servers.md](servers.md) | Server and SSH key records, runner status and metrics, containers, logs, terminals, and router routes. |
| [status-page.md](status-page.md) | Per-workspace public status page settings and published status endpoint. |
| [tasks.md](tasks.md) | Scheduled and on-demand scripts run inside containers, on servers, or on the Nearzero host. |
| [templates.md](templates.md) | Catalog of ready-to-deploy Compose application templates. |
