// Each row follows the language order below.
const languages = 'en de pl uk lt tr ro sk hr sr bg hu ru'.split(' ');

const rows = [
  ["Development notice","Hinweis zur Entwicklung","Informacja o pracach","Повідомлення про розробку","Pranešimas apie kūrimą","Geliştirme duyurusu","Notificare privind dezvoltarea","Oznámenie o vývoji","Obavijest o razvoju","Obaveštenje o razvoju","Известие за разработката","Fejlesztési tájékoztató","Уведомление о разработке"],
  ["We’re in the final stage of development","Wir befinden uns in der letzten Entwicklungsphase","Jesteśmy na końcowym etapie prac","Ми на завершальному етапі розробки","Esame paskutiniame kūrimo etape","Geliştirmenin son aşamasındayız","Suntem în etapa finală de dezvoltare","Sme v záverečnej fáze vývoja","U završnoj smo fazi razvoja","U završnoj smo fazi razvoja","Намираме се в заключителния етап на разработката","A fejlesztés utolsó szakaszában járunk","Мы на завершающей стадии разработки"],
  ["Home highlights","Das Wichtigste auf einen Blick","Najważniejsze informacje","Основне на головній","Svarbiausia informacija","Ana sayfadan öne çıkanlar","Aspecte principale","Najdôležitejšie informácie","Najvažnije informacije","Najvažnije informacije","Акценти от началната страница","Kiemelt információk","Главное на странице"],
  ["App highlights","App-Funktionen","Funkcje aplikacji","Можливості застосунку","Programėlės funkcijos","Uygulama özellikleri","Funcțiile aplicației","Funkcie aplikácie","Značajke aplikacije","Funkcije aplikacije","Функции на приложението","Az alkalmazás funkciói","Возможности приложения"],
  ["LuniVPN app preview across laptop, smartphone and tablet","LuniVPN-App auf Laptop, Smartphone und Tablet","Podgląd aplikacji LuniVPN na laptopie, smartfonie i tablecie","Застосунок LuniVPN на ноутбуці, смартфоні й планшеті","LuniVPN programėlė nešiojamajame kompiuteryje, telefone ir planšetėje","Dizüstü bilgisayar, telefon ve tablette LuniVPN uygulaması","Aplicația LuniVPN pe laptop, telefon și tabletă","Aplikácia LuniVPN na notebooku, smartfóne a tablete","Aplikacija LuniVPN na prijenosnom računalu, telefonu i tabletu","Aplikacija LuniVPN na laptopu, telefonu i tabletu","Приложението LuniVPN на лаптоп, смартфон и таблет","A LuniVPN alkalmazás laptopon, telefonon és táblagépen","Приложение LuniVPN на ноутбуке, смартфоне и планшете"],
  ["Help categories","Hilfekategorien","Kategorie pomocy","Категорії допомоги","Pagalbos kategorijos","Yardım kategorileri","Categorii de ajutor","Kategórie pomoci","Kategorije pomoći","Kategorije pomoći","Категории за помощ","Súgókategóriák","Категории помощи"],
  ["APPS & DOWNLOADS","APPS UND DOWNLOADS","APLIKACJE I POBIERANIE","ЗАСТОСУНКИ Й ЗАВАНТАЖЕННЯ","PROGRAMĖLĖS IR ATSISIUNTIMAI","UYGULAMALAR VE İNDİRMELER","APLICAȚII ȘI DESCĂRCĂRI","APLIKÁCIE A SŤAHOVANIE","APLIKACIJE I PREUZIMANJA","APLIKACIJE I PREUZIMANJA","ПРИЛОЖЕНИЯ И ИЗТЕГЛЯНИЯ","ALKALMAZÁSOK ÉS LETÖLTÉSEK","ПРИЛОЖЕНИЯ"],
  ["on your devices.","auf deinen Geräten.","na Twoich urządzeniach.","на ваших пристроях.","jūsų įrenginiuose.","cihazlarınızda.","pe dispozitivele tale.","vo vašich zariadeniach.","na vašim uređajima.","na vašim uređajima.","на вашите устройства.","az eszközeiden.","на ваших устройствах."],
  ["Choose your platform and download the app. On Apple mobile and TV devices, import your connection with a QR code from your account.","Wähle deine Plattform und lade die App herunter. Auf Apple-Mobilgeräten und Apple TV importierst du die Verbindung per QR-Code aus deinem Konto.","Wybierz platformę i pobierz aplikację. Na urządzeniach mobilnych Apple i Apple TV zaimportuj połączenie za pomocą kodu QR z konta.","Виберіть платформу й завантажте застосунок. На мобільних пристроях Apple та Apple TV імпортуйте підключення за QR-кодом з облікового запису.","Pasirinkite platformą ir atsisiųskite programėlę. „Apple“ mobiliuosiuose įrenginiuose ir „Apple TV“ importuokite ryšį nuskaitydami paskyros QR kodą.","Platformunuzu seçip uygulamayı indirin. Apple mobil cihazlarda ve Apple TV’de bağlantıyı hesabınızdaki QR koduyla içe aktarın.","Alege platforma și descarcă aplicația. Pe dispozitivele mobile Apple și Apple TV, importă conexiunea cu codul QR din cont.","Vyberte platformu a stiahnite aplikáciu. Na mobilných zariadeniach Apple a Apple TV importujte pripojenie pomocou QR kódu z účtu.","Odaberite platformu i preuzmite aplikaciju. Na mobilnim uređajima Apple i Apple TV-u uvezite vezu QR kodom iz računa.","Izaberite platformu i preuzmite aplikaciju. Na mobilnim uređajima Apple i Apple TV-u uvezite vezu pomoću QR koda iz naloga.","Изберете платформа и изтеглете приложението. На мобилни устройства Apple и Apple TV импортирайте връзката с QR код от профила ви.","Válaszd ki a platformot, és töltsd le az alkalmazást. Apple mobileszközökön és Apple TV-n a fiókod QR-kódjával importáld a kapcsolatot.","Выберите платформу и скачайте приложение. Для устройств Apple используйте импорт по QR-коду из личного кабинета."],
  ["Browser extensions","Browser-Erweiterungen","Rozszerzenia przeglądarki","Розширення для браузера","Naršyklės plėtiniai","Tarayıcı uzantıları","Extensii pentru browser","Rozšírenia prehliadača","Proširenja preglednika","Dodaci za pregledač","Разширения за браузър","Böngészőbővítmények","Расширения для браузера"],
  ["Firefox Add-on (.zip)","Firefox-Erweiterung (.zip)","Dodatek do Firefoksa (.zip)","Розширення для Firefox (.zip)","„Firefox“ plėtinys (.zip)","Firefox eklentisi (.zip)","Extensie Firefox (.zip)","Doplnok pre Firefox (.zip)","Dodatak za Firefox (.zip)","Dodatak za Firefox (.zip)","Добавка за Firefox (.zip)","Firefox-bővítmény (.zip)","Расширение для Firefox (.zip)"],
  ["↓ Download","↓ Herunterladen","↓ Pobierz","↓ Завантажити","↓ Atsisiųsti","↓ İndir","↓ Descarcă","↓ Stiahnuť","↓ Preuzmi","↓ Preuzmi","↓ Изтегляне","↓ Letöltés","↓ Скачать"],
  ["Download {platform}","{platform} herunterladen","Pobierz {platform}","Завантажити {platform}","Atsisiųsti {platform}","{platform} indir","Descarcă {platform}","Stiahnuť {platform}","Preuzmi {platform}","Preuzmi {platform}","Изтегляне на {platform}","{platform} letöltése","Скачать {platform}"],
  ["Open your account","Konto öffnen","Otwórz konto","Відкрити обліковий запис","Atidaryti paskyrą","Hesabını aç","Deschide contul","Otvoriť účet","Otvori račun","Otvori nalog","Отворете профила си","Fiók megnyitása","Открыть личный кабинет"],
  ["Phones and Android TV","Smartphones und Android TV","Telefony i Android TV","Телефони й Android TV","Telefonai ir „Android TV“","Telefonlar ve Android TV","Telefoane și Android TV","Telefóny a Android TV","Telefoni i Android TV","Telefoni i Android TV","Телефони и Android TV","Telefonok és Android TV","Телефоны и Android TV"],
  ["VPN & Servers","VPN und Server","VPN i serwery","VPN і сервери","VPN ir serveriai","VPN ve sunucular","VPN și servere","VPN a servery","VPN i poslužitelji","VPN i serveri","VPN и сървъри","VPN és szerverek","VPN и серверы"],
  ["VPN Key & Available Servers","VPN-Schlüssel und verfügbare Server","Klucz VPN i dostępne serwery","Ключ VPN і доступні сервери","VPN raktas ir pasiekiami serveriai","VPN anahtarı ve kullanılabilir sunucular","Cheia VPN și serverele disponibile","Kľúč VPN a dostupné servery","VPN ključ i dostupni poslužitelji","VPN ključ i dostupni serveri","VPN ключ и налични сървъри","VPN-kulcs és elérhető szerverek","Ключ VPN и доступные серверы"],
  ["Devices","Geräte","Urządzenia","Пристрої","Įrenginiai","Cihazlar","Dispozitive","Zariadenia","Uređaji","Uređaji","Устройства","Eszközök","Устройства"],
  ["Security","Sicherheit","Bezpieczeństwo","Безпека","Saugumas","Güvenlik","Securitate","Zabezpečenie","Sigurnost","Bezbednost","Сигурност","Biztonság","Безопасность"],
  ["VPN access","VPN-Zugang","Dostęp do VPN","Доступ до VPN","VPN prieiga","VPN erişimi","Acces VPN","Prístup k VPN","Pristup VPN-u","Pristup VPN-u","Достъп до VPN","VPN-hozzáférés","Доступ к VPN"],
  ["Show","Anzeigen","Pokaż","Показати","Rodyti","Göster","Afișează","Zobraziť","Prikaži","Prikaži","Покажи","Megjelenítés","Показать"],
  ["Hide","Ausblenden","Ukryj","Приховати","Slėpti","Gizle","Ascunde","Skryť","Sakrij","Sakrij","Скрий","Elrejtés","Скрыть"],
  ["Copy","Kopieren","Kopiuj","Копіювати","Kopijuoti","Kopyala","Copiază","Kopírovať","Kopiraj","Kopiraj","Копирай","Másolás","Копировать"],
  ["Location","Standort","Lokalizacja","Розташування","Vieta","Konum","Locație","Poloha","Lokacija","Lokacija","Местоположение","Hely","Расположение"],
  ["Protocols","Protokolle","Protokoły","Протоколи","Protokolai","Protokoller","Protocoale","Protokoly","Protokoli","Protokoli","Протоколи","Protokollok","Протоколы"],
  ["Loading servers...","Server werden geladen…","Wczytywanie serwerów…","Завантаження серверів…","Įkeliami serveriai…","Sunucular yükleniyor…","Se încarcă serverele…","Načítavajú sa servery…","Učitavanje poslužitelja…","Učitavanje servera…","Сървърите се зареждат…","Szerverek betöltése…","Загрузка серверов…"],
  ["Connected Devices (","Verbundene Geräte (","Połączone urządzenia (","Підключені пристрої (","Prijungti įrenginiai (","Bağlı cihazlar (","Dispozitive conectate (","Pripojené zariadenia (","Povezani uređaji (","Povezani uređaji (","Свързани устройства (","Csatlakoztatott eszközök (","Подключённые устройства ("],
  ["Device","Gerät","Urządzenie","Пристрій","Įrenginys","Cihaz","Dispozitiv","Zariadenie","Uređaj","Uređaj","Устройство","Eszköz","Устройство"],
  ["Platform","Plattform","Platforma","Платформа","Platforma","Platform","Platformă","Platforma","Platforma","Platforma","Платформа","Platform","Платформа"],
  ["Last Active","Zuletzt aktiv","Ostatnia aktywność","Остання активність","Paskutinė veikla","Son etkinlik","Ultima activitate","Posledná aktivita","Zadnja aktivnost","Poslednja aktivnost","Последна активност","Utolsó aktivitás","Последняя активность"],
  ["Action","Aktion","Działanie","Дія","Veiksmas","İşlem","Acțiune","Akcia","Radnja","Radnja","Действие","Művelet","Действие"],
  ["Loading devices...","Geräte werden geladen…","Wczytywanie urządzeń…","Завантаження пристроїв…","Įkeliami įrenginiai…","Cihazlar yükleniyor…","Se încarcă dispozitivele…","Načítavajú sa zariadenia…","Učitavanje uređaja…","Učitavanje uređaja…","Устройствата се зареждат…","Eszközök betöltése…","Загрузка устройств…"],
  ["Date","Datum","Data","Дата","Data","Tarih","Dată","Dátum","Datum","Datum","Дата","Dátum","Дата"],
  ["Amount","Betrag","Kwota","Сума","Suma","Tutar","Sumă","Suma","Iznos","Iznos","Сума","Összeg","Сумма"],
  ["No payments yet.","Noch keine Zahlungen.","Brak płatności.","Платежів поки немає.","Mokėjimų dar nėra.","Henüz ödeme yok.","Nu există plăți încă.","Zatiaľ žiadne platby.","Još nema uplata.","Još nema uplata.","Все още няма плащания.","Még nincs fizetés.","Платежей пока нет."],
  ["Password & Sessions","Passwort und Sitzungen","Hasło i sesje","Пароль і сеанси","Slaptažodis ir seansai","Parola ve oturumlar","Parolă și sesiuni","Heslo a relácie","Lozinka i sesije","Lozinka i sesije","Парола и сесии","Jelszó és munkamenetek","Пароль и сеансы"],
  ["Revoke all sessions","Alle Sitzungen beenden","Zakończ wszystkie sesje","Завершити всі сеанси","Užbaigti visus seansus","Tüm oturumları kapat","Închide toate sesiunile","Ukončiť všetky relácie","Završi sve sesije","Završi sve sesije","Прекрати всички сесии","Összes munkamenet lezárása","Завершить все сеансы"],
  ["Current password","Aktuelles Passwort","Obecne hasło","Поточний пароль","Dabartinis slaptažodis","Mevcut parola","Parola actuală","Aktuálne heslo","Trenutačna lozinka","Trenutna lozinka","Текуща парола","Jelenlegi jelszó","Текущий пароль"],
  ["New password","Neues Passwort","Nowe hasło","Новий пароль","Naujas slaptažodis","Yeni parola","Parolă nouă","Nové heslo","Nova lozinka","Nova lozinka","Нова парола","Új jelszó","Новый пароль"],
  ["Update password","Passwort ändern","Zmień hasło","Змінити пароль","Keisti slaptažodį","Parolayı değiştir","Schimbă parola","Zmeniť heslo","Promijeni lozinku","Promeni lozinku","Промени паролата","Jelszó módosítása","Изменить пароль"],
  ["Contact Support","Support kontaktieren","Skontaktuj się z pomocą","Звернутися до підтримки","Susisiekti su pagalba","Destekle iletişime geç","Contactează asistența","Kontaktovať podporu","Kontaktiraj podršku","Kontaktiraj podršku","Връзка с поддръжката","Kapcsolat az ügyfélszolgálattal","Связаться с поддержкой"],
  ["Support subject","Betreff der Anfrage","Temat zgłoszenia","Тема звернення","Užklausos tema","Destek konusu","Subiectul solicitării","Predmet žiadosti","Predmet upita","Tema zahteva","Тема на заявката","A kérés tárgya","Тема обращения"],
  ["Message","Nachricht","Wiadomość","Повідомлення","Pranešimas","Mesaj","Mesaj","Správa","Poruka","Poruka","Съобщение","Üzenet","Сообщение"],
  ["Send support request","Supportanfrage senden","Wyślij zgłoszenie","Надіслати звернення","Siųsti užklausą","Destek talebi gönder","Trimite solicitarea","Odoslať žiadosť","Pošalji upit","Pošalji zahtev","Изпрати заявка","Kérés küldése","Отправить обращение"],
  ["Loading","Wird geladen","Wczytywanie","Завантаження","Įkeliama","Yükleniyor","Se încarcă","Načítava sa","Učitavanje","Učitavanje","Зареждане","Betöltés","Загрузка"],
  ["Loading account","Konto wird geladen","Wczytywanie konta","Завантаження облікового запису","Įkeliama paskyra","Hesap yükleniyor","Se încarcă contul","Načítava sa účet","Učitavanje računa","Učitavanje naloga","Зареждане на профила","Fiók betöltése","Загрузка личного кабинета"],
  ["Close chat","Chat schließen","Zamknij czat","Закрити чат","Uždaryti pokalbį","Sohbeti kapat","Închide chatul","Zavrieť chat","Zatvori razgovor","Zatvori razgovor","Затвори чата","Csevegés bezárása","Закрыть чат"],
  ["Choose plan","Tarif auswählen","Wybierz plan","Вибрати тариф","Pasirinkti planą","Plan seç","Alege planul","Vybrať plán","Odaberi plan","Izaberi plan","Избери план","Csomag választása","Выбрать тариф"],
  ["1 month","1 Monat","1 miesiąc","1 місяць","1 mėnuo","1 ay","1 lună","1 mesiac","1 mjesec","1 mesec","1 месец","1 hónap","1 месяц"],
  ["You're on the Waitlist","Du stehst auf der Warteliste","Jesteś na liście oczekujących","Ви в списку очікування","Esate laukiančiųjų sąraše","Bekleme listesindesiniz","Ești pe lista de așteptare","Ste na čakacej listine","Na popisu ste čekanja","Na listi ste čekanja","Вие сте в списъка на чакащите","A várólistán vagy","Вы в списке ожидания"],
  ["Servers will open soon. As soon as the product launches, we will notify you and you will be able to activate your subscription.","Die Server werden bald freigeschaltet. Zum Start benachrichtigen wir dich, damit du dein Abonnement aktivieren kannst.","Serwery wkrótce będą dostępne. Powiadomimy Cię po uruchomieniu usługi, aby można było aktywować subskrypcję.","Сервери незабаром стануть доступними. Коли сервіс запуститься, ми повідомимо вас і ви зможете активувати підписку.","Serveriai netrukus taps pasiekiami. Paleidę paslaugą pranešime jums ir galėsite aktyvinti prenumeratą.","Sunucular yakında açılacak. Hizmet yayına girdiğinde sizi bilgilendireceğiz ve aboneliğinizi etkinleştirebileceksiniz.","Serverele vor fi disponibile în curând. Te vom anunța la lansare și vei putea activa abonamentul.","Servery budú čoskoro dostupné. Pri spustení služby vás upozorníme a budete si môcť aktivovať predplatné.","Poslužitelji će uskoro biti dostupni. Obavijestit ćemo vas kada usluga krene, pa ćete moći aktivirati pretplatu.","Serveri će uskoro biti dostupni. Obavestićemo vas kada usluga krene, pa ćete moći da aktivirate pretplatu.","Сървърите скоро ще бъдат достъпни. Ще ви уведомим при пускането на услугата и ще можете да активирате абонамента си.","A szerverek hamarosan elérhetők lesznek. A szolgáltatás indulásakor értesítünk, és aktiválhatod az előfizetésed.","Серверы скоро станут доступны. Когда сервис запустится, мы сообщим вам, и вы сможете активировать подписку."],
  ["Open Telegram Bot","Telegram-Bot öffnen","Otwórz bota w Telegramie","Відкрити бота в Telegram","Atidaryti „Telegram“ botą","Telegram botunu aç","Deschide botul Telegram","Otvoriť bota v Telegrame","Otvori bota u Telegramu","Otvori bota u Telegramu","Отвори бота в Telegram","Telegram-bot megnyitása","Открыть бота в Telegram"],
  ["Support Chat","Support-Chat","Czat z pomocą","Чат підтримки","Pagalbos pokalbis","Destek sohbeti","Chat de asistență","Chat podpory","Razgovor s podrškom","Razgovor s podrškom","Чат с поддръжката","Ügyfélszolgálati csevegés","Чат поддержки"]
];

const translations = new Map(rows.map(row => {
  if (row.length !== languages.length) throw new Error('Incomplete LuniVPN translation: ' + row[0]);
  return [row[0], Object.fromEntries(languages.map((language, index) => [language, row[index]]))];
}));

const aliases = {
  'Manage subscription': 'account.sub.heading',
  'Continue to payment': 'checkout.continue',
  'Selected plan': 'checkout.planLabel',
  Plan: 'checkout.planLabel',
  Plans: 'account.tabs.plans',
  Status: 'account.sub.status',
  Active: 'account.sub.statusActive',
  'Confirm password': 'auth.confirmPasswordLabel',
  'Create account': 'auth.registerTitle',
};

const aliasKeys = {
  'footer.terms': 'nav.terms',
  'footer.privacy': 'nav.privacy',
  'login.title': 'auth.loginTitle',
  'login.description': 'auth.loginLead',
  'create-account.title': 'auth.registerTitle',
  'create-account.description': 'auth.registerLead',
  'forgot-password.title': 'auth.forgotTitle',
  'forgot-password.description': 'auth.forgotLead',
};

module.exports = { translations, aliases, aliasKeys };
