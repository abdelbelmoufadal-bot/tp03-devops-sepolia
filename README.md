# Projet 3 : Automatisation des tests et Déploiement CI/CD sur Sepolia

## 1. Objectifs du Projet
Ce projet répond aux exigences du **Troisième devoir** :
- Écrire un contrat intelligent en Solidity (`contracts/SimpleContract.sol`).
- Écrire des tests unitaires automatisés complets (`test/SimpleContract.test.js`).
- Mettre en place un pipeline CI/CD complet avec **GitHub Actions** (`.github/workflows/deploy.yml`).
- Configurer l'environnement de déploiement automatique sur le réseau de test Ethereum **Sepolia**.
- Documenter la preuve de déploiement et l'architecture DevOps.

---

## 2. Structure du Projet
```
TP03_DevOps_CI_CD/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Workflow GitHub Actions CI/CD
├── contracts/
│   └── SimpleContract.sol      # Contrat Solidity
├── scripts/
│   └── deploy.js               # Script de déploiement Hardhat
├── test/
│   └── SimpleContract.test.js  # Tests unitaires automatisés
├── hardhat.config.js           # Configuration Hardhat (Sepolia, Compilateur)
├── package.json                # Dépendances Node.js
└── README.md                   # Ce guide
```

---

## 3. Configuration des Secrets GitHub Actions

Pour permettre à GitHub Actions de déployer automatiquement sur Sepolia lors d'un `git push`, configurez ces 3 secrets dans votre dépôt GitHub (**Settings** > **Secrets and variables** > **Actions**) :

1. `SEPOLIA_RPC_URL` :
   - URL d'un nœud Sepolia (ex: `https://sepolia.infura.io/v3/VOTRE_CLE` ou `https://eth-sepolia.g.alchemy.com/v2/VOTRE_CLE` ou le RPC public `https://rpc.sepolia.org`).
2. `PRIVATE_KEY` :
   - Clé privée de votre portefeuille de test (avec quelques Sepolia ETH pour payer le gaz).
3. `ETHERSCAN_API_KEY` :
   - Clé API Etherscan (facultatif, pour la vérification automatique du code source).

---

## 4. Exécution locale des tests

```bash
cd TP03_DevOps_CI_CD
npm install
npx hardhat test
```
Résultat attendu :
```
  SimpleContract - Tests Unitaires Automatisés (CI/CD)
    ✔ 1. Doit initialiser le message et le propriétaire correctement
    ✔ 2. Doit permettre au propriétaire de modifier le message
    ✔ 3. Doit rejeter la modification par un utilisateur non-propriétaire
    ✔ 4. Doit émettre l'événement MessageUpdated lors de la mise à jour

  4 passing (1s)
```

---

## 5. Preuve de Déploiement Sepolia

Lorsque GitHub Actions exécute le script `scripts/deploy.js`, les logs du runner GitHub affichent l'adresse de déploiement et la preuve vérifiable :
- **Contrat déployé** : `0x...`
- **Lien Etherscan** : `https://sepolia.etherscan.io/address/0x...`
- **Capture d'écran et logs** : À joindre au rapport final comme exigé par le sujet.
