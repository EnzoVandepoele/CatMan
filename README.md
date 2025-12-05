## Mise en route

Pour le front :
- Se rendre dans 'fairy-frontend'
- Installer les dépendances ```npm install```
- Lancer le front : ```npm run dev```

Pour l'API IA :
- Exécuter script : bash setup.sh
----OU----
- Création environnement virtuel : ```python -m venv venv```
- Activation environnement virtuel : ```venv\Scripts\activate```
- Installer les dépendances de requirements.txt : ```pip install -r requirements.txt```
- Lancer l'API : ```uvicorn api:app --reload```

## Infos divers

L'IA fonctionne en Python avec les librairies principales : FastAPI & Transformers.  
On utilise en fait ici un modèle IA open source disponible sur Hugging Face que l'on fait tourner en local !  
Les paramètres du modèle ont été adaptés pour obtenir un temps de réponse inférieur à 2 min environ, mais cela peut varier en fonction de la puissance de votre machine.

Le front lui utilise React/Vite avec des librairies de styles comme TailwindCSS et Shadcn UI.  
Le but n'était pas de reprendre quelque chose de déjà fait comme OpenWebUI, mais de vraiment recréer une interface sobre, minimaliste, mais diablement efficace.