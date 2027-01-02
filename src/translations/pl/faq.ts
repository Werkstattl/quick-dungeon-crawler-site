export const faq: Record<string, { question: string; answer: string }> = {
  hardcore: {
    question: 'Czy warto zacząć od trybu hardcore?',
    answer:
      'Na początek polecamy tryb normalny. Po śmierci zachowujesz zawartość ekwipunku, założony sprzęt i złoto. Tryb hardcore jest dostępny od razu. Wybierz go, jeśli po każdej porażce chcesz zdobywać to wszystko od nowa. Zanim przełączysz istniejącą postać na tryb hardcore, zrób kopię zapasową zapisu gry.',
  },
  'dungeon-paths': {
    question: 'Czym różnią się cztery ścieżki w lochu?',
    answer:
      'Na ścieżce „Równowaga” czeka cię typowa mieszanka wydarzeń. Na ścieżce „Łupy” znajdziesz więcej skrzyń ze skarbami i spotkasz mniej przeciwników. „Schronienie” to więcej kapliczek i jeszcze mniej przeciwników. „Zejście” zwiększa szansę na szybkie znalezienie drzwi do następnej komnaty.',
  },
  'blood-altar': {
    question: 'Gdzie znajdę Ołtarz krwi?',
    answer:
      'Od wersji 4.5.4 pierwszy Ołtarz krwi pojawia się na piętrze 2, 3 lub 4 każdej nowej rozgrywki. Wyłącz tryb automatyczny przed wyborem ścieżki i obserwuj dziennik w pierwszym pokoju. Ignorowanie drzwi nie zwiększa szans.',
  },
  towns: {
    question: 'Gdzie znajdę Emberbrook i Ironhaven?',
    answer:
      'Emberbrook leży na 5. piętrze, a Ironhaven na 10. Obie miejscowości możesz odwiedzić przed wyborem ścieżki. W każdej z nich odpoczniesz w gospodzie. Na straganie w Emberbrook kupisz sprzęt, a u alchemika w Ironhaven — jednorazową bombę.',
  },
  'save-data': {
    question: 'Jak zrobić kopię zapasową zapisu gry lub przenieść go na inne urządzenie?',
    answer:
      'W menu wybierz „Eksport/import danych”. Skopiuj całą zawartość pola eksportu i zachowaj ją poza grą. Na urządzeniu docelowym otwórz to samo menu, wklej skopiowane dane w pole importu i potwierdź. Import zastąpi dane gracza na tym urządzeniu i zresetuje bieżącą wyprawę do lochu. Nie można w ten sposób łączyć zapisów gry. Automatyczne kopie zapasowe pozostaną na pierwotnym urządzeniu.',
  },
  'audio-settings': {
    question: 'Jak słuchać własnej muzyki lub podcastów podczas gry?',
    answer:
      'Otwórz Menu → Ustawienia, ustaw suwak „Muzyka” na 0% i dotknij „Zastosuj”. Aby nadal słyszeć efekty dźwiękowe, zostaw suwaki „Głośność ogólna” i „Efekty dźwiękowe” powyżej 0%. Na Androidzie wyłączenie muzyki w grze może zapobiec przerwom w odtwarzaniu w innych aplikacjach. Jeśli problem nie ustąpi, sprawdź, czy jest dostępna aktualizacja gry.',
  },
  'auto-mode': {
    question: 'Jak zapobiec sprzedaży sprzętu w trybie automatycznym?',
    answer:
      'W menu otwórz „Tryb automatyczny”. Po odblokowaniu trybu włącz opcję „Pokaż przycisk auto”. Ustaw „Autosprzedaż poniżej rzadkości” na „Wył.”, a „Autosprzedaż poniżej poziomu” na 0. Każdy z tych filtrów może niezależnie uruchomić sprzedaż. Zastosuj ustawienia. Przyciskiem Auto możesz teraz włączać i wyłączać ten tryb. „Autoatak” to osobne ustawienie walki.',
  },
  gold: {
    question: 'Na co warto wydawać złoto?',
    answer:
      'Złotem płacisz za błogosławieństwa, leczenie przy kapliczkach, zakupy u handlarzy i usługi kuźni. Przy awansie na kolejny poziom pierwsze dwa ponowne losowania są darmowe, a każde następne kosztuje złoto. Do ulepszania sprzętu do +5 włącznie wystarczą złoto i kamienie ulepszeń. Na poziomach klątwy 1–5 kowal na 13. piętrze sprzedaje jeden żeton kuźni za 10 000 sztuk złota, a na poziomach 6–15 dwa za 20 000. Zostaw sobie trochę złota na bieżącą wyprawę. W trybie normalnym po śmierci zachowujesz niewydane złoto.',
  },
  'item-tiers': {
    question: 'Co oznacza ranga przedmiotu?',
    answer:
      'W przypadku zwykłych łupów ranga zależy od poziomu klątwy. Im wyższa ranga, tym lepsze mogą być statystyki. O przydatności przedmiotu decydują też jego poziom, rzadkość, wylosowane statystyki i stopień ulepszenia. Zanim wymienisz sprzęt, porównaj rzeczywiste premie.',
  },
  refining: {
    question: 'Jak ulepszyć przedmiot?',
    answer:
      'W ekwipunku wybierz „Kuźnia” obok „Menu”. W zakładce „Ulepsz” wybierz przedmiot i sprawdź poziom na przycisku, np. „Ulepsz do +5”. Do +5 potrzebujesz złota i kamieni ulepszenia. Od +6 przy zablokowanej kuźni wydasz też jeden żeton kuźni na każde ulepszenie. Powyżej +10 potrzebujesz sprzętu na poziomie 100 i rdzeni strażnika.',
  },
  curse: {
    question: 'Jaki jest najwyższy poziom klątwy i jak go odblokować?',
    answer:
      'Najwyższy poziom klątwy to 15. Z każdym poziomem przeciwnicy stają się silniejsi, a sprzęt ze zwykłych łupów ma wyższą rangę. Za każdym razem graj na najwyższym odblokowanym poziomie klątwy. Aby odblokować kolejny poziom w zakresie 2–10, musisz dotrzeć na 10. piętro, a w zakresie 11–15 — pokonać Monarchę Lochu. Zwycięstwo nad Monarchą na 14. poziomie klątwy odblokowuje poziom 15. Jeśli chcesz ułatwić sobie wyprawę, wybierz niższy poziom.',
  },
  luck: {
    question: 'Co daje szczęście?',
    answer:
      'Szczęście zwiększa szansę na znalezienie sprzętu, towarzyszy i rdzeni strażników. Przy 50 punktach szczęścia szansa na zdobycie sprzętu po pokonaniu zwykłego przeciwnika bez dodatkowego modyfikatora rośnie z 33,3% do 50%. Postać może mieć maksymalnie 140 punktów szczęścia. Premia do znajdowania towarzyszy osiąga maksimum już przy 48 punktach. Szczęście nie wpływa na rzadkość ani rangę sprzętu, ani na szansę znalezienia kamieni ulepszeń.',
  },
  companions: {
    question: 'Jak odblokować towarzyszy na stałe?',
    answer:
      'Wilczek jest dostępny od początku. Kolejnych towarzyszy możesz znaleźć przy odbieraniu nagrody po walce. To, których możesz spotkać, zależy od poziomu pokonanego przeciwnika. Za każde znalezienie towarzysza otrzymujesz tyle punktów, ile wynosi twój poziom klątwy, ale nie więcej niż 10. Do odblokowania pomocnej wróżki potrzebujesz 100 punktów, miniaturowego smoka — 250, kota cienia — 500, a pisklęcia feniksa — 1000. Na początku każdej wyprawy odblokowani towarzysze są dostępni w podstawowej postaci na poziomie 1.',
  },
  'loot-rarity': {
    question: 'Jak często trafia się legendarny sprzęt lub rodowa pamiątka?',
    answer:
      'Wśród przedmiotów generowanych na zwykłych zasadach 2% to sprzęt legendarny, a 1,2% to rodowe pamiątki. Przy zerowym szczęściu każdy pokonany zwykły przeciwnik bez dodatkowego modyfikatora daje więc 0,4% szansy na rodową pamiątkę. Szczęście zwiększa szansę na to, że w ogóle zdobędziesz sprzęt. Poziom klątwy określa jego rangę. Szanse na poszczególne stopnie rzadkości pozostają bez zmian. Po pokonaniu Monarchy Lochu zawsze otrzymasz rodową pamiątkę.',
  },
  'gear-rolls': {
    question: 'Dlaczego dwa przedmioty o tej samej randze i rzadkości mają tak różne statystyki?',
    answer:
      'Każdy typ sprzętu ma własną pulę możliwych atrybutów. Gra losuje atrybuty i ich wartości. Kilka losowań może wzmocnić ten sam atrybut. Ranga i poziom wpływają na siłę premii, a rzadkość określa podstawową liczbę losowań. Na rangach 11–15 rosną minimalne wartości losowanych premii oraz górne limity statystyk procentowych.',
  },
  'stat-pools': {
    question: 'Dlaczego mój młot może dawać szczęście, ale nie kradzież życia?',
    answer:
      'Dostępne statystyki zależą od typu sprzętu. Młoty mogą dawać premię do szczęścia, ale nigdy do kradzieży życia. W przypadku mieczy, toporów, kos, sztyletów i kiścieni jest odwrotnie. Ta sama pula statystyk obowiązuje przy znajdowaniu sprzętu i ponownym losowaniu w kuźni.',
  },
  'guardian-cores': {
    question: 'Gdzie znajdę rdzenie strażników i jaka jest szansa na ich zdobycie?',
    answer:
      'Od 20. piętra pokonany strażnik piętra może zostawić jeden rdzeń. Przy zerowym szczęściu na poziomach klątwy 1–9 szansa rośnie z 2% na 20. piętrze do 5% na 45. piętrze. Na 15. poziomie klątwy na tych samych piętrach rośnie z 20% do 50%. Głębiej już nie wzrasta. Mnożnik tej szansy wynikający ze szczęścia sięga 1,10, co daje najwyżej 55%.',
  },
  'level-up-stats': {
    question: 'Czy premie przy awansie na kolejny poziom zwiększają też statystyki sprzętu?',
    answer:
      'Premie do zdrowia, ataku i obrony odnoszą się do wartości podstawowych wynikających z klasy postaci i rozdziału punktów. Dopiero potem gra dodaje statystyki sprzętu. W przypadku szansy na trafienie krytyczne i kradzieży życia zyskujesz natomiast punkty procentowe. Porównaj wyświetlane przyrosty i zwróć uwagę na górny limit każdej statystyki.',
  },
  'damage-defense': {
    question: 'Dlaczego trafienie zadaje mniej obrażeń, niż wskazuje wartość ataku?',
    answer:
      'Przy zwykłym trafieniu gra najpierw oblicza obrażenia według wzoru: atak × atak / (atak + obrona celu). Jeśli obrona celu jest równa twojemu atakowi, początkowe obrażenia wynoszą połowę wartości ataku. Dopiero potem gra uwzględnia losowe wahania, trafienia krytyczne i inne premie. Jeśli przeciwnik wykona unik, nie zadasz obrażeń i nie odzyskasz zdrowia dzięki kradzieży życia.',
  },
  'paladin-healing': {
    question: 'Ile zdrowia przywraca „Boskie błogosławieństwo” paladyna?',
    answer:
      '„Boskie błogosławieństwo” przywraca początkowo 80% maksymalnego zdrowia i odnawia się w 10 sekund. Każdy wybór w Mistrzostwie klasy zwiększa leczenie o 10 punktów procentowych lub skraca odnowienie o sekundę. Odzyskasz najwyżej tyle zdrowia, ile ci brakuje. Przy automatycznym użyciu zdolności paladyn czeka, aż ma 40% zdrowia lub mniej, a atak i zdolność są gotowe.',
  },
  'rogue-special-ability': {
    question: 'Jak krwawienie wzmacnia „Krwawy przypływ” łotra?',
    answer:
      'Łotr nakłada do 5 ładunków krwawienia z dowolną zdolnością pasywną, a z „Otwartymi ranami” do 13. „Krwawy przypływ” zaczyna od 1,1 × siła ataku. Każdy wcześniejszy ładunek dodaje 5% tej wartości początkowej. Przy maksymalnej liczbie ładunków daje to 1,375 lub 1,815 razy siłę ataku przed uwzględnieniem obrony i innych efektów.',
  },
  'monster-modifiers': {
    question: 'Czym różni się potwór „Defensywny” od „Opancerzonego”?',
    answer:
      '„Defensywny” to typ przeciwnika o wyższym podstawowym zdrowiu i obronie. „Opancerzony” to dodatkowy modyfikator, który mnoży obronę przez 1,6, a szybkość ataku przez 0,85. Potwór może mieć obie cechy jednocześnie. Inne modyfikatory pozwalają mu na przykład regenerować zdrowie, kraść życie lub odbijać obrażenia.',
  },
  'class-mastery': {
    question: 'Czy Mistrzostwo klasy zastępuje wybór statystyki?',
    answer:
      'Nie. Na poziomach 10 i 30 możesz wzmocnić zdolność specjalną lub skrócić jej czas odnowienia o sekundę. Nadal wybierasz statystykę i masz dwa darmowe ponowne losowania. Te premie działają tylko podczas tej wyprawy.',
  },
  imprint: {
    question: 'Jak przenieść premię specjalną opcją „Odciśnij”?',
    answer:
      'Wybierz „Kuźnia → Odciśnij” i niezablokowany przedmiot z ekwipunku z lepszą premią. Podtyp, stopień i rzadkość muszą się zgadzać. Przedmiot z ekwipunku zostanie zniszczony. Założony przedmiot zachowa statystyki i ulepszenia. Zapłacisz złotem, a jeśli kuźnia jest zablokowana, także jednym żetonem kuźni.',
  },
  'cursed-treasure': {
    question: 'Przeklęty skarb: wziąć złoto czy walczyć z mimikiem?',
    answer:
      'Od 7. piętra możesz wybrać złoto bez walki lub starcie z mimikiem, który ma o 50% więcej zdrowia niż zwykły mimik ze skrzyni. Wygrana gwarantuje przedmiot co najmniej epicki. Tryb automatyczny wybiera złoto, więc wyłącz go wcześniej, jeśli chcesz walczyć.',
  },
  'run-history': {
    question: 'Czy mogę udostępnić wynik wcześniejszej wyprawy?',
    answer:
      'Otwórz „Menu → Historia wypraw” i dotknij ikony udostępniania obok wyniku. Na urządzeniu zostaje do dziesięciu ostatnich wyników, w tym zwycięstwa, porażki i porzucone wyprawy. Nie można ich wznowić.',
  },
}