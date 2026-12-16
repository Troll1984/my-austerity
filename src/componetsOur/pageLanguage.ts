import { currentLanguage } from './lang';  

const about = document.querySelector<HTMLElement>('.info-page-first') ?? document.querySelector<HTMLElement>('.info');
if (about) {
  const ukrainianHtml = about.innerHTML;
  const englishHtml = `
    <h2>🧘 What is austerity?</h2>
    <p> Askesis is a voluntary commitment you make to yourself to build self-discipline, develop healthy habits, and reach personal goals. For a set period, you consciously give up a habit or add a useful action to your life. The aim is to manage your actions, focus on what matters, and keep moving towards the result you want.</p>
    <h2>⚙️ How does it work?</h2>
    <ul class="list">
      <li><h4>Focus and discipline.</h4><p>You learn to choose your actions deliberately instead of following habits automatically. This helps you give more attention to your priorities.</p></li>
      <li><h4>Working with habits.</h4><p>Giving up unwanted behavior or regularly doing something useful can gradually change your daily habits.</p></li>
      <li><h4>A clear intention.</h4><p>Setting a goal gives your effort direction. You know why you are making the effort.</p></li>
      <li><h4>Results through action.</h4><p>Decide what you want to give up or which useful habit you want to build.</p></li>
    </ul>
    <h2>🪜 4 steps to a successful austerity</h2>
    <ul class="list2">
      <li><h4>Step 1. Choose an action.</h4><p>Decide what you want to give up or which useful habit you want to build.</p><h4>For example:</h4><ul><li>give up sweets;</li><li>limit social media use;</li><li>start exercising regularly;</li><li>read every day;</li><li>wake up earlier.</li></ul></li>
      <li><h4>Step 2. Set a duration.</h4><p>Choose how long you will stick to your decision. You could start with 7 or 14 days, then extend it to 21 or 30 days. Choose a period you can realistically manage.</p></li>
      <li><h4>Step 3. Set your intention.</h4><p>Decide what you want to give up or which useful habit you want to build.</p><h4>Think about the result.</h4><p>Define why you are starting this austerity.</p><h4>For example:</h4><ul><li>improve your fitness;</li><li>build self-discipline;</li><li>spend more time learning;</li><li>finish an important project;</li><li>improve your everyday life.</li></ul><p>Write down your goal so you remember why you started.</p></li>
      <li><h4>Step 4. Stick to your decision.</h4><p>Do your chosen action every day or follow the limit you set. Mark completed days on the calendar and track your progress. Use this time to take concrete steps towards your goal.</p></li>
    </ul>
    <h2>🛠️ What if you break your commitment?</h2>
    <p>Do not treat a mistake as total failure. Pause, consider what got in the way, and think about how to handle that situation next time. If you set clear rules, assess the outcome against those rules. Be honest with yourself, but do not use one setback as a reason to give up. The process can help you understand your habits and learn to guide your behavior.</p>
    <h2>🌱 How can you tell whether it helped?</h2>
    <p>After you finish, ask yourself:</p>
    <ul><li>Was I able to stick to my decision?</li><li>What was the hardest part?</li><li>What changes did I notice in my behavior?</li><li>What did I learn during this period?</li><li>What would I like to keep doing?</li></ul>
    <p>Your result is not only reaching your original goal, but also what you learned along the way.</p>
    <h2>✨ Your journey starts today</h2>
    <p>You do not have to change your whole life in one day. Choose one action, set a goal, and start with a manageable step.</p>
    <p>Austerity is not punishment or a fight against yourself. It is a deliberate choice to make changes you want to see in your life.</p>`;
  const dutchHtml = `
    <h2>🧘 Wat is askesis?</h2>
    <p>Askesis is een vrijwillige belofte aan jezelf om zelfdiscipline op te bouwen, gezonde gewoonten te ontwikkelen en persoonlijke doelen te bereiken. Gedurende een bepaalde periode stop je bewust met een gewoonte of voeg je een nuttige handeling toe aan je leven. Zo leer je je gedrag te sturen, je te richten op wat belangrijk is en stap voor stap je doel te bereiken.</p>
    <h2>⚙️ Hoe werkt het?</h2>
    <ul class="list">
      <li><h4>Focus en discipline.</h4><p>Je leert bewust te kiezen wat je doet, in plaats van automatisch je gewoonten te volgen. Zo geef je meer aandacht aan je prioriteiten.</p></li>
      <li><h4>Werken aan gewoonten.</h4><p>Ongewenst gedrag opgeven of regelmatig iets nuttigs doen, kan je dagelijkse gewoonten geleidelijk veranderen.</p></li>
      <li><h4>Een duidelijke intentie.</h4><p>Een doel geeft je inspanningen richting. Je weet waarvoor je het doet.</p></li>
      <li><h4>Resultaat door actie.</h4><p>Bepaal waarmee je wilt stoppen of welke nuttige gewoonte je wilt ontwikkelen.</p></li>
    </ul>
    <h2>🪜 4 stappen naar een succesvolle askesis</h2>
    <ul class="list2">
      <li><h4>Stap 1. Kies een actie.</h4><p>Bepaal waarmee je wilt stoppen of welke nuttige gewoonte je wilt ontwikkelen.</p><h4>Bijvoorbeeld:</h4><ul><li>geen snoep meer eten;</li><li>minder sociale media gebruiken;</li><li>regelmatig gaan sporten;</li><li>elke dag lezen;</li><li>vroeger opstaan.</li></ul></li>
      <li><h4>Stap 2. Bepaal de duur.</h4><p>Kies hoelang je je aan je besluit wilt houden. Begin bijvoorbeeld met 7 of 14 dagen en verleng dit later naar 21 of 30 dagen. Kies een periode die haalbaar is.</p></li>
      <li><h4>Stap 3. Formuleer je intentie.</h4><p>Bepaal waarmee je wilt stoppen of welke nuttige gewoonte je wilt ontwikkelen.</p><h4>Denk na over het resultaat.</h4><p>Bepaal waarom je met deze askesis begint.</p><h4>Bijvoorbeeld:</h4><ul><li>je conditie verbeteren;</li><li>zelfdiscipline ontwikkelen;</li><li>meer tijd aan leren besteden;</li><li>een belangrijk project afronden;</li><li>je dagelijks leven verbeteren.</li></ul><p>Schrijf je doel op, zodat je onthoudt waarom je bent begonnen.</p></li>
      <li><h4>Stap 4. Houd je aan je besluit.</h4><p>Voer je gekozen actie dagelijks uit of houd je aan de afgesproken beperking. Markeer voltooide dagen in de kalender en volg je voortgang. Gebruik deze tijd om concrete stappen naar je doel te zetten.</p></li>
    </ul>
    <h2>🛠️ Wat als je je afspraak niet nakomt?</h2>
    <p>Zie een fout niet als een totale mislukking. Sta stil bij wat je tegenhield en bedenk hoe je die situatie de volgende keer kunt aanpakken. Beoordeel het resultaat aan de hand van de regels die je zelf hebt opgesteld. Wees eerlijk tegen jezelf, maar geef niet op door één tegenslag. Zo leer je je gewoonten beter begrijpen en je gedrag sturen.</p>
    <h2>🌱 Hoe weet je of het heeft geholpen?</h2>
    <p>Stel jezelf na afloop deze vragen:</p>
    <ul><li>Kon ik me aan mijn besluit houden?</li><li>Wat was het moeilijkst?</li><li>Welke veranderingen merkte ik in mijn gedrag?</li><li>Wat heb ik in deze periode geleerd?</li><li>Wat wil ik blijven doen?</li></ul>
    <p>Je resultaat is niet alleen het behalen van je oorspronkelijke doel, maar ook wat je onderweg hebt geleerd.</p>
    <h2>✨ Je begint vandaag</h2>
    <p>Je hoeft niet je hele leven in één dag te veranderen. Kies één actie, stel een doel en begin met een haalbare stap.</p>
    <p>Askesis is geen straf en geen strijd met jezelf. Het is een bewuste keuze voor de veranderingen die je in je leven wilt zien.</p>`;

  function applyAboutLanguage(): void {
    about!.innerHTML = currentLanguage === 'uk' ? ukrainianHtml : currentLanguage === 'nl' ? dutchHtml : englishHtml;
  }

  applyAboutLanguage();
  window.addEventListener('languageChanged', applyAboutLanguage);
}



