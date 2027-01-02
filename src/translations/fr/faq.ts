export const faq: Record<string, { question: string; answer: string }> = {
  hardcore: {
    question: 'Est-ce une bonne idée de commencer en mode Hardcore ?',
    answer:
      'Pour débuter, nous vous conseillons le mode normal. Si vous mourez, vous conservez votre inventaire, l’équipement que vous portez et votre or. Le mode Hardcore est accessible dès le départ. Choisissez-le si vous voulez regagner tout cela après chaque défaite. Faites une copie de votre sauvegarde avant de passer un héros existant en mode Hardcore.',
  },
  'dungeon-paths': {
    question: 'Quelle est la différence entre les quatre chemins du donjon ?',
    answer:
      '« Équilibré » offre la variété habituelle de rencontres. Avec « Butin », vous trouverez plus de coffres au trésor et croiserez moins d’ennemis. Avec « Sanctuaire », vous trouverez plus de sanctuaires et croiserez encore moins d’ennemis. Avec « Descente », vous aurez plus de chances de trouver rapidement la porte de la salle suivante.',
  },
  'blood-altar': {
    question: 'Où trouver l’Autel de sang ?',
    answer:
      'À partir de la version 4.5.4, le premier Autel de sang apparaît à l’étage 2, 3 ou 4 de chaque nouvelle partie. Désactivez le Mode auto avant de choisir votre chemin et surveillez le journal dans la première salle. Ignorer les portes ne donne pas de chance supplémentaire.',
  },
  towns: {
    question: 'Où se trouvent Emberbrook et Ironhaven ?',
    answer:
      'Emberbrook se trouve à l’étage 5 et Ironhaven à l’étage 10. Ces deux haltes sont facultatives et se présentent avant le choix du chemin. Vous pouvez vous reposer à l’auberge dans les deux localités. L’étal du marché d’Emberbrook propose de l’équipement et l’alchimiste d’Ironhaven vend une bombe à usage unique.',
  },
  'save-data': {
    question: 'Comment faire une copie de ma sauvegarde ou la transférer sur un autre appareil ?',
    answer:
      'Dans le menu, ouvrez « Exporter/Importer les données ». Copiez l’intégralité du texte exporté et conservez-le en dehors du jeu. Sur l’appareil de destination, ouvrez le même menu, collez le texte dans le champ d’importation et confirmez. L’importation remplace les données du joueur sur cet appareil et réinitialise le donjon en cours. Cette méthode ne permet pas de fusionner des sauvegardes. Les sauvegardes automatiques restent sur l’appareil d’origine.',
  },
  'audio-settings': {
    question: 'Comment écouter ma musique ou un podcast en jouant ?',
    answer:
      'Ouvrez Menu → Paramètres, réglez « Musique » sur 0 % et touchez « Appliquer ». Pour garder les effets sonores, laissez « Volume général » et « Effets sonores » au-dessus de 0 %. Sur Android, couper la musique du jeu peut éviter les interruptions de lecture dans les autres applications. Si elles persistent, vérifiez si une mise à jour du jeu est disponible.',
  },
  'auto-mode': {
    question: 'Comment empêcher le mode auto de vendre mon équipement ?',
    answer:
      'Ouvrez « Mode auto » dans le menu. Une fois le mode débloqué, activez « Afficher le bouton auto ». Réglez « Vendre auto sous la rareté » sur « Désactivé » et « Vendre auto sous le niveau » sur 0. Chacun de ces filtres peut déclencher une vente à lui seul. Appliquez les paramètres, puis utilisez le bouton auto pour démarrer ou arrêter le mode. « Attaque auto » est un réglage de combat distinct.',
  },
  gold: {
    question: 'Comment bien dépenser mon or ?',
    answer:
      'L’or sert à payer les bénédictions, les soins dans les sanctuaires, les achats auprès des marchands et les opérations à la forge. À chaque montée de niveau, les deux premières relances sont gratuites, les suivantes coûtent de l’or. Pour améliorer votre équipement jusqu’à +5 inclus, il suffit d’or et de pierres d’amélioration. Le forgeron de l’étage 13 vend un jeton de forge pour 10 000 pièces d’or aux niveaux de malédiction 1 à 5 et deux pour 20 000 pièces d’or aux niveaux 6 à 15. Gardez une réserve pour la suite de votre partie. En mode normal, vous conservez l’or non dépensé après votre mort.',
  },
  'item-tiers': {
    question: 'Que signifie le palier d’un objet ?',
    answer:
      'Pour le butin ordinaire, le palier dépend du niveau de malédiction. Plus le palier est élevé, plus les statistiques de l’objet peuvent être élevées. L’intérêt d’un objet dépend aussi de son niveau, de sa rareté, des résultats des jets et des améliorations apportées. Comparez les bonus réels avant de changer d’équipement.',
  },
  refining: {
    question: 'Comment améliorer un objet ?',
    answer:
      'Dans l’inventaire, ouvrez « La forge » à côté de « Menu ». Choisissez un objet sous « Améliorer » et vérifiez le niveau indiqué, par exemple « Améliorer à +5 ». Jusqu’à +5, il faut de l’or et des pierres d’amélioration. Dès +6, comptez aussi un jeton par amélioration si la forge est verrouillée. Pour dépasser +10, il faut un équipement de niveau 100 et des noyaux de gardien.',
  },
  curse: {
    question: 'Quel est le niveau de malédiction maximal et comment le débloquer ?',
    answer:
      'Le niveau de malédiction maximal est de 15. À chaque niveau, les ennemis deviennent plus forts et l’équipement du butin ordinaire passe au palier supérieur. Pour progresser, jouez toujours au niveau le plus élevé que vous avez débloqué. Pour débloquer les niveaux 2 à 10, vous devez atteindre l’étage 10. Pour les niveaux 11 à 15, vous devez vaincre le Monarque du donjon. Une victoire contre le Monarque au niveau de malédiction 14 débloque le niveau 15. Pour une partie plus facile, vous pouvez choisir un niveau inférieur.',
  },
  luck: {
    question: 'À quoi sert la chance ?',
    answer:
      'La chance augmente vos chances de trouver de l’équipement, des compagnons et des noyaux de gardien. Avec 50 points de chance, la probabilité d’obtenir de l’équipement en battant un ennemi ordinaire sans modificateur supplémentaire passe de 33,3 % à 50 %. La chance de votre personnage est plafonnée à 140 points. Pour les compagnons, le bonus atteint son maximum dès 48 points de chance. La chance n’a aucun effet sur la rareté, le palier ou la probabilité de trouver des pierres d’amélioration.',
  },
  companions: {
    question: 'Comment débloquer des compagnons de façon permanente ?',
    answer:
      'Le Louveteau est disponible dès le départ. Vous pouvez trouver d’autres compagnons en récupérant votre récompense après un combat. Le niveau de l’ennemi vaincu détermine quels compagnons peuvent apparaître. Chaque découverte vous rapporte autant de points que votre niveau de malédiction, dans la limite de 10 points. Il faut 100 points pour l’Aide féerique, 250 pour le Mini-dragon, 500 pour le Chat de l’ombre et 1 000 pour le Poussin phénix. Au début de chaque partie, les compagnons débloqués sont disponibles sous leur forme de base, au niveau 1.',
  },
  'loot-rarity': {
    question: 'À quelle fréquence peut-on trouver de l’équipement légendaire ou un héritage ?',
    answer:
      'Parmi les objets d’équipement générés selon les règles habituelles, 2 % sont légendaires et 1,2 % sont des héritages. Avec 0 point de chance, cela représente 0,4 % de chances d’obtenir un héritage par ennemi ordinaire vaincu sans modificateur supplémentaire. La chance augmente la probabilité qu’un ennemi laisse de l’équipement. Le niveau de malédiction en détermine le palier. Les probabilités habituelles de chaque rareté restent les mêmes. Le Monarque du donjon laisse toujours un héritage lorsque vous le battez.',
  },
  'gear-rolls': {
    question: 'Pourquoi deux objets de même palier et de même rareté ont-ils des statistiques si différentes ?',
    answer:
      'Chaque type d’équipement possède une liste de statistiques possibles. Le jeu tire au sort les statistiques et leurs valeurs. Plusieurs jets peuvent renforcer la même statistique. Le palier et le niveau influencent la puissance de l’objet, tandis que la rareté détermine le nombre de jets de base. Aux paliers 11 à 15, les valeurs minimales des jets augmentent, tout comme les plafonds des statistiques exprimées en pourcentage.',
  },
  'stat-pools': {
    question: 'Pourquoi mon marteau peut-il avoir de la chance, mais pas de vol de vie ?',
    answer:
      'Les statistiques possibles dépendent du type d’équipement. Les marteaux peuvent conférer de la chance, mais jamais de vol de vie. C’est l’inverse pour les épées, les haches, les faux, les dagues et les fléaux. La liste des statistiques possibles est la même pour le butin et pour les relances à la forge.',
  },
  'guardian-cores': {
    question: 'Où trouver des noyaux de gardien et quelles sont les chances d’en obtenir ?',
    answer:
      'À partir de l’étage 20, les gardiens d’étage peuvent laisser des noyaux de gardien, à raison d’un noyau par jet réussi. Avec 0 point de chance, aux niveaux de malédiction 1 à 9, la probabilité passe de 2 % à l’étage 20 à 5 % à l’étage 45. Au niveau de malédiction 15, elle passe de 20 % à 50 % sur les mêmes étages. Descendre plus bas ne l’augmente pas davantage. La chance peut multiplier cette probabilité par un facteur allant jusqu’à 1,10, pour un maximum de 55 %.',
  },
  'level-up-stats': {
    question: 'Les bonus de montée de niveau augmentent-ils aussi les statistiques de mon équipement ?',
    answer:
      'Les bonus de santé, d’attaque et de défense s’appliquent aux valeurs de base déterminées par votre classe et la répartition de vos points. Les valeurs de votre équipement s’ajoutent ensuite. Pour les chances de coup critique et le vol de vie, vous gagnez en revanche des points de pourcentage. Comparez les gains affichés et tenez compte du plafond de chaque statistique.',
  },
  'damage-defense': {
    question: 'Pourquoi un coup inflige-t-il moins de dégâts que ne l’indique ma valeur d’attaque ?',
    answer:
      'Pour un coup normal, le calcul commence par la formule suivante : attaque × attaque / (attaque + défense de la cible). Si la défense de la cible est égale à votre attaque, les dégâts de base correspondent à la moitié de votre attaque. Viennent ensuite les variations aléatoires, les coups critiques et les autres bonus. Si l’ennemi esquive, vous n’infligez aucun dégât et ne récupérez aucun PV grâce au vol de vie.',
  },
  'paladin-healing': {
    question: 'Combien de PV le paladin récupère-t-il avec « Bénédiction divine » ?',
    answer:
      '« Bénédiction divine » rend au départ 80 % de vos PV maximum, avec 10 secondes de recharge. Chaque choix de Maîtrise de classe ajoute 10 points de pourcentage de soins ou réduit la recharge d’une seconde. Les soins ne dépassent pas les PV manquants. En mode auto avec les capacités automatiques, le paladin attend d’avoir 40 % de PV ou moins et que son attaque et sa capacité soient prêtes.',
  },
  'rogue-special-ability': {
    question: 'Comment le saignement renforce-t-il l’« Afflux sanguin » du voleur ?',
    answer:
      'Le voleur peut cumuler jusqu’à 5 charges de saignement avec n’importe quel passif, ou 13 avec « Plaies ouvertes ». « Afflux sanguin » part de 1,1 fois votre attaque. Chaque charge déjà présente ajoute 5 % de cette valeur de départ. Au maximum, cela donne 1,375 ou 1,815 fois votre attaque avant la défense et les autres effets.',
  },
  'monster-modifiers': {
    question: 'Quelle est la différence entre un monstre « Défensif » et un monstre « Blindé » ?',
    answer:
      '« Défensif » désigne un type d’ennemi dont les valeurs de base de santé et de défense sont plus élevées. « Blindé » est un modificateur supplémentaire qui multiplie la défense par 1,6 et la vitesse d’attaque par 0,85. Un monstre peut être les deux à la fois. D’autres modificateurs permettent par exemple de se régénérer, de voler de la vie ou de renvoyer des dégâts.',
  },
  'class-mastery': {
    question: 'La Maîtrise de classe remplace-t-elle le choix de statistique ?',
    answer:
      'Non. Aux niveaux 10 et 30, vous pouvez renforcer votre capacité spéciale ou réduire son temps de recharge d’une seconde. Vous gardez votre choix de statistique et vos deux relances gratuites. Ces bonus ne valent que pour la partie en cours.',
  },
  imprint: {
    question: 'Comment transférer un bonus spécial avec « Imprégner » ?',
    answer:
      'Dans « La forge → Imprégner », choisissez un objet non verrouillé de l’inventaire avec un meilleur bonus. Le sous-type, le palier et la rareté doivent correspondre. L’objet de l’inventaire est détruit. L’objet équipé conserve ses statistiques et ses améliorations. Il faut de l’or et, si la forge est verrouillée, un jeton de forge.',
  },
  'cursed-treasure': {
    question: 'Trésor maudit : prendre l’or ou combattre la Mimique ?',
    answer:
      'À partir de l’étage 7, vous pouvez choisir entre l’or sans combat et une Mimique avec 50 % de PV de plus que celle d’un coffre ordinaire. Une victoire garantit un objet au moins épique. Le mode auto prend l’or. Désactivez-le avant la rencontre pour combattre.',
  },
  'run-history': {
    question: 'Puis-je partager une partie précédente ?',
    answer:
      'Ouvrez « Menu → Historique des parties » et touchez l’icône de partage à côté du résultat. L’appareil conserve les dix derniers résultats, victoires, défaites et abandons compris. Vous ne pouvez pas reprendre ces parties.',
  },
}
