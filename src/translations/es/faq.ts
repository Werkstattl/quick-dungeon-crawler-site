export const faq: Record<string, { question: string; answer: string }> = {
  hardcore: {
    question: '¿Me conviene empezar en modo Hardcore?',
    answer:
      'Para empezar, te recomendamos el modo normal. Si mueres, conservas el inventario, el equipo que llevas puesto y el oro. El modo Hardcore está disponible desde el principio. Elígelo si quieres volver a conseguir todo eso después de cada derrota. Haz una copia de seguridad de tu partida antes de pasar un héroe existente al modo Hardcore.',
  },
  'dungeon-paths': {
    question: '¿Qué diferencias hay entre las cuatro rutas de la mazmorra?',
    answer:
      '«Equilibrada» ofrece la combinación habitual de encuentros. En «Botín» encontrarás más cofres del tesoro y menos enemigos. En «Santuario» encontrarás más santuarios y aún menos enemigos. En «Descenso» tendrás más probabilidades de encontrar pronto la puerta de la siguiente sala.',
  },
  'blood-altar': {
    question: '¿Dónde encuentro el Altar de sangre?',
    answer:
      'Desde la versión 4.5.4, el primer Altar de sangre de cada partida nueva aparece en el piso 2, 3 o 4. Desactiva el Modo automático antes de elegir el camino y mira el registro en la sala 1. Ignorar puertas no te da más oportunidades.',
  },
  towns: {
    question: '¿Dónde están Emberbrook e Ironhaven?',
    answer:
      'Emberbrook está en el piso 5 e Ironhaven en el 10. Ambas son paradas opcionales antes de elegir la ruta. En las dos puedes descansar en la posada. El puesto del mercado de Emberbrook ofrece equipo y el alquimista de Ironhaven vende una bomba de un solo uso.',
  },
  'save-data': {
    question: '¿Cómo hago una copia de seguridad de mi partida o la paso a otro dispositivo?',
    answer:
      'Abre «Exportar/Importar datos» en el menú. Copia todo el texto de la exportación y guárdalo fuera del juego. En el dispositivo de destino, abre el mismo menú, pega el texto en el campo de importación y confirma. La importación sustituye los datos del jugador en ese dispositivo y reinicia la mazmorra en curso. No se pueden combinar partidas de esta forma. Las copias de seguridad automáticas se quedan en el dispositivo original.',
  },
  'audio-settings': {
    question: '¿Cómo puedo escuchar mi música o un pódcast mientras juego?',
    answer:
      'Abre Menú → Configuración, baja «Música» al 0 % y pulsa «Aplicar». Para seguir oyendo los efectos, deja «Volumen general» y «Efectos de sonido» por encima del 0 %. En Android, silenciar la música del juego puede evitar que se interrumpa la reproducción en otras aplicaciones. Si sigue ocurriendo, comprueba si hay actualizaciones del juego.',
  },
  'auto-mode': {
    question: '¿Cómo evito que el modo automático venda mi equipo?',
    answer:
      'Abre «Modo automático» en el menú. Una vez desbloqueado el modo, activa «Mostrar botón Auto». Pon «Vender automáticamente por debajo de» en «Desactivado» y «Vender automáticamente por debajo del nivel» en 0. Cada filtro puede provocar una venta por sí solo. Aplica los cambios y usa el botón Auto para iniciar o detener el modo. «Ataque automático» es un ajuste de combate independiente.',
  },
  gold: {
    question: '¿En qué merece la pena gastar el oro?',
    answer:
      'El oro sirve para pagar bendiciones, curaciones en los santuarios, compras a los mercaderes y acciones en la Forja. Al subir de nivel, puedes volver a tirar los dados dos veces gratis. Las siguientes tiradas cuestan oro. Para mejorar el equipo hasta +5 inclusive, solo necesitas oro y piedras de mejora. En los niveles de maldición del 1 al 5, el herrero del piso 13 vende una ficha de forja por 10 000 de oro. Del 6 al 15, vende dos por 20 000 de oro. Reserva algo de oro para el resto de la partida. En el modo normal, si mueres, conservas el oro que no hayas gastado.',
  },
  'item-tiers': {
    question: '¿Qué indica el grado de un objeto?',
    answer:
      'El grado de los objetos del botín normal depende del nivel de maldición. Cuanto mayor sea el grado, mejores pueden ser sus estadísticas. La utilidad de un objeto también depende de su nivel, su rareza, los valores obtenidos en las tiradas y las mejoras aplicadas. Compara las bonificaciones reales antes de cambiar de equipo.',
  },
  refining: {
    question: '¿Cómo mejoro un objeto?',
    answer:
      'En el inventario, abre «La Forja» junto a «Menú». Elige un objeto en «Mejorar» y comprueba el nivel del botón, por ejemplo «Mejorar a +5». Hasta +5 necesitas oro y piedras de mejora. Desde +6, si la Forja está bloqueada, también gastas una ficha de forja por mejora. Para superar +10 necesitas equipo de nivel 100 y núcleos de guardián.',
  },
  curse: {
    question: '¿Cuál es el nivel máximo de maldición y cómo lo desbloqueo?',
    answer:
      'El nivel máximo de maldición es 15. Con cada nivel, los enemigos se vuelven más fuertes y aumenta el grado del equipo que consigues como botín normal. Para desbloquear el siguiente nivel, juega en el más alto que tengas disponible. Para desbloquear los niveles del 2 al 10, debes llegar al piso 10. Para los niveles del 11 al 15, debes derrotar al Monarca de la Mazmorra. Si lo derrotas en el nivel de maldición 14, desbloquearás el 15. Si prefieres una partida más fácil, puedes elegir un nivel inferior.',
  },
  luck: {
    question: '¿Para qué sirve la suerte?',
    answer:
      'La suerte aumenta la probabilidad de encontrar equipo, compañeros y núcleos de guardián. Con 50 puntos de suerte, la probabilidad de conseguir equipo al derrotar a un enemigo normal sin modificadores adicionales pasa del 33,3 % al 50 %. El límite de suerte del personaje es de 140 puntos. La bonificación para encontrar compañeros ya alcanza su máximo con 48 puntos de suerte. La suerte no afecta a la rareza, al grado ni a la probabilidad de encontrar piedras de mejora.',
  },
  companions: {
    question: '¿Cómo desbloqueo compañeros de forma permanente?',
    answer:
      'El Cachorro de lobo está disponible desde el principio. Puedes encontrar a otros compañeros al recoger la recompensa tras un combate. El nivel del enemigo derrotado determina qué compañeros pueden aparecer. Cada hallazgo te da tantos puntos como indique tu nivel de maldición, hasta un máximo de 10. Necesitas 100 puntos para el Hada ayudante, 250 para el Dragón pequeño, 500 para el Gato sombra y 1000 para el Polluelo fénix. Al empezar cada partida, los compañeros desbloqueados están disponibles en su forma básica y en el nivel 1.',
  },
  'loot-rarity': {
    question: '¿Con qué frecuencia encontraré equipo legendario o una reliquia?',
    answer:
      'Del equipo que se genera de forma normal, el 2 % es legendario y el 1,2 % son reliquias. Con 0 puntos de suerte, eso supone un 0,4 % de probabilidad de conseguir una reliquia por cada enemigo normal sin modificadores adicionales que derrotes. La suerte aumenta la probabilidad de que el enemigo suelte equipo. El nivel de maldición determina su grado. Las probabilidades habituales de cada rareza no cambian. Al derrotar al Monarca de la Mazmorra, siempre obtienes una reliquia.',
  },
  'gear-rolls': {
    question: '¿Por qué dos objetos del mismo grado y rareza tienen estadísticas tan distintas?',
    answer:
      'Cada tipo de equipo tiene un conjunto de atributos posibles. El juego elige al azar tanto los atributos como sus valores, y varias tiradas pueden potenciar el mismo atributo. El grado y el nivel influyen en la potencia del objeto, mientras que la rareza determina el número base de tiradas. En los grados del 11 al 15 aumentan los valores mínimos de las tiradas y los límites de los atributos porcentuales.',
  },
  'stat-pools': {
    question: '¿Por qué mi martillo puede tener suerte, pero no robo de vida?',
    answer:
      'Los atributos posibles dependen del tipo de equipo. Los martillos pueden tener suerte, pero nunca robo de vida. Con las espadas, hachas, guadañas, dagas y manguales ocurre lo contrario. Los mismos atributos pueden salir al encontrar equipo y al repetir las tiradas en la Forja.',
  },
  'guardian-cores': {
    question: '¿Dónde puedo encontrar núcleos de guardián y qué probabilidad hay de conseguirlos?',
    answer:
      'A partir del piso 20, los guardianes de piso pueden soltar un núcleo de guardián por cada tirada exitosa. Con 0 puntos de suerte y un nivel de maldición del 1 al 9, la probabilidad sube del 2 % en el piso 20 al 5 % en el piso 45. En el nivel de maldición 15, sube del 20 % al 50 % en ese mismo tramo. A mayor profundidad ya no aumenta. La suerte puede multiplicar la probabilidad por un factor de hasta 1,10, con lo que el máximo es del 55 %.',
  },
  'level-up-stats': {
    question: '¿Las bonificaciones al subir de nivel también aumentan las estadísticas de mi equipo?',
    answer:
      'Las bonificaciones de salud, ataque y defensa se aplican a los valores base que dependen de tu clase y de cómo hayas repartido los puntos. Los valores del equipo se suman después. En cambio, la probabilidad de golpe crítico y el robo de vida aumentan en puntos porcentuales. Compara las mejoras que se muestran en pantalla y ten en cuenta el límite de cada atributo.',
  },
  'damage-defense': {
    question: '¿Por qué un golpe causa menos daño del que indica mi ataque?',
    answer:
      'Para un golpe normal, el cálculo empieza con ataque × ataque / (ataque + defensa del objetivo). Si la defensa del objetivo es igual a tu ataque, el daño inicial equivale a la mitad de tu ataque. Después se aplican las variaciones aleatorias, los golpes críticos y otras bonificaciones. Si el enemigo esquiva el golpe, no infliges daño ni recuperas salud con el robo de vida.',
  },
  'paladin-healing': {
    question: '¿Cuánta salud recupera el paladín con «Bendición Divina»?',
    answer:
      '«Bendición Divina» empieza con un 80 % de tu salud máxima y 10 segundos de recarga. Cada mejora de Maestría de clase añade 10 puntos porcentuales de curación o resta un segundo de recarga. No puedes superar tu salud máxima. Con el uso automático de habilidades, el paladín espera a tener un 40 % de salud o menos y el ataque y la habilidad disponibles.',
  },
  'rogue-special-ability': {
    question: '¿Cómo potencia el sangrado la «Oleada sangrienta» del pícaro?',
    answer:
      'El pícaro acumula hasta 5 cargas de sangrado con cualquier pasiva, o 13 con «Heridas abiertas». «Oleada sangrienta» parte de 1,1 veces tu ataque. Cada carga previa suma un 5 % de ese valor inicial. Al llegar al límite equivale a 1,375 o 1,815 veces tu ataque antes de aplicar la defensa y otros efectos.',
  },
  'monster-modifiers': {
    question: '¿Qué diferencia hay entre un monstruo «Defensivo» y uno «Acorazado»?',
    answer:
      '«Defensivo» es un tipo de enemigo con más salud y defensa de base. «Acorazado» es un modificador adicional que multiplica la defensa por 1,6 y la velocidad de ataque por 0,85. Un monstruo puede ser ambas cosas a la vez. Otros modificadores permiten, por ejemplo, regenerar salud, robar vida o reflejar daño.',
  },
  'class-mastery': {
    question: '¿La Maestría de clase sustituye la elección de atributo?',
    answer:
      'No. En los niveles 10 y 30 puedes potenciar tu habilidad especial o reducir su tiempo de recarga un segundo. Conservas la elección de atributo y las dos tiradas gratuitas. Las mejoras solo duran esta partida.',
  },
  imprint: {
    question: '¿Cómo transfiero una bonificación especial con «Imbuir»?',
    answer:
      'En «La Forja → Imbuir», elige un objeto sin bloquear del inventario con una bonificación superior. Deben coincidir el subtipo, el grado y la rareza. El objeto del inventario se destruye. El que llevas equipado conserva sus atributos y mejoras. Pagas oro y, si la Forja está bloqueada, una ficha de forja.',
  },
  'cursed-treasure': {
    question: 'Tesoro maldito: ¿tomo el oro o lucho contra el Mímico?',
    answer:
      'A partir del piso 7 puedes elegir entre el oro seguro y un Mímico con un 50 % más de salud que el de un cofre normal. Si ganas, recibirás un objeto épico o mejor. Desactiva antes el modo automático si quieres luchar, porque siempre elige el oro.',
  },
  'run-history': {
    question: '¿Puedo compartir una partida anterior?',
    answer:
      'Abre «Menú → Historial de partidas» y toca el icono de compartir junto al resultado. Este dispositivo guarda hasta diez resultados recientes, incluidas victorias, derrotas y partidas abandonadas. No puedes reanudar esas partidas.',
  },
}