const politic = document.querySelector<HTMLElement>('.politic');
if (politic) {
     const ukrainianHtml = politic.innerHTML;
      const englishHtml = `<div>
      <div class="button"><button class="button-arrow-right"><i class="fa-solid fa-right-long"></i></button></div>  
      <div class="pol-info">
        <h1>Privacy Policy</h1>
        <h2>"Askeza"</h2>
        <p>Last updated: 08.11.2026</p>
      </div>

    <ul class="listGen">
      <li><h3>General Provisions</h3>
        <p>"Askeza" - is an application for creating, planning, and tracking personal askesis, habits, and goals.
          We respect users' privacy and strive to ensure the proper protection of their personal data.
          By using Askeza, you agree to the terms of this Privacy Policy.</p>
      </li>

      <li><h3>What Data We Collect</h3>
        <p>The following data may be used to operate the application:</p>
        <ul class="listUsualy">
          <li>email address required for registration and authentication;</li>
          <li>information about created askesis;</li>
          <li>duration of askesis and expected results;</li>
          <li>records of completed days and user progress;</li>
          <li>technical information required for the application to function.</li>
        </ul>
      </li>

      <li><h3>Data Storage and Protection</h3>
        <p>The Supabase platform is used to store data and provide authentication.
          AES-256-GCM encryption is used to provide additional protection for askesis data.
          Encryption and decryption are performed automatically when the relevant data is saved and retrieved.
          We take technical measures to protect information against unauthorized access, loss, or disclosure.</p>
      </li>

      <li><h3>Use of Data</h3>
        <p>The collected information is used exclusively for:</p>
        <ul class="listUsualy">
          <li>providing the application's core features;</li>
          <li>storing and displaying personal askesis;</li>
          <li>user authentication;</li>
          <li>ensuring the security and stability of the service.</li>
        </ul>
      </li>

      <li><h3>Sharing Data with Third Parties</h3>
        <p>Data may be processed by third-party technical services that support the operation of the application, including Supabase and Vercel.
          We do not sell users' personal data.</p>
      </li>

      <li><h3>User Rights</h3>
        <p>Users have the right to:</p>
        <ul class="listUsualy">
          <li>request information about their data;</li>
          <li>request correction of inaccurate information;</li>
          <li>request the deletion of their data;</li>
          <li>stop using the application.</li>
        </ul>
      </li>

      <li><h3>Changes to This Policy</h3>
        <p>We reserve the right to update this Privacy Policy. The current version is always available on this page.</p>
      </li>
    </ul>
          </div>`;
      const dutchHtml =  `<div>
      <div class="button"><button class="button-arrow-right"><i class="fa-solid fa-right-long"></i></button></div>  
      <div class="pol-info">
        <h1>Privacybeleid</h1>
        <h2>"Askeza"</h2>
        <p>Laatst bijgewerkt: 08.11.2026</p>
      </div>

<ul class="listGen">
  <li><h3>Algemene bepalingen</h3>
    <p>"Askeza" - is een applicatie voor het creëren, plannen en bijhouden van persoonlijke askese, gewoonten en doelen.
      Wij respecteren de privacy van onze gebruikers en streven ernaar hun persoonsgegevens goed te beschermen.
      Door Askeza te gebruiken, gaat u akkoord met de bepalingen van dit privacybeleid.</p>
  </li>

  <li><h3>Welke gegevens verzamelen wij?</h3>
    <p>Voor het functioneren van de applicatie kunnen de volgende gegevens worden gebruikt:</p>
    <ul class="listUsualy">
      <li>e-mailadres dat nodig is voor registratie en authenticatie;</li>
      <li>informatie over aangemaakte askese;</li>
      <li>de duur van askese en de verwachte resultaten;</li>
      <li>registraties van voltooide dagen en de voortgang van de gebruiker;</li>
      <li>technische informatie die nodig is voor het functioneren van de applicatie.</li>
    </ul>
  </li>

  <li><h3>Gegevensopslag en -beveiliging</h3>
    <p>Het Supabase-platform wordt gebruikt voor gegevensopslag en gebruikersauthenticatie.
      Voor extra bescherming van askesegegevens wordt AES-256-GCM-versleuteling toegepast.
      Het versleutelen en ontsleutelen gebeurt automatisch bij het opslaan en ophalen van de betreffende gegevens.
      Wij nemen technische maatregelen om informatie te beschermen tegen ongeoorloofde toegang, verlies of openbaarmaking.</p>
  </li>

  <li><h3>Gebruik van gegevens</h3>
    <p>De verzamelde informatie wordt uitsluitend gebruikt voor:</p>
    <ul class="listUsualy">
      <li>het aanbieden van de belangrijkste functies van de applicatie;</li>
      <li>het opslaan en weergeven van persoonlijke askese;</li>
      <li>gebruikersauthenticatie;</li>
      <li>het waarborgen van de veiligheid en stabiliteit van de dienst.</li>
    </ul>
  </li>

  <li><h3>Gegevens delen met derden</h3>
    <p>Gegevens kunnen worden verwerkt door externe technische diensten die nodig zijn voor het functioneren van de applicatie, waaronder Supabase en Vercel.
      Wij verkopen geen persoonsgegevens van gebruikers.</p>
  </li>

  <li><h3>Rechten van gebruikers</h3>
    <p>Gebruikers hebben het recht om:</p>
    <ul class="listUsualy">
      <li>informatie over hun gegevens op te vragen;</li>
      <li>correctie van onjuiste informatie te verzoeken;</li>
      <li>verwijdering van hun gegevens te verzoeken;</li>
      <li>te stoppen met het gebruik van de applicatie.</li>
    </ul>
  </li>

  <li><h3>Wijzigingen in dit privacybeleid</h3>
    <p>Wij behouden ons het recht voor om dit privacybeleid bij te werken. De actuele versie is altijd beschikbaar op deze pagina.</p>
  </li>
</ul>
      </div>`;

      function applyAboutLanguage(): void {
          politic!.innerHTML = currentLanguage === 'uk' ? ukrainianHtml : currentLanguage === 'nl' ? dutchHtml : englishHtml;
        }
      
        applyAboutLanguage();
        window.addEventListener('languageChanged', applyAboutLanguage);
      }


