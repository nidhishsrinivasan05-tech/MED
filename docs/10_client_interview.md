# Section 10 — Client Interview (Simulated)

---

## 10.1 Interview Context

| Field | Detail |
|-------|--------|
| **Date** | January 15, 2025 |
| **Location** | MediRoute77 offices, ZA Les Bordes, Brou-sur-Chantereine |
| **Duration** | 1h 45 min |
| **Client representative** | M. Philippe Garnier, Directeur des Opérations |
| **Interviewers** | Alice Martin (OR Lead), Clara Dubois (Data Analyst) |
| **Format** | Semi-structured interview (prepared questions + open discussion) |

---

## 10.2 Full Interview Transcript

---

### [00:00 – 05:00] Opening & Company Overview

**Alice:** Bonjour M. Garnier, merci de nous recevoir. Pourriez-vous nous présenter MediRoute77 en quelques mots ?

**Philippe Garnier:** Bonjour à vous deux. Alors, MediRoute77 c'est une boîte que j'ai cofondée en 2016 avec un associé pharmacien. On fait de la logistique médicale de dernier kilomètre sur tout le département 77, principalement l'est de l'Île-de-France. Concrètement, on livre des médicaments, des dispositifs médicaux, du matériel chirurgical, des vaccins, des produits sanguins — tout ce dont les hôpitaux, cliniques, pharmacies et EHPAD ont besoin au quotidien.

**Alice:** Combien de livraisons effectuez-vous par jour en moyenne ?

**Philippe:** En ce moment, on tourne autour de 35 à 50 livraisons par jour. En période haute — genre campagne de vaccination, ou quand il y a des ruptures de stock chez les grossistes — ça peut monter à 60-65. L'été c'est plus calme, plutôt 25-30.

**Clara:** Et votre équipe, elle est composée de combien de personnes ?

**Philippe:** On est 34 en tout. 8 chauffeurs-livreurs, 4 dispatchers qui font la planification des tournées, 3 personnes à l'entrepôt pour la préparation des commandes, le reste c'est administratif, commercial, et la direction. Les chauffeurs travaillent en 2 shifts : équipe matin (6h-14h30) et équipe après-midi (12h-20h). Mais on a souvent besoin de flexibilité.

---

### [05:00 – 15:00] Current Operations & Pain Points

**Alice:** Comment se passe la planification des tournées aujourd'hui ?

**Philippe:** (soupir) C'est là que ça fait mal. Honnêtement, c'est très artisanal. Le matin, Stéphane — notre dispatcher principal — arrive à 5h30. Il imprime toutes les commandes reçues la veille, il regarde la carte, et il construit les tournées à la main. Il connaît bien le terrain, ça fait 7 ans qu'il est là, donc il a une bonne intuition. Mais voilà, ça repose sur une seule personne, et quand Stéphane est en vacances ou malade... c'est la panique.

**Clara:** Il utilise quels outils pour ça ?

**Philippe:** Un tableur Excel pour les commandes, Google Maps pour vérifier les distances, et beaucoup de post-its. (rire) Non mais sérieusement, le système c'est : Excel + téléphone + expérience. Pas de logiciel de routing, pas d'optimisation. On a regardé des solutions comme Mapotempo ou OptimoRoute il y a 2 ans, mais c'était trop cher pour ce qu'on en aurait fait à l'époque, et surtout ça ne prenait pas en compte nos contraintes spécifiques.

**Alice:** Quelles contraintes spécifiques ?

**Philippe:** La principale, c'est la **chaîne du froid**. On transporte des vaccins, des insulines, des produits biologiques qui doivent rester entre 2 et 8 degrés. Certains plasmas congelés à -20°C. Si on mélange un trajet réfrigéré avec un trajet ambiant, il faut que le véhicule ait le bon compartiment. Ensuite, il y a les **urgences** : quand un bloc opératoire appelle parce qu'il manque un dispositif pour une intervention dans 2 heures, il faut lâcher tout et y aller. Ça désorganise complètement la tournée en cours.

**Alice:** Ça arrive souvent, ces urgences ?

**Philippe:** 2 à 4 fois par jour en moyenne. Parfois 6-7 les mauvais jours. Et à chaque fois, Stéphane doit appeler le chauffeur, modifier sa route, parfois en envoyer un autre... C'est du bricolage en temps réel.

---

### [15:00 – 30:00] Fleet & Vehicles

**Clara:** Parlons de votre flotte. Combien de véhicules et quels types ?

