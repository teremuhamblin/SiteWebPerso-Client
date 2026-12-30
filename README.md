<div align="center">

![SiteWebPerso-Client](assets/banner.svg)

# ✨ SiteWebPerso-Client

### Client officiel utilisant SiteWebPerso comme dépendance

[![Version](https://img.shields.io/badge/version-1.0.0-1572B6?style=for-the-badge)](https://github.com/teremuhamblin/SiteWebPerso-Client/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/teremuhamblin/SiteWebPerso-Client/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/teremuhamblin/SiteWebPerso-Client/actions/workflows/ci.yml)

[![Licence](https://img.shields.io/badge/licence-MIT-1572B6?style=for-the-badge)](LICENSE)

</div>

## 📑 Sommaire

- [🎯 Objectif](#-objectif)
- [📁 Structure](#-structure)
- [🔄 Vue d’ensemble](#-vue-densemble)
- [📚 Documentation](#-documentation)

## 🎯 Objectif

Client officiel du projet [SiteWebPerso](https://github.com/teremuhamblin/SiteWebPerso), intégré comme dépendance (submodule).

## 📁 Structure

- `public/` : pages du client
- `sitewebperso/` : dépendance vers le projet principal
- `client-config/` : configuration du client
- `.gitmodules` : déclaration du submodule

## 🔄 Vue d’ensemble

```mermaid
flowchart LR
    C[✨ Client] --> S[🌟 SiteWebPerso]
    C --> GH[🚀 GitHub Pages]
```

## 📚 Documentation

![Documentation](assets/docs.svg)

- [Structure](docs/Structure.md)

![Déploiement](assets/deploy.svg)

## 🔗 Écosystème SiteWebPerso

Les trois projets travaillent ensemble :

```mermaid
flowchart LR
    S[✨ SiteWebPerso<br/>site vitrine] --> C[🧩 SiteWebPerso-Client<br/>client]
    C --> API[🖥️ SiteWebPerso-Server<br/>API & sauvegardes]
    S --> API
```

| Projet | Rôle | Dépôt |
| --- | --- | --- |
| ✨ SiteWebPerso | Site vitrine moderne | [teremuhamblin/SiteWebPerso](https://github.com/teremuhamblin/SiteWebPerso) |
| 🧩 SiteWebPerso-Client | Client officiel (dépendance) | [teremuhamblin/SiteWebPerso-Client](https://github.com/teremuhamblin/SiteWebPerso-Client) |
| 🖥️ SiteWebPerso-Server | Stockage, API, sauvegardes | [teremuhamblin/SiteWebPerso-Server](https://github.com/teremuhamblin/SiteWebPerso-Server) |

📖 Architecture commune : [docs/ECOSYSTEME.md](docs/ECOSYSTEME.md)