const condit = document.querySelector<HTMLElement>('.condit');
if ( condit) {
     const ukrainianHtml =  condit.innerHTML;

      const englishHtml = `<div>
       <div class="button"><button class="button-arrow-left"><i class="fa-solid fa-left-long"></i></button></div> 
      <h1>📜 Terms of Use</h1>
<ul>
  <li><h3>🎯 Purpose of the Application</h3>
    <p>Askeza is designed for personal use to develop self-discipline, build healthy habits, maintain personal commitments, and track individual progress.</p>
  </li>
  <li><h3>👤 Registration and Account</h3>
    <p>Registration may be required to use certain features of the application.
    Users agree to provide accurate information and take responsibility for the security of their accounts.</p>
  </li>
  <li><h3>💡 User Responsibility</h3>
    <p>Users independently define their goals, create askesis, and make decisions regarding their completion.
    Askeza is a personal organization and self-discipline tool and does not guarantee specific results.</p>
  </li>
  <li><h3>📋 Rules of Use</h3>
    <p>When using the application, users are prohibited from:</p>
    <ul class="listUsualy">
      <li>using the service in violation of applicable laws;</li>
      <li>attempting to gain unauthorized access to other users' data;</li>
      <li>interfering with the operation of the application's backend or infrastructure;</li>
      <li>using the application for harmful or illegal activities.</li>
    </ul>
  </li>
  <li><h3>🛠️ Service Availability</h3>
    <p>We strive to ensure the stable operation of Askeza but do not guarantee uninterrupted service availability.
    The application may be temporarily unavailable due to maintenance, updates, or technical circumstances beyond our control.</p>
  </li>
  <li><h3>📚 Intellectual Property</h3>
    <p>The name, design, interface, source code, and other elements of Askeza are the intellectual property of their respective rights holders.
    Copying, distributing, or using the application's materials without proper authorization is prohibited, except where permitted by law.</p>
  </li>
  <li><h3>✅ Acceptance of Terms</h3>
    <p>By using Askeza, users confirm that they have read and agree to this Privacy Policy and the Terms of Use.</p>
  </li>
</ul>
      </div>`;

      const dutchHtml =  `<div>
     <div class="button"><button class="button-arrow-left"><i class="fa-solid fa-left-long"></i></button></div>
        <h1>📜 Gebruiksvoorwaarden</h1>
<ul>
  <li><h3>🎯 Doel van de applicatie</h3>
    <p>Askeza is bedoeld voor persoonlijk gebruik om zelfdiscipline te ontwikkelen, goede gewoonten op te bouwen, persoonlijke verplichtingen na te komen en de eigen voortgang bij te houden.</p>
  </li>
  <li><h3>👤 Registratie en account</h3>
    <p>Voor het gebruik van bepaalde functies van de applicatie kan registratie vereist zijn.
    De gebruiker verplicht zich om juiste informatie te verstrekken en zorgvuldig om te gaan met de beveiliging van zijn of haar account.</p>
  </li>
  <li><h3>💡 Verantwoordelijkheid van de gebruiker</h3>
    <p>De gebruiker bepaalt zelfstandig zijn of haar doelen, stelt askeses op en neemt beslissingen over de uitvoering ervan.
    Askeza is een hulpmiddel voor persoonlijke organisatie en zelfdiscipline en garandeert geen specifieke resultaten.</p>
  </li>
  <li><h3>📋 Gebruiksregels</h3>
    <p>Bij het gebruik van de applicatie is het verboden om:</p>
    <ul class="listUsualy">
      <li>de dienst te gebruiken in strijd met de geldende wetgeving;</li>
      <li>te proberen ongeoorloofde toegang te krijgen tot gegevens van andere gebruikers;</li>
      <li>de werking van de serveromgeving of infrastructuur van de applicatie te verstoren;</li>
      <li>de applicatie te gebruiken voor schadelijke of illegale activiteiten.</li>
    </ul>
  </li>
  <li><h3>🛠️ Beschikbaarheid van de dienst</h3>
    <p>We streven ernaar Askeza stabiel te laten functioneren, maar garanderen geen ononderbroken beschikbaarheid van de dienst.
    De werking van de applicatie kan tijdelijk worden beperkt door onderhoud, updates of technische omstandigheden buiten onze controle.</p>
  </li>
  <li><h3>📚 Intellectueel eigendom</h3>
    <p>De naam, het ontwerp, de interface, de broncode en andere onderdelen van Askeza zijn intellectueel eigendom van hun respectieve rechthebbenden.
    Het kopiëren, verspreiden of gebruiken van materiaal uit de applicatie zonder de juiste toestemming is verboden, behalve wanneer dit wettelijk is toegestaan.</p>
  </li>
  <li><h3>✅ Acceptatie van de voorwaarden</h3>
    <p>Door Askeza te gebruiken, bevestigt de gebruiker dat hij of zij dit privacybeleid en deze gebruiksvoorwaarden heeft gelezen en ermee akkoord gaat.</p>
  </li>
</ul>
      </div>`

       function applyAboutLanguage(): void {
          condit!.innerHTML = currentLanguage === 'uk' ? ukrainianHtml : currentLanguage === 'nl' ? dutchHtml : englishHtml;
        }
      
        applyAboutLanguage();
        window.addEventListener('languageChanged', applyAboutLanguage)

     }

