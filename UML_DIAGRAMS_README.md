# 📊 Diagrammes UML - Atlass-Jobs

Ce fichier contient tous les diagrammes UML du projet Atlass-Jobs au format PlantUML.

## 📁 Contenu du fichier `uml_diagrams.puml`

### 1. **Diagramme de Cas d'Utilisation** (`use_case_diagram`)
Représente les interactions entre les acteurs et le système :
- **Acteurs** : Candidat, Entreprise, Staff, Admin
- **Cas d'utilisation** organisés par package :
  - Gestion des Candidats
  - Gestion des Entreprises
  - Modération (Staff)
  - Administration

### 2. **Diagramme de Classes** (`class_diagram`)
Modélise la structure des données du système avec 14 classes principales :
- `User` - Utilisateurs du système
- `Profile` - Profils candidats
- `Company` - Profils entreprises
- `Category` - Catégories d'emploi
- `JobOffer` - Offres d'emploi
- `Application` - Candidatures
- `CvFile` - CVs PDF
- `VideoCv` - CVs vidéo
- `Interview` - Entretiens
- `Notification` - Notifications
- `Message` - Messages
- `ActivityLog` - Journal d'activités
- `Flag` - Signalements
- `PersonalAccessToken` - Tokens d'authentification

Inclut toutes les relations, attributs et méthodes principales.

### 3. **Diagramme de Séquence - Processus de Candidature** (`sequence_application`)
Flux complet d'une candidature :
1. Soumission par le candidat
2. Modération par le staff
3. Approbation par l'admin
4. Planification d'entretien

### 4. **Diagramme de Séquence - Authentification** (`sequence_authentication`)
Processus d'authentification avec Sanctum :
1. Connexion utilisateur
2. Génération de token
3. Requêtes authentifiées
4. Vérification des rôles
5. Déconnexion

### 5. **Diagramme de Séquence - Modération Staff** (`sequence_moderation`)
Processus de modération du contenu :
1. Consultation file d'attente
2. Consultation CV spécifique
3. Approbation (Cas 1)
4. Rejet avec raison (Cas 2)

## 🛠️ Comment générer les images

### Option 1 : En ligne (Rapide)
1. Visitez [PlantUML Online Editor](http://www.plantuml.com/plantuml/uml/)
2. Copiez le contenu d'un diagramme (entre `@startuml` et `@enduml`)
3. Collez dans l'éditeur
4. Téléchargez l'image (PNG, SVG, PDF)

### Option 2 : Avec PlantUML CLI (Local)

#### Installation
```bash
# Sur Ubuntu/Debian
sudo apt-get install plantuml

# Sur macOS
brew install plantuml

# Ou avec Java
# Télécharger plantuml.jar depuis https://plantuml.com/download
```

#### Génération des images
```bash
# Générer tous les diagrammes en PNG
plantuml uml_diagrams.puml

# Générer en SVG (vectoriel, meilleure qualité)
plantuml -tsvg uml_diagrams.puml

# Générer en PDF
plantuml -tpdf uml_diagrams.puml

# Générer un diagramme spécifique
plantuml uml_diagrams.puml -o output/ -tpng
```

### Option 3 : VS Code Extension
1. Installer l'extension "PlantUML" dans VS Code
2. Ouvrir le fichier `uml_diagrams.puml`
3. Utiliser `Alt+D` pour prévisualiser
4. Clic droit → "Export Current Diagram"

### Option 4 : Docker
```bash
docker run -v $(pwd):/data plantuml/plantuml:latest \
  -tsvg /data/uml_diagrams.puml
```

## 📝 Utilisation dans le rapport LaTeX

### Étape 1 : Générer les images
```bash
# Créer un dossier pour les images
mkdir -p images/diagrams

# Générer tous les diagrammes en PNG
plantuml -o ../images/diagrams uml_diagrams.puml

# Renommer les fichiers pour plus de clarté
cd images/diagrams
mv use_case_diagram.png diagramme_cas_utilisation.png
mv class_diagram.png diagramme_classes.png
mv sequence_application.png diagramme_sequence_candidature.png
mv sequence_authentication.png diagramme_sequence_auth.png
mv sequence_moderation.png diagramme_sequence_moderation.png
```

### Étape 2 : Insérer dans rapport.tex
```latex
% Remplacer les placeholders dans rapport.tex

% Diagramme de cas d'utilisation
\begin{figure}[H]
    \centering
    \includegraphics[width=0.95\textwidth]{images/diagrams/diagramme_cas_utilisation.png}
    \caption{Diagramme de cas d'utilisation global}
    \label{fig:use-case-diagram}
\end{figure}

% Diagramme de classes
\begin{figure}[H]
    \centering
    \includegraphics[width=\textwidth]{images/diagrams/diagramme_classes.png}
    \caption{Diagramme de classes du système}
    \label{fig:class-diagram}
\end{figure}

% Diagramme de séquence - Candidature
\begin{figure}[H]
    \centering
    \includegraphics[width=\textwidth]{images/diagrams/diagramme_sequence_candidature.png}
    \caption{Diagramme de séquence du processus de candidature}
    \label{fig:sequence-application}
\end{figure}

% Diagramme de séquence - Authentification
\begin{figure}[H]
    \centering
    \includegraphics[width=\textwidth]{images/diagrams/diagramme_sequence_auth.png}
    \caption{Diagramme de séquence de l'authentification}
    \label{fig:sequence-auth}
\end{figure}

% Diagramme de séquence - Modération
\begin{figure}[H]
    \centering
    \includegraphics[width=\textwidth]{images/diagrams/diagramme_sequence_moderation.png}
    \caption{Diagramme de séquence de la modération}
    \label{fig:sequence-moderation}
\end{figure}
```

## 🎨 Personnalisation

### Changer le thème
```plantuml
!theme cerulean
# ou
!theme plain
!theme sketchy-outline
```

### Changer les couleurs
```plantuml
skinparam class {
    BackgroundColor PaleGreen
    ArrowColor SeaGreen
    BorderColor SpringGreen
}
```

### Ajuster la taille
```plantuml
scale 1.5
# ou
scale 800 width
scale 600 height
```

## 📚 Ressources

- [Documentation PlantUML](https://plantuml.com/)
- [Guide des diagrammes de classes](https://plantuml.com/class-diagram)
- [Guide des diagrammes de séquence](https://plantuml.com/sequence-diagram)
- [Guide des cas d'utilisation](https://plantuml.com/use-case-diagram)
- [Thèmes disponibles](https://plantuml.com/theme)

## ✅ Checklist d'intégration

- [ ] Installer PlantUML
- [ ] Générer tous les diagrammes
- [ ] Créer le dossier `images/diagrams/`
- [ ] Copier les images générées
- [ ] Remplacer les placeholders dans `rapport.tex`
- [ ] Compiler le rapport LaTeX
- [ ] Vérifier que toutes les images s'affichent correctement

## 💡 Conseils

1. **Format recommandé** : SVG pour la meilleure qualité (vectoriel)
2. **Taille** : Ajuster avec `scale` pour LaTeX
3. **Nomenclature** : Noms de fichiers en français pour cohérence
4. **Version control** : Committez le fichier `.puml`, pas les images générées
5. **Documentation** : Gardez ce README à jour si vous modifiez les diagrammes

---

**Créé pour Atlass-Jobs - Plateforme de Recrutement**
