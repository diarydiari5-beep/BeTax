# BeTax

Application mobile d'information sur les taxi-be d'Antananarivo : lignes, temps d'attente, affluence en temps réel, état du trafic, réservation de siège et signalements des usagers.

## Stack

- React 19 + TypeScript
- Vite 8 + Tailwind CSS 4
- Données de démonstration (application 100 % frontend)

## Développement local

```bash
npm install --legacy-peer-deps
npm run dev
```

L'application est disponible sur http://localhost:3000.

## Vérifications

```bash
npm run lint
npm run build
```

## Déploiement sur Vercel

1. Importer le dépôt GitHub `diarydiari5-beep/BeTax` dans Vercel.
2. Framework preset : **Vite**.
3. Build command : `npm run build`.
4. Output directory : `dist`.
5. Aucune variable d'environnement n'est requise.

Le fichier `.npmrc` active `legacy-peer-deps` pour que l'installation des dépendances passe sur Vercel.