const infoBlock = document.querySelector<HTMLElement>('.info-block');
if(infoBlock) {
  const ukrainianHtml = infoBlock.innerHTML;

  const englishHtml = `<div>
  <div class="back"><i class="fa-solid fa-xmark"></i></div>
    <h2>ℹ️ About My Askesa</h2>
    <p>Askeza is an independent project created by one person with the desire to make something useful for others.
    This app is the result of personal effort, learning, ideas, and a strong desire to develop a product that helps people 
    improve themselves, build healthy habits, and achieve their goals.
    The project is constantly evolving, with many new features and improvements still to come.</p>   
     <h2 data-translate="Develop" >👨‍💻 Askeza Developer</h2>                      
                            <div class="contact-info">
                                <div class="email">   
                                  <i class="fa-solid fa-envelope"></i>                     
                                  <a href="mailto:supportmyaskesa@gmail.com">supportmyaskesa@gmail.com</a>
                                </div>                               
                                <div class="social">
                                  <a href="https://www.facebook.com/profile.php?id=61577106395255&locale=ua" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-facebook-f" style="color: rgb(12, 53, 205);"></i></a>
                                  <a href="https://www.linkedin.com/in/alexey-ortman-2ab80a433/" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-square-linkedin fa-lg" ></i> </a>
                                                        
                                  <a href="viber://chat?number=%2B380955829426"><i class="fa-brands fa-viber fa-lg" style="color: rgb(12, 53, 205);"></i></a>                          
                                  <a href="https://wa.me/380955829426?text=Hello!" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" style="color: rgb(5, 153, 49);"></i></a>
                                </div>                
                            </div>     
  </div>`;

  const dutchHtml = `<div>
  <div class="back"><i class="fa-solid fa-xmark"></i></div>
    <h2>ℹ️ Over My Askesa</h2>
    <p>Askeza is een onafhankelijk project dat door één persoon is opgezet met de wens om iets nuttigs voor anderen te creëren.
    Deze app is het resultaat van eigen inspanningen, leerervaringen, ideeën en een grote motivatie om een product te ontwikkelen dat 
    mensen helpt zichzelf te verbeteren, goede gewoontes aan te leren en hun doelen te bereiken.
    Het project blijft zich ontwikkelen en er staan nog veel nieuwe functies en verbeteringen op de planning.</p>
     <h2 data-translate="Develop" >👨‍💻 Ontwikkelaar Askeza</h2>                      
                            <div class="contact-info">
                                <div class="email">   
                                  <i class="fa-solid fa-envelope"></i>                     
                                  <a href="mailto:supportmyaskesa@gmail.com">supportmyaskesa@gmail.com</a>
                                </div>                               
                                <div class="social">
                                  <a href="https://www.facebook.com/profile.php?id=61577106395255&locale=ua" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-facebook-f" style="color: rgb(12, 53, 205);"></i></a>
                                  <a href="https://www.linkedin.com/in/alexey-ortman-2ab80a433/" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-square-linkedin fa-lg" ></i> </a>
                                                        
                                  <a href="viber://chat?number=%2B380955829426"><i class="fa-brands fa-viber fa-lg" style="color: rgb(12, 53, 205);"></i></a>                          
                                  <a href="https://wa.me/380955829426?text=Hello!" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" style="color: rgb(5, 153, 49);"></i></a>
                                </div>                
                            </div>
   
  </div>`;

  function applyAboutLanguage(): void {
          infoBlock!.innerHTML = currentLanguage === 'uk' ? ukrainianHtml : currentLanguage === 'nl' ? dutchHtml : englishHtml;
        }
      
        applyAboutLanguage();
        window.addEventListener('languageChanged', applyAboutLanguage)
}



