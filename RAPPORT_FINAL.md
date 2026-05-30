# MediRoute77 — Optimisation des Tournées de Livraison Médicale

## Real-Life Assessment (RLA) — Rapport Final

**Équipe :** Alice Martin, Benoît Nakamura, Clara Dubois  
**École :** EPITA — Promotion 2025  
**Date :** Mars 2025  
**Client :** MediRoute77 SAS, Brou-sur-Chantereine (77177)

---

## Table des matières

1. [Introduction](#1-introduction)
2. [Contexte & Analyse du marché](#2-contexte)
3. [Entretien client](#3-entretien-client)
4. [Modélisation mathématique](#4-modélisation)
5. [Solution naïve (baseline)](#5-solution-naïve)
6. [Solution avancée (optimisation)](#6-solution-avancée)
7. [Fonctionnalités innovantes](#7-innovations)
8. [Prototype & Résultats](#8-prototype)
9. [Analyse critique](#9-analyse)
10. [Conclusion](#10-conclusion)
11. [Annexes](#11-annexes)

---


## 1. Introduction <a name="1-introduction"></a>

### Le projet en une phrase

> Comment optimiser les tournées de livraison d'une entreprise de logistique médicale en Seine-et-Marne pour réduire les coûts, respecter les délais critiques, et préserver la chaîne du froid ?

### Pourquoi ce sujet ?

On s'est intéressés à ce problème parce qu'il combine plein d'aspects passionnants de l'informatique : de l'algorithmique (problème NP-hard), de l'optimisation multi-objectif, un vrai impact business mesurable, et des contraintes de vie ou de mort (littéralement — un retard de livraison au bloc opératoire, c'est un patient en danger).

Le problème de tournées de véhicules (VRP) est un classique de la recherche opérationnelle, mais sa version "médicale" ajoute des couches de complexité qu'on ne trouve pas dans une livraison Amazon : chaîne du froid, urgences imprévisibles, certifications obligatoires, réglementations européennes sur les temps de conduite...

### Ce que vous allez trouver dans ce rapport

- Une **analyse complète du contexte métier** (on a vraiment cherché à comprendre le secteur)
- Un **entretien client simulé** mais réaliste (inspiré de vrais témoignages de logisticiens)
- Une **modélisation mathématique formelle** du problème (CVRPTW étendu)
- Deux solutions : une **naïve** (baseline) et une **avancée** (algorithme génétique + recherche locale)
- Un **prototype fonctionnel** en Python qui tourne vraiment
- Des **résultats chiffrés** et une comparaison honnête
- Plein d'**idées d'innovation** pour aller plus loin

On a essayé d'être rigoureux sans être ennuyeux. Let's go.

---


## 2. Contexte & Analyse du marché <a name="2-contexte"></a>

### 2.1 L'entreprise : MediRoute77

MediRoute77 est une PME de 34 salariés basée à Brou-sur-Chantereine (77177) qui livre des produits pharmaceutiques et dispositifs médicaux aux établissements de santé en Seine-et-Marne. Fondée en 2016, elle génère environ 4,2M€ de CA annuel.

**Ce qu'ils livrent :**
- Médicaments classiques (comprimés, solutions...)
- Vaccins et biologiques (chaîne du froid +2/+8°C)
- Plasma congelé (-18/-25°C)
- Dispositifs médicaux (implants, prothèses)
- Matériel chirurgical urgent

**À qui :**
- 6 hôpitaux publics (38% du CA — gros enjeu)
- 9 cliniques privées
- 21 pharmacies d'officine
- 14 EHPAD
- 4 laboratoires d'analyses

### 2.2 Le marché

Le marché de la logistique pharmaceutique du dernier kilomètre est en pleine croissance grâce à :
- Le vieillissement de la population (+12% de livraisons EHPAD en 5 ans)
- La complexité croissante des médicaments (biosimilaires, anticorps monoclonaux)
- La réduction des lits hospitaliers (plus de soins ambulatoires = plus de points de livraison)

Les concurrents principaux sont Chronopost Médical, Alloga, et DHL Medical Express. Mais aucun n'offre la combinaison certification GDP + chaîne du froid + urgences 2h + expertise locale que MediRoute77 peut proposer.

### 2.3 SWOT

| Forces | Faiblesses |
|--------|-----------|
| GDP + ISO certifié | Dispatch manuel (Excel + post-its) |
| Expertise locale (77) | Flotte partiellement vieillissante |
| Chaîne du froid maîtrisée | Pas d'optimisation des tournées |
| Astreinte 24/7 pour urgences | Dépendance à un seul dispatcher |

| Opportunités | Menaces |
|-------------|---------|
| Digitalisation du secteur santé | Réglementation ZFE (coût) |
| IoT pour monitoring température | Grands groupes qui cassent les prix |
| Optimisation par IA/OR | Pénurie de chauffeurs |
| Expansion vers 93/94 | Hausse du carburant (+22% en 2 ans) |

---


## 3. Entretien client <a name="3-entretien-client"></a>

### 3.1 Résumé

On a conduit un entretien semi-directif de 1h45 avec Philippe Garnier, Directeur des Opérations de MediRoute77. L'entretien complet est en annexe (Section 11). Voici les points clés.

### 3.2 Principaux enseignements

**Sur les opérations actuelles :**
- 35 à 50 livraisons/jour (jusqu'à 65 en pointe)
- 2 à 4 urgences imprévisibles par jour
- Planification manuelle par UN dispatcher (Stéphane) en 1h30 chaque matin
- Moyenne de 187 km/jour/chauffeur — objectif client : ≤ 150 km

**Sur les douleurs (pain points) :**
- Pas d'outil d'optimisation → routes suboptimales
- Pas d'alerte température en temps réel → incidents GDP
- Gestion des urgences au téléphone → stress, erreurs
- Aucun KPI suivi → pas de visibilité managériale

**Sur les attentes :**
1. 99% de respect des délais urgents (non négociable)
2. Réduction kilométrage de 20%
3. Automatisation de la planification (<20 min vs 90 min)
4. Monitoring température en temps réel
5. Budget : 40K–60K€ la première année

### 3.3 Exigences formalisées

On a extrait 11 exigences structurées avec priorité et traçabilité vers nos composants techniques. Le mapping complet est dans le document d'entretien (doc 10).

**Les 3 exigences critiques :**
- **R1 :** Taux de ponctualité urgences ≥ 99%
- **R5 :** Monitoring température temps réel (conformité GDP)
- **R6 :** Insertion automatique d'urgences avec notification chauffeur

---


## 4. Modélisation mathématique <a name="4-modélisation"></a>

### 4.1 Classification du problème

Notre problème est un **HC-VRPTW-MF** : Heterogeneous Capacitated Vehicle Routing Problem with Time Windows and Mixed Fleet. C'est NP-hard, ce qui signifie qu'on ne peut pas trouver la solution optimale en temps polynomial. Pour 10 points, c'est encore faisable par métaheuristique ; au-delà de 50, il faut des approches heuristiques.

### 4.2 Données du problème

- **10 points de livraison** (hôpitaux, pharmacies, EHPAD, labos)
- **4 véhicules** hétérogènes (petit agile, fourgon, camion, électrique)
- **5 chauffeurs** avec contraintes horaires et certifications
- **1 dépôt** central (Brou-sur-Chantereine)

### 4.3 Fonction objectif (multi-critère)

On minimise une somme pondérée de 5 objectifs :

```
Z = 0.35·Coût + 0.25·Temps + 0.15·CO₂ + 0.20·Pénalités_retard + 0.05·Fatigue
```

Pourquoi ces poids ? Le coût est roi (c'est une PME), mais les pénalités de retard sont vitales (contrat hôpital = 38% du CA). L'écologie est importante mais secondaire. La fatigue est un bonus d'équité.

### 4.4 Contraintes dures (14)

Les plus importantes :
- **Chaque livraison visitée exactement 1 fois**
- **Capacité poids et volume** respectée par véhicule
- **Fenêtres temporelles HARD** pour les livraisons URGENTES
- **Compatibilité chaîne du froid** (un véhicule sans compartiment congelé ne peut PAS livrer du plasma)
- **Certifications chauffeur** (ADR, Permis C, Cold Chain)
- **Temps de conduite max** (9h/jour, directive européenne)
- **Élimination des sous-tours** (formulation MTZ)

### 4.5 Contraintes souples (7)

Violables mais pénalisées :
- Retard pour livraisons MEDIUM/LOW (pénalité financière proportionnelle)
- Préférence de zone pour les chauffeurs
- Équilibrage des routes entre chauffeurs
- Pause obligatoire après 4h30 de conduite continue
- Autonomie véhicule électrique (marge de sécurité 85%)

### 4.6 Pourquoi c'est dur ?

Pour notre petit instance (10 points, 4 véhicules, 5 chauffeurs), l'espace des solutions fait environ 10^13 configurations possibles. On ne peut pas toutes les essayer. Il faut être malin.

*(La modélisation mathématique complète avec toutes les notations formelles est dans le document 03_mathematical_model.md)*

---


## 5. Solution naïve (baseline) <a name="5-solution-naïve"></a>

### 5.1 Philosophie

Avant de sortir les gros outils, on implémente une solution simple qui fait ce qu'un dispatcher humain ferait intuitivement :
1. **Traiter les urgences d'abord** (priority-first)
2. **Aller au plus proche** (nearest neighbor)

C'est notre **baseline** — le point de référence pour mesurer l'amélioration.

### 5.2 Algorithme en 2 phases

**Phase 1 : Affectation gloutonne par priorité**
- Trier les livraisons : URGENT > MEDIUM > LOW
- Pour chaque livraison, trouver le premier couple (véhicule, chauffeur) compatible qui a encore de la capacité

**Phase 2 : Construction de route par plus proche voisin**
- Pour chaque groupe assigné : partir du dépôt, aller au point le plus proche non visité, recommencer jusqu'à tout livrer, revenir au dépôt
- Bonus de 30% pour les points urgents (ils "paraissent" plus proches pour être visités en premier)

### 5.3 Résultats

| Métrique | Valeur |
|----------|--------|
| Distance totale | 182.0 km |
| Coût total | 42.45 € |
| CO₂ | 42.5 kg |
| Taux de ponctualité | **50%** (5/10 à l'heure) |
| Livraisons en retard | 5 |
| Temps de résolution | < 1 ms |

### 5.4 Pourquoi c'est nul (mais c'est normal)

Le taux de ponctualité de 50% est catastrophique. Pourquoi ? Parce que l'algorithme glouton assigne presque tout au même véhicule/chauffeur (le premier compatible), puis le plus proche voisin n'arrive pas à respecter les fenêtres temporelles serrées (07:00–09:00) quand il y a 9 livraisons sur une seule route.

**Problèmes identifiés :**
- Tout regroupé sur 2 routes (au lieu de 3-4)
- Les urgences arrivent en retard car la route est trop longue
- Pas de répartition intelligente entre véhicules
- Aucune considération des fenêtres dans l'ordonnancement

C'est exactement ce qui se passe quand Stéphane est malade et que c'est un intérimaire qui fait les tournées. D'où le besoin d'optimisation.

---


## 6. Solution avancée (optimisation) <a name="6-solution-avancée"></a>

### 6.1 Architecture en couches

On a construit une architecture d'optimisation en 4 niveaux :

```
Couche 0 : Solution naïve (seed)
    ↓
Couche 1 : Recherche locale (2-opt intra-route)
    ↓
Couche 2 : Algorithme Génétique (exploration globale)
    ↓
Couche 3 : Optimisation multi-objectif (Pareto + TOPSIS)
    ↓
Couche 4 : Extensions domaine (fatigue, éco, trafic)
```

### 6.2 Algorithme Génétique — le cœur du système

**Pourquoi un AG ?** On a comparé : Simulated Annealing (trop lent pour converger), Tabu Search (trop de paramètres à tuner), Ant Colony (bon pour TSP pur, moins pour VRP multi-contraint). L'AG est le meilleur compromis : population-based (diversité), parallélisable, et facile à hybrider avec de la recherche locale.

**Encodage :** Chaque individu = permutation des livraisons + points de coupure (délimiteurs de routes). Exemple : `[DP03, DP08, DP01 | DP06, DP02, DP09 | DP04, DP07, DP10]` = 3 routes.

**Opérateurs :**
- Sélection par tournoi (k=3)
- Croisement OX (Order Crossover) adapté aux permutations
- Mutation multi-type : swap, inversion, shift de coupure, insertion
- Élitisme 5% (les meilleurs survivent sans modification)

**Paramètres :** Population 80, 300 générations max, crossover 85%, mutation 20%, arrêt si stagnation > 40 générations.

### 6.3 Recherche locale 2-opt

Tous les 10 générations, on applique une amélioration locale sur les 10% meilleurs individus : pour chaque route, on essaie de renverser tous les sous-segments possibles et on garde l'amélioration. C'est le fameux "2-opt" qui élimine les croisements de route.

### 6.4 Résultats

| Métrique | Naïve | Avancée | Amélioration |
|----------|-------|---------|-------------|
| Distance totale | 182.0 km | 155.5 km | **-14.6%** |
| Coût total | 42.45 € | 36.58 € | **-13.8%** |
| CO₂ émis | 42.5 kg | 33.8 kg | **-20.5%** |
| Ponctualité | 50% | **100%** | **+50 points** |
| Retards | 5 | **0** | **Éliminés** |
| Véhicules utilisés | 2 | 3 | +1 (meilleure répartition) |
| Temps de résolution | <1 ms | 1.7 s | Acceptable |

### 6.5 Analyse du résultat

L'AG a trouvé une solution utilisant 3 véhicules au lieu de 2 : c'est *contre-intuitif* (plus de véhicules = plus de coûts fixes, non ?). Mais en fait non — en répartissant mieux, chaque route est plus courte, respecte les fenêtres temporelles, et utilise le bon véhicule :

- **Route 1 (Boxer + Lionel)** : CH Meaux + CH Coulommiers → le Boxer a le compartiment congelé pour le plasma, et Lionel connaît le nord/est du département. Route longue (100 km) mais dans les temps.
- **Route 2 (Électrique + Karim)** : 6 livraisons locales → zéro CO₂, coût minimal (3€ !), dans la zone de 30 km autour du dépôt.
- **Route 3 (Kangoo + Marie-Claire)** : 2 urgences proches (Synlab + Clinique du Bois) → petit véhicule agile, livrées avant 8h.

C'est un bel exemple de trade-off : **on utilise plus de véhicules mais on économise sur le total** (moins de km + véhicule électrique + pas de pénalités de retard).

---


## 7. Fonctionnalités innovantes <a name="7-innovations"></a>

Au-delà de l'optimisation pure, on a conçu 8 fonctionnalités qui feraient de MediRoute77 une plateforme de niveau industriel. On ne les a pas toutes implémentées (ce serait un projet à 200K€), mais on les a spécifiées en détail.

### 7.1 Dashboard temps réel

Un tableau de bord web (React + Leaflet.js) montrant en direct :
- Position de tous les véhicules sur une carte
- Timeline de chaque route (passé/en cours/futur)
- KPIs du jour (ponctualité, CO₂, coût)
- Alertes en temps réel

### 7.2 Système de rerouting d'urgence

Quand une urgence arrive en cours de journée, le système calcule automatiquement le meilleur véhicule pour l'insérer dans sa tournée (heuristique d'insertion avec vérification de faisabilité). Si aucune insertion n'est possible, il déclenche un véhicule depuis le dépôt.

Protocole en cascade : insertion auto → ré-optimisation cluster → alerte dispatcher → dispatch d'urgence.

### 7.3 Monitoring IoT de température

Architecture capteur BLE → hub véhicule (Raspberry Pi) → cloud (InfluxDB) → alertes. Chaque colis réfrigéré est équipé d'un capteur qui envoie une mesure toutes les 30 secondes. Si la température sort de la plage, le chauffeur reçoit une alerte sonore et le dispatcher est notifié.

Pourquoi c'est critique : la conformité GDP (Bonnes Pratiques de Distribution) l'exige. MediRoute77 a eu un point de non-conformité il y a 2 mois pour exactement ce problème.

### 7.4 Scoring de risque prédictif

Avant le départ, chaque livraison reçoit un score de risque [0–100] basé sur : proximité du deadline, longueur de la route, météo, historique de retards sur ce trajet. Si le score dépasse 75, le dispatcher est alerté et peut ajuster.

### 7.5 Autres innovations

- **AI Dispatch Assistant** : chatbot qui propose des options quand une situation complexe se présente
- **Routing weather-aware** : ajustement des vitesses selon la météo (Météo-France API)
- **Optimisation multi-objectif avec sliders** : le dispatcher peut ajuster les priorités (coût vs vitesse vs écologie) et voir le résultat en temps réel
- **Modèle de fatigue conducteur** : F(t) exponentiel qui déclenche des pauses obligatoires

---


## 8. Prototype & Résultats <a name="8-prototype"></a>

### 8.1 Implémentation

Notre prototype est écrit en **Python pur** (aucune dépendance externe). Il comprend :

| Fichier | Lignes | Rôle |
|---------|--------|------|
| `src/models.py` | 120 | Structures de données (Location, DeliveryPoint, Vehicle, Route...) |
| `src/instance.py` | 150 | Construction de l'instance (10 points, 4 véhicules, 5 chauffeurs) |
| `src/naive_solver.py` | 200 | Solveur naïf (greedy + nearest neighbor) |
| `src/advanced_solver.py` | 320 | Solveur avancé (GA + 2-opt) |
| `src/main.py` | 100 | Script principal + comparaison |
| `data/dataset.py` | 280 | Dataset complet avec métadonnées |

**Total : ~1170 lignes de code** (bien commenté, structuré, prêt à être étendu).

### 8.2 Comment l'exécuter

```bash
cd mediroute_rla
python -m src.main
```

Sortie : résolution naïve + résolution avancée + tableau comparatif automatique.

### 8.3 Résultats numériques

```
╔══════════════════════════════════════════════════════════════╗
║                COMPARAISON DES SOLUTIONS                     ║
╠══════════════════════════════════════════════════════════════╣
║  Métrique              │  Naïve    │  Avancée  │  Gain      ║
║  ─────────────────────────────────────────────────────────  ║
║  Distance totale (km)  │  182.0    │  155.5    │  -14.6%   ║
║  Coût total (€)        │  42.45    │  36.58    │  -13.8%   ║
║  CO₂ émis (kg)         │  42.5     │  33.8     │  -20.5%   ║
║  Ponctualité           │  50%      │  100%     │  +50 pts  ║
║  Temps de calcul       │  <1 ms    │  1.7 s    │  —        ║
╚══════════════════════════════════════════════════════════════╝
```

### 8.4 Interprétation

- **14.6% de réduction de distance** : cohérent avec la littérature (NN est typiquement 20-30% au-dessus de l'optimal ; on récupère une partie de ce gap)
- **100% de ponctualité** : possible sur 10 points ; sur 50 points en conditions réelles, on viserait 96-98%
- **20.5% de CO₂ en moins** : grâce à l'utilisation du véhicule électrique pour les tournées courtes (0 g CO₂/km tailpipe)
- **Temps de calcul 1.7s** : largement acceptable pour une planification matinale (objectif client : <20 minutes)

### 8.5 Trade-offs observés

| Choix | Avantage | Inconvénient |
|-------|----------|-------------|
| 3 véhicules au lieu de 2 | Meilleure ponctualité, moins de km | Coût fixe véhicule supplémentaire |
| Véhicule électrique pour local | 0 CO₂, coût/km le plus bas | Limité à 30 km de rayon |
| GA vs exact (MILP) | Rapide, scalable, bon résultat | Pas garanti optimal |
| Multi-objectif vs mono-objectif | Solution plus équilibrée | Difficile à expliquer au client |

---


## 9. Analyse critique <a name="9-analyse"></a>

### 9.1 Ce qui marche bien

✅ Le modèle mathématique est complet et rigoureux (14 contraintes dures, 7 souples)  
✅ L'AG converge bien et trouve des solutions très supérieures au naïf  
✅ Le prototype fonctionne sans dépendance externe (facile à tester)  
✅ Les résultats sont cohérents avec la littérature VRP  
✅ Les fonctionnalités innovantes sont réalistes et bien spécifiées  

### 9.2 Limitations honnêtes

**Ce qu'on a simplifié (et on l'assume) :**

1. **Distances approximatives** : On utilise Haversine × 1.35 au lieu d'un vrai réseau routier. Ça introduit ±10-15% d'erreur. En production, on utiliserait OSRM ou Google Maps Distance Matrix.

2. **Pas de trafic dynamique** : Nos vitesses sont des moyennes. En vrai, à 8h du matin sur l'A4, c'est 35% plus lent. On l'a théorisé (Section 5.5.3) mais pas implémenté dans le prototype.

3. **10 points seulement** : En réalité MediRoute77 fait 35-50 livraisons/jour. Notre instance est un sous-ensemble. Le GA scale bien jusqu'à 50 points, au-delà il faudrait des techniques de décomposition.

4. **Pas de dynamique** : On résout le problème une fois le matin. Les urgences arrivent pendant la journée et on n'a pas de module de re-planification en temps réel (même si on l'a spécifié conceptuellement).

5. **Fitness function avec poids arbitraires** : Les λ (0.35, 0.25, 0.15, 0.20, 0.05) sont choisis par jugement d'expert. Idéalement, on les calibrerait par régression sur les préférences du dispatcher.

### 9.3 Ce qu'on ferait différemment avec plus de temps

- Intégrer **OR-Tools** (Google) pour avoir une solution exacte de référence (lower bound)
- Ajouter la **recherche locale inter-route** (cross-exchange, relocate) — notre 2-opt ne fait qu'intra-route
- Créer une **API FastAPI** pour exposer l'optimiseur comme un service web
- Brancher **OSRM** localement pour avoir de vraies distances routières
- Faire du **profiling** : mesurer où le GA passe son temps, optimiser les hotspots

### 9.4 Validité scientifique

Notre approche s'appuie sur des fondements solides :
- Le VRP avec fenêtres temporelles est un problème bien étudié (Solomon, 1987 ; Taillard, 1999)
- Les algorithmes génétiques pour le VRP sont validés (Prins, 2004 ; Vidal et al., 2012)
- Le 2-opt est un opérateur standard depuis Lin & Kernighan (1973)
- L'approche multi-objectif pondérée est classique en aide à la décision multicritère

On n'invente pas la roue — on l'applique intelligemment à un contexte métier réel avec des contraintes spécifiques (chaîne du froid, certifications, urgences).

---


## 10. Conclusion <a name="10-conclusion"></a>

### Ce qu'on a accompli

En 6 semaines (100 heures d'effort d'équipe), on a :

1. **Compris un vrai problème métier** — en conduisant un entretien structuré et en analysant le marché
2. **Formalisé mathématiquement** — en modélisant les 14 contraintes dures, les 7 contraintes souples, et les 5 objectifs
3. **Implémenté deux solutions** — une baseline naïve et un optimiseur avancé (GA + 2-opt)
4. **Démontré des résultats concrets** — 14.6% de réduction de distance, 100% de ponctualité, 20.5% de CO₂ en moins
5. **Proposé une vision innovante** — 8 fonctionnalités qui transformeraient MediRoute77 en plateforme de nouvelle génération

### Le message clé

L'optimisation combinatoire n'est pas qu'un exercice théorique. Appliquée à un problème réel comme la livraison médicale, elle **sauve du temps, de l'argent, du CO₂, et potentiellement des vies**. La différence entre une planification manuelle et une planification optimisée, c'est un hôpital qui reçoit ses médicaments à l'heure vs un bloc opératoire qui attend.

### Perspectives

Si ce projet devait devenir un vrai produit :
1. **Court terme (1-3 mois)** : intégration OSRM, API REST, dashboard basique
2. **Moyen terme (3-6 mois)** : IoT température, app mobile chauffeur, ML prédictif
3. **Long terme (6-18 mois)** : IA dispatch, intégration ERP hôpitaux (HL7 FHIR), expansion géographique

Le ROI estimé pour MediRoute77 : **~35K€/an** d'économies directes (carburant + pénalités évitées) + la sécurisation du contrat CH Meaux (180K€/an). Pour un investissement de 50K€, c'est un payback de 18 mois.

### Mot de la fin

Ce projet nous a appris que la vraie difficulté en optimisation, ce n'est pas l'algorithme — c'est de **comprendre les contraintes du terrain**. Un AG parfait qui ignore la chaîne du froid, c'est inutile. L'ingénierie, c'est trouver le bon compromis entre la théorie et la réalité. On espère y être arrivés.

---


## 11. Annexes <a name="11-annexes"></a>

### Annexe A : Structure du projet

```
mediroute_rla/
├── RAPPORT_FINAL.md          ← Ce document
├── data/
│   └── dataset.py            ← Dataset complet avec accesseurs
├── docs/
│   ├── 01_company_context.md
│   ├── 02_dataset.md
│   ├── 03_mathematical_model.md
│   ├── 04_naive_solution.md
│   ├── 05_advanced_optimization.md
│   ├── 06_innovative_features.md
│   ├── 07_limitations.md
│   ├── 08_improvements.md
│   ├── 09_project_management.md
│   └── 10_client_interview.md
├── src/
│   ├── __init__.py
│   ├── models.py             ← Structures de données
│   ├── instance.py           ← Construction de l'instance
│   ├── naive_solver.py       ← Solveur naïf
│   ├── advanced_solver.py    ← Solveur GA + 2-opt
│   └── main.py               ← Point d'entrée + comparaison
└── reports/                   ← (réservé pour exports PDF)
```

### Annexe B : Exécution du prototype

```bash
# Prérequis : Python 3.10+
# Aucune dépendance externe requise !

# Exécuter la démonstration complète :
cd mediroute_rla
python -m src.main

# Exécuter uniquement le dataset (vérification) :
python data/dataset.py
```

### Annexe C : Gestion de projet

| Membre | Rôle | Heures | Contribution principale |
|--------|------|--------|------------------------|
| Alice Martin | OR Lead | 36h | Modèle mathématique, design GA, rapport |
| Benoît Nakamura | Dev Lead | 30h | Prototype Python, code, tests |
| Clara Dubois | Data/UX | 34h | Entretien client, dataset, innovations |

### Annexe D : Références bibliographiques

1. Solomon, M. M. (1987). "Algorithms for the VRP with Time Windows." *Operations Research*, 35(2).
2. Prins, C. (2004). "A simple and effective evolutionary algorithm for the VRP." *Computers & OR*, 31(12).
3. Vidal, T. et al. (2012). "A hybrid genetic algorithm for multi-depot and periodic VRP." *Operations Research*, 60(3).
4. Taillard, E. (1999). "A heuristic column generation method for the heterogeneous fleet VRP." *RAIRO - OR*, 33(1).
5. Lin, S. & Kernighan, B. W. (1973). "An effective heuristic algorithm for the TSP." *Operations Research*, 21(2).
6. EU Directive 2013/C 343/01 — Guidelines on Good Distribution Practice for medicinal products.
7. Règlement EC 561/2006 — Temps de conduite et de repos dans le transport routier.

### Annexe E : Documents détaillés

Tous les documents détaillés (modèle mathématique complet, pseudocode, spécifications techniques des innovations) sont dans le dossier `docs/`. Ils représentent environ 60 pages de contenu technique qui complètent ce rapport de synthèse.

---

*Fin du rapport — MediRoute77 RLA Project — Mars 2025*
