import React, { useEffect } from 'react';
import { Reveal } from './Reveal';

const sections = [
  {
    num: '01',
    title: 'Informacje ogólne i dane Administratora',
    content: (
      <ol className="list-decimal pl-5 space-y-4">
        <li>
          Niniejsza Polityka Prywatności określa zasady przetwarzania i ochrony danych osobowych osób korzystających z serwisu internetowego działającego pod adresem{' '}
          <span className="text-ivory font-normal">www.mores.pl</span> (zwanego dalej „Serwisem”).
        </li>
        <li>
          Administratorem danych osobowych (w rozumieniu Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r., zwanego dalej RODO) jest:{' '}
          <span className="text-ivory font-normal">
            Werk Mebel Anna Lewicka-Godula, ul. Braniborska 14, 53-680 Wrocław, NIP: 7542676140, REGON: 021701628
          </span>{' '}
          (zwana dalej „Administratorem”).
        </li>
        <li>
          Kontakt z Administratorem w sprawach związanych z przetwarzaniem danych oraz realizacją praw osób, których dane dotyczą, jest możliwy za pośrednictwem poczty elektronicznej:{' '}
          <a href="mailto:info@mores.pl" className="text-copper hover:text-gold transition-colors">
            info@mores.pl
          </a>{' '}
          lub korespondencyjnie na adres siedziby firmy.
        </li>
      </ol>
    ),
  },
  {
    num: '02',
    title: 'Cele, podstawy prawne i okres przechowywania danych',
    content: (
      <div className="space-y-6">
        <p>Administrator przetwarza dane osobowe użytkowników Serwisu w następujących celach:</p>

        <div className="space-y-6">
          <div>
            <h3 className="text-ivory font-medium mb-2">
              1. Obsługa zapytań i komunikacja przez formularz kontaktowy lub e-mail:
            </h3>
            <ul className="space-y-1.5 pl-4">
              <li>
                - Podstawa prawna: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora polegający na budowaniu relacji z klientami i udzielaniu odpowiedzi na kierowane zapytania) lub art. 6 ust. 1 lit. b RODO (podjęcie działań przed zawarciem umowy na żądanie osoby, której dane dotyczą).
              </li>
              <li>
                - Okres przechowywania: przez czas niezbędny do udzielenia wyczerpującej odpowiedzi i zakończenia kontaktu, a w sprawach o charakterze ofertowym - do czasu przedawnienia ewentualnych roszczeń.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-ivory font-medium mb-2">
              2. Przygotowanie oferty, wyceny oraz realizacja umowy (produkcja frontów meblowych, usługi CNC oraz realizacja zleceń nietypowych):
            </h3>
            <ul className="space-y-1.5 pl-4">
              <li>
                - Podstawa prawna: art. 6 ust. 1 lit. b RODO (niezbędność do wykonania umowy lub podjęcia działań przed jej zawarciem) oraz art. 6 ust. 1 lit. c RODO (wypełnienie obowiązków prawnych, w tym przepisów podatkowo-księgowych).
              </li>
              <li>
                - Okres przechowywania: przez okres realizacji usługi, a następnie przez 5 lat licząc od końca roku kalendarzowego, w którym upłynął termin płatności podatku (zgodnie z ordynacją podatkową).
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-ivory font-medium mb-2">
              3. Dochodzenie roszczeń lub obrona przed roszczeniami:
            </h3>
            <ul className="space-y-1.5 pl-4">
              <li>
                - Podstawa prawna: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes prawny Administratora).
              </li>
              <li>
                - Okres przechowywania: do upływu terminów przedawnienia roszczeń wynikających z Kodeksu cywilnego.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-ivory font-medium mb-2">
              4. Zapewnienie prawidłowego działania i bezpieczeństwa Serwisu:
            </h3>
            <ul className="space-y-1.5 pl-4">
              <li>
                - Podstawa prawna: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora w zakresie technicznie niezbędnych mechanizmów przeglądarki i logów serwera).
              </li>
              <li>
                - Okres przechowywania: przez czas trwania sesji lub do momentu wygaśnięcia zapisanych danych w przeglądarce użytkownika.
              </li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    num: '03',
    title: 'Odbiorcy danych osobowych',
    content: (
      <div className="space-y-4">
        <p>
          Dane osobowe użytkowników mogą być powierzane do przetwarzania zewnętrznym podmiotom wspierającym Administratora w bieżącym funkcjonowaniu Serwisu, na podstawie umów powierzenia przetwarzania danych (art. 28 RODO):
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Dostawcy usług hostingu i serwerów (m.in. home.pl S.A.).</li>
          <li>Podmiotom świadczącym usługi informatyczne, programistyczne i serwisowe strony www.</li>
          <li>Biuru rachunkowemu i doradcom prawnym współpracującym z Administratorem.</li>
          <li>Upoważnionym pracownikom i współpracownikom Administratora.</li>
        </ol>
        <p>
          Dane mogą zostać również udostępnione organom publicznym, jeżeli obowiązek taki wynika z powszechnie obowiązujących przepisów prawa.
        </p>
      </div>
    ),
  },
  {
    num: '04',
    title: 'Przekazywanie danych do państw trzecich',
    content: (
      <ol className="list-decimal pl-5 space-y-4">
        <li>
          Co do zasady dane osobowe przetwarzane są na terenie Europejskiego Obszaru Gospodarczego (EOG).
        </li>
        <li>
          W związku z wykorzystaniem w Serwisie zewnętrznych elementów takich jak osadzona mapa Google Maps oraz czcionki Google Fonts (dostarczanych przez Google Ireland Ltd., której spółka macierzysta ma siedzibę w USA), może dochodzić do przekazywania danych technicznych (np. adresu IP) poza EOG. Transfer taki odbywa się w oparciu o decyzję o adekwatności (EU-U.S. Data Privacy Framework) lub standardowe klauzule umowne zatwierdzone przez Komisję Europejską.
        </li>
      </ol>
    ),
  },
  {
    num: '05',
    title: 'Prawa osób, których dane dotyczą',
    content: (
      <div className="space-y-4">
        <p>Każdej osobie, której dane dotyczą, przysługuje prawo:</p>
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <span className="text-ivory font-normal">Dostępu do danych (art. 15 RODO)</span> - uzyskania potwierdzenia, czy jej dane są przetwarzane, oraz otrzymania ich kopii.
          </li>
          <li>
            <span className="text-ivory font-normal">Sprostowania danych (art. 16 RODO)</span> - żądania poprawienia danych nieprawidłowych lub uzupełnienia niekompletnych.
          </li>
          <li>
            <span className="text-ivory font-normal">Usunięcia danych („prawo do bycia zapomnianym”) (art. 17 RODO)</span> - w sytuacjach przewidzianych prawem, np. gdy dane nie są już niezbędne do celów, dla których zostały zebrane.
          </li>
          <li>
            <span className="text-ivory font-normal">Ograniczenia przetwarzania (art. 18 RODO)</span> - w przypadkach określonych przepisami.
          </li>
          <li>
            <span className="text-ivory font-normal">Przenoszenia danych (art. 20 RODO)</span> - w zakresie, w jakim dane są przetwarzane na podstawie zgody lub umowy w sposób zautomatyzowany.
          </li>
          <li>
            <span className="text-ivory font-normal">Wniesienia sprzeciwu (art. 21 RODO)</span> - wobec przetwarzania opartego na prawnie uzasadnionym interesie Administratora (art. 6 ust. 1 lit. f RODO).
          </li>
          <li>
            <span className="text-ivory font-normal">Cofnięcia zgody</span> - w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania dokonanego przed jej wycofaniem.
          </li>
          <li>
            <span className="text-ivory font-normal">Wniesienia skargi do organu nadzorczego</span> - jeśli uznasz, że przetwarzanie narusza przepisy RODO, masz prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).
          </li>
        </ol>
        <p className="pt-2">
          Podanie danych jest dobrowolne, jednak w określonych przypadkach (np. wysłanie zapytania przez formularz kontaktowy, przygotowanie wyceny lub zawarcie umowy) jest niezbędne do realizacji usługi.
        </p>
      </div>
    ),
  },
  {
    num: '06',
    title: 'Zautomatyzowane podejmowanie decyzji i profilowanie',
    content: (
      <p>
        Dane osobowe użytkowników Serwisu nie będą wykorzystywane do podejmowania zautomatyzowanych decyzji wywołujących wobec użytkownika skutki prawne lub w podobny sposób istotnie na niego wpływających, w tym nie podlegają profilowaniu w rozumieniu art. 22 RODO.
      </p>
    ),
  },
  {
    num: '07',
    title: 'Bezpieczeństwo danych',
    content: (
      <div className="space-y-4">
        <p>
          Administrator stosuje środki techniczne i organizacyjne zapewniające ochronę przetwarzanych danych osobowych odpowiednią do zagrożeń oraz kategorii danych objętych ochroną:
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            Połączenie z Serwisem jest szyfrowane za pomocą protokołu SSL/TLS, co zabezpiecza transmisję danych wprowadzanych w formularzach.
          </li>
          <li>
            Systemy teleinformatyczne zabezpieczone są przed dostępem osób nieuprawnionych oraz podlegają regularnym kopiom zapasowym (backup).
          </li>
          <li>
            Do przetwarzania danych dopuszczone są wyłącznie osoby posiadające stosowne upoważnienia i zobowiązane do zachowania tajemnicy.
          </li>
        </ol>
      </div>
    ),
  },
  {
    num: '08',
    title: 'Pliki cookies i technologie podobne',
    content: (
      <ol className="list-decimal pl-5 space-y-4">
        <li>
          Serwis nie wykorzystuje własnych plików cookies do celów marketingowych ani profilowania reklamowego.
        </li>
        <li>
          Serwis korzysta z mechanizmów pamięci przeglądarki (takich jak sessionStorage) wyłącznie w celach technicznych, niezbędnych do prawidłowego wyświetlania interfejsu (np. zapamiętanie zamknięcia górnego paska informacyjnego w trakcie trwania sesji).
        </li>
        <li>
          Podczas wyświetlania osadzonej mapy dojazdu (Google Maps) dostawca tej usługi może zapisywać własne pliki cookies na urządzeniu użytkownika zgodnie ze swoją polityką prywatności.
        </li>
        <li>
          Użytkownik może w każdej chwili zarządzać plikami cookies oraz pamięcią przeglądarki (blokowanie, usuwanie) bezpośrednio w ustawieniach swojej przeglądarki internetowej.
        </li>
      </ol>
    ),
  },
  {
    num: '09',
    title: 'Postanowienia końcowe',
    content: (
      <ol className="list-decimal pl-5 space-y-3">
        <li>
          Administrator zastrzega sobie prawo do wprowadzania zmian w niniejszej Polityce Prywatności w przypadku zmiany technologii działania Serwisu lub zmian w obowiązujących przepisach prawa.
        </li>
        <li>
          Aktualna wersja Polityki Prywatności jest zawsze dostępna pod adresem:{' '}
          <span className="text-ivory font-normal">https://mores.pl/#/polityka-prywatnosci</span>.
        </li>
        <li>Data ostatniej aktualizacji: 09.12.2026 r.</li>
      </ol>
    ),
  },
];