const donatBlock = document.querySelector<HTMLElement>('.donat-block');

if(donatBlock) {
  const ukrainianHtml = donatBlock.innerHTML;

   const englishHtml = `<div>
   <div class="back"><i class="fa-solid fa-xmark"></i></div> 
  <h2>💖 Support the Project</h2>
    <p>If you enjoy using Askeza and would like to help it grow, you can support the project with a voluntary contribution.
    Every contribution is motivation to keep working, introduce new features, and make the app even better.
    Thank you for being part of Askeza! ❤️</p>
        <div class="donat">
          <a href="https://send.monobank.ua/jar/ABHtdrHpUN" target="_blank" rel="noopener noreferrer" class="support-btn"><i class="fa-solid fa-mug-saucer"></i> Support via Monobank ❤️</a>
          <a href="https://donatello.to/Developer-Apps" target="_blank" rel="noopener noreferrer" class="support-btn"><i class="fa-solid fa-mug-hot"></i> Support via Donatello ❤️</a>  
        </div>          
  </div>`;

  const dutchHtml = `<div>
  <div class="back"><i class="fa-solid fa-xmark"></i></div> 
  <h2>💖 Steun het project</h2>
    <p>Als je Askeza leuk vindt en wilt helpen bij de verdere ontwikkeling, kun je het project steunen met een vrijwillige bijdrage.
    Elke bijdrage is een motivatie om door te gaan, nieuwe functies toe te voegen en de app nog beter te maken.
    Bedankt dat je deel uitmaakt van Askeza! ❤️</p>
        <div class="donat">
            <a href="https://send.monobank.ua/jar/ABHtdrHpUN" target="_blank" rel="noopener noreferrer" class="support-btn"><i class="fa-solid fa-mug-saucer"></i> Steun via Monobank ❤️</a>
            <a href="https://donatello.to/Developer-Apps" target="_blank" rel="noopener noreferrer" class="support-btn"><i class="fa-solid fa-mug-hot"></i> Steun via Donatello ❤️</a>  
        </div>        
   
  </div>`;

  function applyAboutLanguage(): void {
          donatBlock!.innerHTML = currentLanguage === 'uk' ? ukrainianHtml : currentLanguage === 'nl' ? dutchHtml : englishHtml;
        }
      
        applyAboutLanguage();
        window.addEventListener('languageChanged', applyAboutLanguage)
}