**Philippe:** On a 12 véhicules en tout, mais au quotidien on en utilise 8 à 10 selon la charge. En gros :
- 4 Kangoo pour les petites livraisons urgentes en zone urbaine
- 4 Boxer pour les tournées classiques (volume moyen)
- 2 Sprinter 3.5 tonnes pour les grosses livraisons (réapprovisionnement d'hôpitaux le lundi)
- 2 Citroën ë-Berlingo électriques qu'on a pris en leasing l'an dernier

Les Kangoo et les Boxer ont un petit compartiment réfrigéré (groupe froid Carrier). Les Sprinter ont un compartiment bi-température : on peut faire ambiant + réfrigéré ou ambiant + congelé. Les électriques n'ont que du réfrigéré simple.

**Alice:** Les électriques, vous en êtes satisfaits ?

**Philippe:** Pour les tournées courtes oui, c'est top. Silence, pas de restriction ZFE si on va vers Paris, coût de fonctionnement divisé par 3. Mais l'autonomie... 275 km annoncés, en vrai on fait 200-220 km avec le froid qui tourne. Donc c'est réservé aux tournées locales, max 30-40 km dans la journée aller-retour.

**Clara:** Et les chauffeurs ont des certifications particulières ?

**Philippe:** Oui, c'est un sujet. Pour le transport de produits pharmaceutiques on doit respecter les Bonnes Pratiques de Distribution (GDP). Tous nos chauffeurs ont la formation GDP. Après, pour les matières dangereuses (certains cytotoxiques, des produits radioactifs pour les services de médecine nucléaire), il faut l'ADR classe 6.2. On a 4 chauffeurs formés ADR sur 8. Et pour les gros Sprinter il faut le permis C — seuls 3 chauffeurs l'ont.

---

### [30:00 – 45:00] Delivery Priorities & Time Windows

**Alice:** Comment gérez-vous les priorités de livraison ?

**Philippe:** On a 3 niveaux :
1. **Stat / Urgent** : livraison dans les 2 heures. C'est pour les blocs opératoires, les urgences, les réanimations. Si on rate ça, c'est potentiellement un patient en danger. On ne plaisante pas avec ça.
2. **Important** : livraison dans la demi-journée. Avant 12h si commandé le matin, avant 18h si commandé l'après-midi. C'est pour les commandes des pharmacies hospitalières, les réapprovisionnements programmés mais sensibles.
3. **Routine** : livraison dans la journée, sans créneau strict. EHPAD, stocks de confort, matériel non urgent.

**Clara:** Les clients ont des créneaux de réception ?

**Philippe:** Oui, quasiment tous. Les hôpitaux reçoivent entre 7h et 9h le matin en priorité — c'est le moment où la pharmacie centrale est ouverte avec du personnel pour réceptionner. Certaines pharmacies ne veulent pas de livraison avant 9h30 (elles servent des patients). Les EHPAD sont plus flexibles, entre 10h et 16h globalement. Et les labos d'analyse, eux c'est très tôt le matin — 7h-8h30 maximum, parce qu'ils ont besoin des réactifs pour les analyses du jour.

**Alice:** Que se passe-t-il quand vous arrivez en retard ?

**Philippe:** Ça dépend. Pour un EHPAD, ils comprennent, pas de pénalité directe. Pour un hôpital, s'il y a un contrat, il y a des pénalités financières — 50€ par tranche de 30 minutes de retard au-delà du créneau. Et pour les urgences Stat... si on est en retard et que ça impacte un patient, c'est notre responsabilité. On n'a jamais eu de cas grave, mais ça pourrait nous coûter le contrat. Ça représente 38% de notre chiffre d'affaires, les hôpitaux publics.

---

### [45:00 – 60:00] Costs & Objectives

**Alice:** Quels sont vos principaux postes de coût ?

**Philippe:** Par ordre :
1. **Personnel** : 52% (salaires chauffeurs + dispatchers)
2. **Carburant** : 18% — et ça monte. Le gasoil était à 1.45€/L en 2022, maintenant on est à 1.72€/L.
3. **Maintenance véhicules** : 12%
4. **Assurances** : 8%
5. **Leasing véhicules** : 7%
6. **Divers** : 3%

**Clara:** Si on pouvait optimiser, quels seraient vos objectifs prioritaires ?

**Philippe:** (réfléchit) Dans l'ordre :
1. **Ne jamais rater une urgence Stat.** C'est non négociable. Objectif : 99% de respect des délais sur les urgences.
2. **Réduire le kilométrage quotidien.** On fait en moyenne 187 km par chauffeur par jour. Si on pouvait descendre à 150 km, on économiserait... (calcul mental) environ 10 000 km par mois, soit 800-900€ de carburant économisé, plus l'usure. Et les chauffeurs seraient moins fatigués.
3. **Automatiser la planification.** Si Stéphane pouvait préparer les tournées en 20 minutes au lieu de 1h30, il pourrait gérer les urgences en temps réel au lieu de courir partout.
4. **Réduire notre empreinte carbone.** On est engagés dans une démarche RSE, notre client CH de Meaux nous a explicitement demandé un bilan carbone par livraison dans leur prochain appel d'offres.

---

### [60:00 – 80:00] Technology & Constraints

**Alice:** Est-ce que vos véhicules sont équipés de GPS ?

**Philippe:** Oui, tous. On a des boîtiers Geotab installés sur tous les véhicules. On peut voir leur position en temps réel sur une interface web. Mais c'est tout — on ne fait rien de plus avec. Pas d'exploitation des données historiques, pas de lien avec la planification.

**Clara:** Et pour la température ?

**Philippe:** On a des enregistreurs de température Testo dans les compartiments froids. Ils enregistrent toutes les 5 minutes. Mais c'est passif — on ne voit les données qu'en fin de journée quand on décharge le logger. Si la chaîne du froid est cassée pendant le transport, on ne le sait qu'après. On a eu 2 incidents le mois dernier — des vaccins exposés à 12°C pendant 25 minutes parce que la porte est restée ouverte. Heureusement les produits étaient encore valides (marge de tolérance), mais ça aurait pu mal tourner. Les auditeurs GDP nous ont mis un point de non-conformité mineur là-dessus.

**Alice:** Si on vous proposait un système d'alerte en temps réel sur la température, ça vous intéresserait ?

**Philippe:** Absolument. Même mieux : si le chauffeur reçoit une alerte sonore quand la porte reste ouverte plus de 2 minutes, ou quand la température dépasse le seuil, on élimine le risque à la source. C'est exactement ce que les auditeurs nous demandent pour la prochaine certification.

---

### [80:00 – 95:00] Weather, Constraints & Edge Cases

**Clara:** La météo impacte-t-elle vos opérations ?

**Philippe:** Oui, surtout l'hiver. La Seine-et-Marne c'est plat mais les petites routes rurales verglas facilement. On a eu un accident en janvier 2023 — un Kangoo dans le fossé sur la D401 vers Coulommiers, route verglacée. Pas de blessé heureusement, mais livraisons annulées et véhicule HS pendant 3 semaines. Quand il y a alerte verglas, on devrait pouvoir adapter : routes principales uniquement, réduire la vitesse dans les plannings, voire reporter les livraisons non-urgentes.

**Alice:** D'autres situations exceptionnelles ?

**Philippe:** Les grèves de transport ! Quand il y a grève SNCF/RATP, ça n'impacte pas directement nos livraisons mais le trafic routier explose sur l'A4 et la Francilienne. Les temps de trajet doublent. Et aussi les jours de marché — à Meaux le samedi matin, à Lagny le mercredi, le centre-ville est impraticable. On devrait en tenir compte dans la planification.

---

### [95:00 – 105:00] Closing & Wishes

**Alice:** Si vous aviez une baguette magique, quel serait le système idéal ?

**Philippe:** (sourire) Le rêve ? Un système où je vois en temps réel tous mes véhicules sur une carte, avec la température de chaque colis. Quand une urgence arrive, le système me propose automatiquement : "Envoie tel véhicule, il est à 12 minutes du client, il a de la place et le bon compartiment." Je valide en un clic, le chauffeur reçoit le nouvel itinéraire sur son téléphone. Le matin, les tournées sont optimisées en 5 minutes, pas en 1h30. Et à la fin du mois, j'ai un tableau de bord avec mes KPI : coût par livraison, CO₂, taux de retard, performances par chauffeur... Aujourd'hui je n'ai aucune de ces données.

**Clara:** Budget pour un tel projet ?

**Philippe:** On pourrait investir entre 40 000 et 60 000€ sur la première année, plus un abonnement mensuel raisonnable pour la maintenance. Pas plus — on est une PME, on n'a pas les moyens de Chronopost. Mais si ça nous fait économiser 20% de carburant et qu'on gagne le prochain appel d'offres du CH de Meaux (qui vaut 180 000€/an), le ROI est immédiat.

**Alice:** Merci beaucoup M. Garnier, cet entretien était très riche. On vous recontacte dans 2 semaines avec une proposition de solution.

**Philippe:** Avec plaisir. J'ai hâte de voir ce que vous pouvez faire avec vos algorithmes ! (rire)

---

## 10.3 Summary of Key Findings

### Business Requirements (extracted)

| # | Requirement | Priority | Category |
|---|-------------|----------|----------|
| R1 | 99% on-time rate for urgent (Stat) deliveries | Critical | Performance |
| R2 | Reduce average daily mileage from 187 to ≤150 km/driver | High | Cost |
| R3 | Automate route planning (from 90 min to <20 min) | High | Efficiency |
| R4 | Real-time vehicle tracking with route visibility | High | Visibility |
| R5 | Real-time cold chain temperature monitoring | High | Compliance (GDP) |
| R6 | Automatic emergency insertion with driver notification | High | Responsiveness |
| R7 | CO₂ reporting per delivery (for hospital tenders) | Medium | Sustainability |
| R8 | Driver fatigue management (reduce overtime) | Medium | HR / Safety |
| R9 | Weather-aware routing adjustments | Medium | Resilience |
| R10 | Monthly KPI dashboard | Medium | Management |
| R11 | Budget constraint: €40K–60K year 1 | Constraint | Financial |

### Operational Data (extracted)

| Parameter | Value | Source |
|-----------|-------|--------|
| Daily deliveries | 35–50 (up to 65 peak) | Interview |
| Daily urgencies | 2–4 (up to 7) | Interview |
| Fleet size | 12 vehicles (8–10 daily) | Interview |
| Driver count | 8 (2 shifts) | Interview |
| Average km/driver/day | 187 km | Interview |
| Diesel cost | €1.72/L (2025) | Interview |
| Hospital penalty | €50 per 30-min delay | Interview |
| CH Meaux contract value | €180K/year (38% revenue) | Interview |
| Dispatcher prep time | 90 minutes/morning | Interview |
| Cold chain incidents/month | 2 | Interview |
| Temperature logging | Every 5 min (passive, Testo) | Interview |
| GPS tracking | Geotab (all vehicles) | Interview |

### Pain Points (prioritized)

```
CRITICAL:
    ├── Manual dispatch (single point of failure: Stéphane)
    ├── No real-time temperature alerts (GDP compliance risk)
    └── Emergency handling is ad-hoc (phone + improvisation)

HIGH:
    ├── Suboptimal routes (187 km/day vs potential 150 km)
    ├── No data exploitation (GPS data unused)
    ├── High fuel costs (€1.72/L, +22% in 2 years)
    └── Cannot prove CO₂ per delivery (losing tenders)

MEDIUM:
    ├── Weather events not anticipated
    ├── Driver overtime issues (8 incidents/month)
    ├── No KPI visibility for management
    └── Competitor pressure from national carriers
```

### Extracted Constraints (for model)

| Constraint Type | Detail | Hard/Soft |
|----------------|--------|-----------|
| Urgent time window | 2 hours from dispatch | HARD |
| Hospital reception | 07:00–09:00 (most) | HARD |
| Cold chain range | +2°C to +8°C (vaccines, biologics) | HARD |
| Frozen range | -18°C to -25°C (plasma) | HARD |
| ADR certification | Required for hazmat deliveries | HARD |
| Permis C | Required for 3.5T+ vehicles | HARD |
| EV range | 200–220 km real-world | HARD |
| ZFE Paris | Diesel Euro 5 banned | HARD |
| GDP documentation | Temperature log every delivery | HARD |
| Working time (EU) | Max 9h driving, 4.5h continuous | HARD |
| Hospital penalty | €50/30 min late | SOFT (financial) |
| EHPAD flexibility | 10:00–16:00 (flexible) | SOFT |
| Market day avoidance | Meaux Saturday, Lagny Wednesday | SOFT |
| Driver zone preference | Familiarity with area | SOFT |
| Route balance | Equalize workload across drivers | SOFT |

---

## 10.4 Requirements Traceability

Mapping between client requirements and our solution components:

| Requirement | Solution Component | Section |
|-------------|-------------------|---------|
| R1 (urgent on-time) | Priority-weighted fitness + hard constraint HC6 | §3, §5 |
| R2 (reduce mileage) | GA optimizer + 2-opt local search | §5 |
| R3 (automate planning) | Full optimization pipeline (<2s solve time) | §5, §7 |
| R4 (real-time tracking) | Dashboard concept + GPS integration | §6.2 |
| R5 (temperature monitoring) | IoT architecture + alert engine | §6.4 |
| R6 (emergency insertion) | Emergency rerouting system | §6.3 |
| R7 (CO₂ reporting) | Eco-routing module + per-delivery CO₂ calc | §5.5.2 |
| R8 (fatigue management) | Fatigue-aware routing + balance objective | §5.5.1 |
| R9 (weather routing) | Weather-aware speed adjustment | §6.7 |
| R10 (KPI dashboard) | Dashboard KPI panel | §6.2 |
| R11 (budget) | Phased implementation roadmap | §8 |
