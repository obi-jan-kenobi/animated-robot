# animated-robot

A monorepo containing several Node.js applications deployed to Kubernetes, managed via [Helm](https://helm.sh/) charts and [ArgoCD](https://argo-cd.readthedocs.io/).

## Repository layout

```
animated-robot/
├── apps/                   # Node.js applications
│   ├── api/                # REST API service
│   └── worker/             # Background worker service
├── packages/               # Shared internal libraries
│   └── shared/             # Common utilities shared across apps
├── charts/                 # Helm charts (one per app)
│   ├── api/
│   └── worker/
├── argocd/                 # ArgoCD manifests
│   ├── projects/           # ArgoCD AppProject definitions
│   ├── apps/               # ArgoCD Application definitions
│   └── applicationset.yaml # ApplicationSet for automated app management
└── .github/
    └── workflows/
        ├── ci.yml          # Continuous integration (lint, test)
        └── cd.yml          # Continuous delivery (build & push images)
```

## Prerequisites

- [Node.js](https://nodejs.org/) >= 20 (see `.nvmrc`)
- [npm](https://www.npmjs.com/) >= 10
- [Docker](https://www.docker.com/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [Helm](https://helm.sh/docs/intro/install/) >= 3
- [ArgoCD CLI](https://argo-cd.readthedocs.io/en/stable/cli_installation/) (optional)

## Getting started

### Install dependencies

```bash
npm install
```

### Run all tests

```bash
npm test
```

### Run all linters

```bash
npm run lint
```

## Applications

| App | Description | Port |
|-----|-------------|------|
| `api` | REST API service | 3000 |
| `worker` | Background job processor | — |

## Shared packages

| Package | Description |
|---------|-------------|
| `@animated-robot/shared` | Common utilities (logging, config helpers) |

## Deployment

Each application is packaged as a Docker image and deployed to Kubernetes using Helm charts found in `charts/`. ArgoCD watches this repository and automatically syncs the desired state defined in `argocd/` to the cluster.

### Deploy with Helm (manual)

```bash
helm upgrade --install api ./charts/api \
  --namespace animated-robot \
  --create-namespace \
  -f charts/api/values.yaml
```

### ArgoCD setup

1. Apply the AppProject:
   ```bash
   kubectl apply -f argocd/projects/animated-robot.yaml
   ```
2. Apply the ApplicationSet (manages all apps automatically):
   ```bash
   kubectl apply -f argocd/applicationset.yaml
   ```

## Adding a new application

1. Create a new directory under `apps/<name>/` with a `package.json`, `src/`, and `Dockerfile`.
2. Add a Helm chart under `charts/<name>/`.
3. ArgoCD will automatically detect the new chart via the `ApplicationSet` and create a corresponding `Application`.