const comments = document.querySelector<HTMLElement>('.comments');
if(comments) {
   const ukrainianHtml = comments.innerHTML;

   const englishHtml = `<div>
    <div class="back"><i class="fa-solid fa-xmark"></i></div>
    <h2>💡 Your Opinion Matters!</h2>
      <p>Askeza is constantly evolving, and your feedback is very important to me.
      I would be happy to hear your reviews, suggestions, recommendations, and ideas for improving the app in the comments.
      Perhaps your suggestion will become the next useful feature of Askeza!
      Thank you for helping make this project better! ❤️</p>

      <form id="form-comments">
          <h3>💬 Comments (<span id="counter">0</span>)</h3>         
          <label for="comment-text">📝 Your comment</label>
          <textarea id="comment-text" name="comment" maxlength="1000" rows="4" required></textarea>
          <button type="submit">📨 Submit</button>
      </form>
       <div class="show-comments"> </div> 
   </div>`

   const dutchHtml = `<div>
    <div class="back"><i class="fa-solid fa-xmark"></i></div>   
    <h2>💡 Jouw mening is belangrijk!</h2>
      <p>Askeza blijft zich voortdurend ontwikkelen en jouw mening is voor mij erg belangrijk.
      Ik ontvang graag je feedback, wensen, aanbevelingen en ideeën om de app te verbeteren.
      Misschien wordt jouw suggestie wel de volgende handige functie van Askeza!
      Bedankt dat je helpt om dit project beter te maken! ❤️</p>

    <form id="form-comments">
        <h3>💬 Reacties (<span id="counter">0</span>)</h3>        
        <label for="comment-text">📝 Je reactie</label>
        <textarea id="comment-text" name="comment" maxlength="1000" rows="4" required></textarea>
        <button type="submit">📨 Verzenden</button>
    </form>
    <div class="show-comments"></div> 
   </div>`

    function applyAboutLanguage(): void {
          comments!.innerHTML = currentLanguage === 'uk' ? ukrainianHtml : currentLanguage === 'nl' ? dutchHtml : englishHtml;
        }
      
        applyAboutLanguage();
        window.addEventListener('languageChanged', applyAboutLanguage)
}