export const PrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Polityka prywatności | mores';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20 md:pt-28 pb-24 md:pb-32 bg-night min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 md:mb-20 hairline-dark-b pb-10">
          <Reveal>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-copper" />
              <span className="text-[11px] uppercase tracking-widest font-semibold text-gold">
                Dokumenty prawne
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-ivory mb-6">
              Polityka Prywatności
            </h1>
            <p className="text-ivory/70 text-lg font-light leading-relaxed max-w-2xl">
              Zasady przetwarzania i ochrony danych osobowych w serwisie mores.pl.
            </p>
          </Reveal>
        </header>

        <div className="space-y-0">
          {sections.map((sec, idx) => (
            <Reveal key={sec.num} delay={idx * 40}>
              <section className="py-10 md:py-12 hairline-dark-b grid md:grid-cols-12 gap-6 md:gap-10">
                <div className="md:col-span-2">
                  <span className="font-serif text-3xl md:text-4xl text-copper/80">
                    {sec.num}
                  </span>
                </div>
                <div className="md:col-span-10">
                  <h2 className="font-serif text-2xl md:text-3xl text-ivory mb-6">
                    {sec.title}
                  </h2>
                  <div className="text-ivory/70 font-light leading-relaxed text-[15px] md:text-base">
                    {sec.content}
                  </div>
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};