const infoPageSecond = document.querySelector<HTMLElement>('.info-page-second');
if(infoPageSecond) {
   const ukrainianHtml = infoPageSecond.innerHTML;
    
    const englishHtml = `<div>
       <h2>✨ Asceticism in the Esoteric and Spiritual Sense</h2>
<p>In the esoteric and spiritual sense, asceticism is the voluntary practice of self-restraint in certain areas of life for the sake of inner growth, purification of consciousness, and achieving a specific goal.</p>

<h2>🔮 What Does Asceticism Mean in Esotericism?</h2>
<p>Asceticism is considered a way to:</p>
<ul class="info-list">
  <li><strong>Direct energy</strong> — give up familiar pleasures to focus your energy on what you wish to achieve.</li>
  <li><strong>Purify consciousness</strong> — free yourself from dependencies, negative thoughts, and destructive habits.</li>
  <li><strong>Develop willpower</strong> — learn to control your desires rather than become controlled by them.</li>
  <li><strong>Change your inner state</strong> — develop mindfulness, discipline, and concentration.</li>
  <li><strong>Fulfil an intention</strong> — use a period of self-restraint to work towards a specific goal.</li>
</ul>

<h2>⚡ Asceticism and the Energy of Intention</h2>
<p>In some esoteric teachings, there is a belief that practising asceticism accumulates a special kind of energy that a person can direct towards fulfilling their intention.</p>
<p>For example:</p>
<ol class="info-list">
  <li>A person gives up sweets for 30 days.</li>
  <li>Every day, they keep the promise they made to themselves.</li>
  <li>They direct their freed-up attention and energy towards a specific goal.</li>
  <li>At the end of the period, they symbolically dedicate the result to their goal or desire.</li>
</ol>

<h2>🧘 Examples of Ascetic Practices</h2>
<ul class="info-list">
  <li>Giving up alcohol.</li>
  <li>Giving up sugar.</li>
  <li>Daily meditation.</li>
  <li>Daily walks.</li>
  <li>Avoiding social media.</li>
  <li>Daily reading and learning.</li>
  <li>Practising gratitude.</li>
  <li>Managing negative thoughts.</li>
</ul>

<h2>💡 The Main Difference</h2>
<p>In the conventional sense, asceticism is about self-discipline and self-restraint.</p>
<p>In the esoteric sense, it is also a spiritual practice in which voluntary self-restraint is associated with the transformation of inner energy and the manifestation of intention.</p>
<p><strong>Important:</strong> The belief that asceticism can energetically fulfil desires belongs to esoteric beliefs and has no scientific evidence. However, developing discipline, mindfulness, and willpower is entirely achievable.</p>
    </div>`;


    const dutchHtml = `<div>
    <h2>✨ Ascese in esoterische en spirituele zin</h2>
<p>In esoterische en spirituele zin is ascese het vrijwillig beperken van jezelf op bepaalde gebieden van het leven, met als doel innerlijke groei, bewustzijnszuivering en het bereiken van een bepaald doel.</p>

<h2>🔮 Wat betekent ascese binnen de esoterie?</h2>
<p>Ascese wordt beschouwd als een manier om:</p>
<ul class="info-list">
  <li><strong>Energie te richten</strong> — afstand te doen van vertrouwde genoegens om je energie te concentreren op wat je wilt bereiken.</li>
  <li><strong>Het bewustzijn te zuiveren</strong> — jezelf te bevrijden van afhankelijkheden, negatieve gedachten en destructieve gewoonten.</li>
  <li><strong>Wilskracht te ontwikkelen</strong> — leren je verlangens te beheersen in plaats van erdoor beheerst te worden.</li>
  <li><strong>Je innerlijke toestand te veranderen</strong> — bewustzijn, discipline en concentratie te ontwikkelen.</li>
  <li><strong>Een intentie te verwezenlijken</strong> — een periode van zelfbeperking gebruiken om aan een specifiek doel te werken.</li>
</ul>

<h2>⚡ Ascese en de energie van intentie</h2>
<p>In sommige esoterische leerstellingen bestaat het geloof dat het beoefenen van ascese een bijzondere energie opbouwt, die iemand kan richten op het verwezenlijken van zijn of haar intentie.</p>
<p>Bijvoorbeeld:</p>
<ol class="info-list">
  <li>Iemand stopt gedurende 30 dagen met het eten van zoetigheid.</li>
  <li>Elke dag houdt die persoon zich aan de belofte die hij of zij zichzelf heeft gedaan.</li>
  <li>De vrijgekomen aandacht en energie worden gericht op een specifiek doel.</li>
  <li>Aan het einde van deze periode wordt het resultaat symbolisch opgedragen aan het doel of de wens.</li>
</ol>

<h2>🧘 Voorbeelden van ascese</h2>
<ul class="info-list">
  <li>Afzien van alcohol.</li>
  <li>Afzien van suiker.</li>
  <li>Dagelijks mediteren.</li>
  <li>Dagelijkse wandelingen maken.</li>
  <li>Afzien van sociale media.</li>
  <li>Dagelijks lezen en leren.</li>
  <li>Dankbaarheid beoefenen.</li>
  <li>Negatieve gedachten beheersen.</li>
</ul>

<h2>💡 Het belangrijkste verschil</h2>
<p>In de gebruikelijke betekenis is ascese zelfdiscipline en zelfbeperking.</p>
<p>In esoterische zin is het ook een spirituele praktijk waarbij vrijwillige zelfbeperking wordt verbonden met de transformatie van innerlijke energie en het verwezenlijken van een intentie.</p>
<p><strong>Belangrijk:</strong> Het idee dat ascese wensen energetisch kan laten uitkomen, behoort tot esoterische overtuigingen en is niet wetenschappelijk bewezen. Het ontwikkelen van discipline, bewustzijn en wilskracht is daarentegen wel degelijk mogelijk.</p>
     </div>`;
  function applyAboutLanguage(): void {
          infoPageSecond!.innerHTML = currentLanguage === 'uk' ? ukrainianHtml : currentLanguage === 'nl' ? dutchHtml : englishHtml;
        }
      
        applyAboutLanguage();
        window.addEventListener('languageChanged', applyAboutLanguage)

}

 
