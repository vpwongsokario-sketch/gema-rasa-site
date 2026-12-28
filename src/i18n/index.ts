/**
 * Meertaligheid: Nederlands (standaard), Engels en Indonesisch.
 *
 * Nederlands staat op de gewone paden (/leden), de andere talen krijgen een
 * voorvoegsel (/en/leden, /id/leden). Ontbreekt een vertaling, dan valt de
 * tekst automatisch terug op het Nederlands — de site blijft dus altijd heel.
 */

export const talen = ['nl', 'en', 'id'] as const;
export type Taal = (typeof talen)[number];

export const taalNamen: Record<Taal, string> = {
  nl: 'Nederlands',
  en: 'English',
  id: 'Bahasa Indonesia',
};

/** Genereert de routes voor alle drie de talen; Nederlands zonder voorvoegsel. */
export function taalPaden() {
  return talen.map((taal) => ({
    params: { lang: taal === 'nl' ? undefined : taal },
    props: { taal },
  }));
}

/** Bouwt een pad in de juiste taal: pad('en', '/leden') -> '/en/leden' */
export function pad(taal: Taal, doelPad: string): string {
  const schoon = doelPad.startsWith('/') ? doelPad : `/${doelPad}`;
  const basis = taal === 'nl' ? schoon : (schoon === '/' ? `/${taal}` : `/${taal}${schoon}`);
  return metSlash(basis);
}

/**
 * Zorgt dat een adres op een schuine streep eindigt.
 *
 * De site wordt als mappen gebouwd, dus het echte adres van een pagina is
 * /wat-is-gamelan/ met streep. Schreven we de link zonder, dan stuurde
 * Cloudflare de bezoeker eerst door naar de versie mét -- bij elke klik een
 * extra heen-en-weer. Google loopt die omleidingen ook allemaal af, en dat
 * gaat af van de tijd die hij aan de site besteedt.
 *
 * Een adres dat al een streep heeft blijft zoals het is, zodat //
 * nooit kan ontstaan.
 */
function metSlash(adres: string): string {
  return adres.endsWith('/') ? adres : `${adres}/`;
}

/**
 * Hetzelfde als pad(), maar voor adressen die uit het bewerk-dashboard komen.
 *
 * Daar kan iemand net zo goed een adres van een andere site invullen. Dat
 * mag niet door de taal- en streepmolen: https://... zou dan /en/https://...
 * worden. Ook een mailadres of telefoonnummer blijft zoals het is.
 */
export function knopPad(taal: Taal, adres?: string | null): string {
  const a = (adres ?? '').trim();
  if (!a) return pad(taal, '/');
  if (/^(https?:|mailto:|tel:|#)/i.test(a)) return a;
  if (!a.startsWith('/')) return a;
  return pad(taal, a);
}

type Woordenboek = Record<string, string>;

const nl: Woordenboek = {
  // navigatie
  'nav.stichting': 'De Stichting',
  'nav.leden': 'De Leden',
  'nav.gamelan': 'De Gamelangroep',
  'nav.vrienden': 'De Vrienden van',
  'nav.contact': 'Contact',
  'nav.steun': 'Steun',
  'nav.home': 'Home',
  'nav.nieuws': 'Nieuws',
  'nav.agenda': 'Agenda',
  'nav.festival': 'Echo\u2019s van Java',
  'nav.wayang': 'Gema Wayang',
  'nav.batik': 'Gema Batik',
  'wayang.kicker': 'Wayang kulit en gamelan voor alle leeftijden',
  'wayang.titel': 'Gema Wayang',
  'wayang.motto': 'Maak je eigen wayangpop',
  'wayang.tekst': 'Kinder-dalangs spelen wayang kulit met gamelan. Daarna maak je zelf een wayangpop en speel je mee achter het scherm.',
  'wayang.datum': 'Zaterdag 27 februari 2027',
  'wayang.tijd': '13.00 \u2013 16.30 uur',
  'wayang.plaats': 'Museum Sophiahof, Den Haag',
  'wayang.prijs': 'Meedoen vanaf \u20ac 15 \u00b7 kijken \u20ac 7,50',
  'wayang.knop': 'Programma en kaarten',
  'wayang.fotoAlt': 'Wayang kulit: de schaduwen van een gunungan en een olifant op het scherm',
  'batik.kicker': 'Een middag van Echo\u2019s van Java',
  'batik.goud': 'Gema',
  'batik.wit': 'Batik',
  'batik.motto': 'Voel de echo van batik',
  'batik.tekst': 'Leer batik kennen, maak er zelf een, en zie hem gedragen worden: workshops, talks, een modeshow van Mooch Island Wear, gamelan en een batikmarkt.',
  'batik.datum': 'Zondag 14 maart 2027',
  'batik.tijd': '12.00 \u2013 18.00 uur',
  'batik.plaats': 'Museum Sophiahof, Den Haag',
  'batik.prijs': '\u20ac 7,50 \u00b7 workshops inbegrepen',
  'batik.knop': 'Programma en tickets',
  'batik.fotoAlt': 'Dani van Mooch Island Wear in haar atelier, in een batik blouse',
  'nav.nieuwsbrief': 'Nieuwsbrief',
  'home.aanbodKicker': 'Van ons',
  'home.aanbodTitel': 'Mee naar huis',
  'home.aanbodTekst': 'Een kalender, een magazine, een woordenboek en een reis. Alles wat we maken komt uit dezelfde bron, en wat het opbrengt gaat terug naar het doorgeven van de Javaanse cultuur.',
  'home.aanbodBekijk': 'Bekijken →',
  'home.vraagKicker': 'Veelgestelde vragen',
  'home.vraagTitel': 'Wat mensen ons vragen',
  'vraag.wieV': 'Wat doet Stichting Gema Rasa?',
  'vraag.wieA': 'We houden de Javaanse cultuur levend in Nederland: een gamelanorkest, een dansgroep, theaterproducties, workshops en lessen, het magazine Suwara Jawa en het festival Echo\u2019s van Java. We treden op bij festivals, musea, scholen en herdenkingen, en we geven de traditie door aan een volgende generatie.',
  'vraag.boekenV': 'Kan ik jullie boeken voor een optreden of workshop?',
  'vraag.boekenA': 'Ja. Op de <a href="/menukaart/">culturele menukaart</a> staat wat we aanbieden: van een ceremoni\u00eble opening met gamelan van een kwartier tot een dagprogramma van tweeënhalf uur, plus lezingen, workshops en dansoptredens. Vertel ons via <a href="/contact/">contact</a> wat voor gelegenheid het is, dan denken we mee.',
  'vraag.kostenV': 'Wat kost een optreden?',
  'vraag.kostenA': 'Dat hangt af van wat je kiest. Een verhaal of lezing van 30 tot 45 minuten is \u20ac 440. Een ceremoni\u00eble opening met live gamelan begint bij \u20ac 800. Een compleet programma van tweeënhalf uur ligt tussen \u20ac 1.100 en \u20ac 1.430. Alle bedragen en wat erbij hoort staan op de <a href="/menukaart/">menukaart</a>.',
  'vraag.standV': 'Kan ik standhouder worden op Echo\u2019s van Java?',
  'vraag.standA': 'Ja, we zoeken ze. Kook je, maak je iets met je handen, of vertegenwoordig je een organisatie die hier thuishoort? Voor de editie van 19 juni 2027 zoeken we keukens, makers en organisaties. Meld je aan via <a href="https://echosvanjava.nl/standhouders/" target="_blank" rel="noopener">echosvanjava.nl/standhouders</a> of mail naar info@stichtinggemarasa.com.',
  'vraag.meespelenV': 'Ik speel gamelan \u2014 kan ik meedoen?',
  'vraag.meespelenA': 'Graag. Ons gamelanorkest Jiwa Manunggal repeteert bij KizzMotions in Hoogvliet Rotterdam, en er is plek voor nieuwe spelers. Ervaring is prettig maar niet nodig: we leren het je. Laat het weten via <a href="/contact/">contact</a>, dan nodigen we je uit voor een repetitie.',
  'vraag.oefenenV': 'Waar oefenen jullie, en kan ik komen kijken?',
  'vraag.oefenenA': 'De gamelangroep repeteert bij KizzMotions, Suikerbakkerstraat 40 in Hoogvliet Rotterdam. Kom je een keer kijken of meespelen? Laat het weten via <a href="/contact/">contact</a>, dan vertellen we wanneer we er zijn.',
  'vraag.lerenV': 'Kan ik zelf Javaans of gamelan leren?',
  'vraag.lerenA': 'Allebei. De <a href="/gamelancursus/">gamelancursus</a> is gratis online: zestien korte lessen over de instrumenten, de stemmingen en de notatie. En met <a href="https://dictionary.carajawa.nl/">Cara Jawa</a> leer je Javaanse woorden, met de uitspraak erbij.',
  'vraag.festivalV': 'Wanneer is het volgende Echo\u2019s van Java Festival?',
  'vraag.festivalA': 'Zaterdag 19 juni 2027 op Landgoed Vidaa in Bergschenhoek. De kaartverkoop is open: tot en met 28 februari betaal je \u20ac 6,50, daarna \u20ac 7,50, en kinderen tot en met 12 jaar zijn gratis. Alles staat op <a href="https://echosvanjava.nl/" target="_blank" rel="noopener">echosvanjava.nl</a>.',
  'vraag.steunV': 'Hoe kan ik jullie steunen?',
  'vraag.steunA': 'Je kunt <a href="/steun/">doneren</a>, iets kopen dat we maken — de kalender, het magazine — of adverteren in Suwara Jawa. En we zoeken een ruimte in de regio Rotterdam\u2013Den Haag waar onze gamelan kan blijven staan; ken je zo\u2019n plek, dan horen we het graag.',
  'nav.cursus': 'Cursus',
  'nav.kalender': 'Javaanse kalender',
  'nav.cultuur': 'Javaanse cultuur',
  'nav.watisgamelan': 'Wat is gamelan?',
  'nav.gamelannl': 'Gamelan in Nederland',
  'nav.watiswayang': 'Wat is wayang?',
  'nav.verhalen': 'Javaanse verhalen',
  'nav.javaansleren': 'Javaans leren',
  'nav.weton': 'Weton en neptu',
  'pres.kicker': 'Zaterdag 14 november · 09.00 uur',
  'pres.titel': 'Online presentatie over de Educatiereis Java 2027',
  'pres.tekst': 'Wati van Budaya Jivana Yasa vertelt je alles over het 15-daagse programma in Yogyakarta: dans, gamelan, batik, musea, tempels en een optreden op het Ramayana-podium bij Prambanan. Via Zoom, en je kunt live je vragen stellen.',
  'pres.knop': 'Meld je aan',
  'nav.surjav': 'Surinaams-Javaans',

  // footer
  'footer.over': 'Een culturele organisatie die zich inzet voor de Javaanse cultuur in Nederland. Met passie en toewijding brengen wij de rijke tradities van Java naar een breed publiek.',
  'footer.nieuwsbrief': 'Schrijf je in voor onze nieuwsbrief',
  'footer.emailPlaceholder': 'jouw@e-mail.nl',
  'footer.inschrijven': 'Inschrijven',
  'footer.akkoord': 'Ja, stuur mij de nieuwsbrief. Afmelden kan altijd.',
  'footer.links': 'Handige links',
  'footer.contactgegevens': 'Onze contactgegevens',
  'footer.rechten': '© Stichting Gema Rasa. Alle rechten voorbehouden 2026.',
  'footer.slogan': 'Bruggen bouwen met Javaanse podiumkunsten',

  // homepage
  'home.titel': 'Stichting Gema Rasa — Bruggen bouwen met Javaanse podiumkunsten',
  'home.omschrijving': 'De betoverende klanken van het gamelanorkest en de sierlijke bewegingen van de Javaanse dans, voor een fascinerende culturele beleving.',
  'home.bekijkNieuws': 'Bekijk nieuws',
  'home.strip1': 'Live gamelan — orkest Jiwa Manunggal',
  'home.strip2': 'Javaanse dans & theater',
  'home.strip3': 'Educatie & workshops',
  'home.strip4': 'Verhalen uit de Javaanse traditie',
  /* Het blok Onzichtbare Verhalen op de voorpagina, onder de hero. */
  'home.ovKicker': 'Onzichtbare Verhalen',
  'home.ovTitel': 'Zes Hagenaars, zes verhalen',
  'home.ovTekst': 'Surinaams-Javaanse Hagenaars dragen een geschiedenis mee die je op straat niet ziet. Zes van hen lieten zich portretteren op een plek die iets voor hen betekent — een bankje in de wijk, de Blauwe Brug, het huis waar de dansles begon. Bekijk de films.',
  'home.ovKnop': 'Over het project →',
  'home.merchKicker': 'SGR Merchandise',
  'home.merchTitel': 'Steun cultuur met een exclusief aandenken',
  'home.merchTekst1': 'Onze exclusieve merchandise is met zorg en creativiteit ontworpen door de jongeren van Stichting Gema Rasa.',
  'home.merchTekst2': 'Met jouw aankoop steun je niet alleen onze culturele projecten, maar draag je ook bij aan het behoud en het doorgeven van de Javaanse cultuur.',
  'home.shop': 'Shop',
  'home.overKicker': 'De Stichting',
  'home.overTitel': 'Stichting Gema Rasa',
  'home.overTekst': 'Een culturele organisatie die zich met passie en toewijding inzet voor de Javaanse cultuur in Nederland, en de rijke tradities van Java naar een breed publiek brengt.',
  'home.gemaTekst': 'Letterlijk vertaald betekent "gema" "echo" in het Javaans en Indonesisch. In de context van de stichting symboliseert dit de weerklank van de Javaanse cultuur en tradities die resoneren door de generaties heen.',
  'home.rasaTekst': '"Rasa" kan vertaald worden als "gevoel", "smaak" of "essentie". Het verwijst naar de diepe emotionele verbinding en het gevoel dat men krijgt bij het beoefenen en ervaren van Javaanse dans en muziek.',
  'home.fotoKicker': 'Impressie',
  'home.fotoTitel': 'Gema Rasa in beeld',
  'home.nieuwsKicker': "Foto's, Video's & Nieuws",
  'home.nieuwsTitel': 'Bekijk onze optredens en evenementen',
  'home.nieuwsTekst': 'Het laatste nieuws van het gamelanorkest en de projecten van Stichting Gema Rasa.',
  'home.alleBerichten': 'Alle berichten',
  'home.alleEvenementen': 'Volledige agenda',
  'home.gratis': 'Gratis',
  'home.ctaTitel': 'Nodig Gema Rasa uit voor uw evenement',
  'home.ctaTekst': 'Beleef de betoverende muziek van de Gamelan Groep Jiwa Manunggal van Stichting Gema Rasa. Benieuwd wat we voor jou kunnen betekenen? Bekijk onze culturele menukaart.',
  'home.ctaKnop': 'Bekijk wat we bieden',
  'home.ctaContact': 'Direct contact',
  'home.agendaKicker': 'Agenda',
  'home.agendaTitel': 'Evenementen die wij ondersteunen',
  'home.agendaTekst': 'Evenementen waar onze gamelangroep Jiwa Manunggal optreedt of die helpen met het verspreiden van de Javaanse cultuur.',
  'home.iniKicker': 'Ons netwerk',
  'home.iniTitel': 'Onze initiatieven',
  'home.iniBezoek': 'Bezoek',
  'home.iniTekst': 'Stichting Gema Rasa verbindt verschillende projecten rond Javaanse cultuur, taal en podiumkunsten.',

  // algemeen
  'algemeen.leesMeer': 'Lees meer',
  'algemeen.tickets': 'Tickets',
  'algemeen.merk': 'Stichting Gema Rasa',

  // formuliermeldingen (worden door de JavaScript gebruikt)
  'form.bezig': 'Bezig…',
  'form.bedankt': 'Bedankt! We hebben je bericht ontvangen.',
  'form.bedanktNieuwsbrief': 'Bedankt! Je staat op de lijst.',
  'form.fout': 'Er ging iets mis. Probeer het later nog eens.',
  'form.offline': 'Geen verbinding. Controleer je internet en probeer het opnieuw.',
};

const en: Woordenboek = {
  'nav.stichting': 'The Foundation',
  'nav.leden': 'Our Members',
  'nav.gamelan': 'The Gamelan Group',
  'nav.vrienden': 'Friends Of',
  'nav.contact': 'Contact',
  'nav.steun': 'Support',
  'nav.home': 'Home',
  'nav.nieuws': 'News',
  'nav.agenda': 'Agenda',
  'nav.festival': 'Echo\u2019s van Java',
  'nav.wayang': 'Gema Wayang',
  'nav.batik': 'Gema Batik',
  'batik.kicker': 'An afternoon of Echo\u2019s van Java',
  'batik.goud': 'Gema',
  'batik.wit': 'Batik',
  'batik.motto': 'Feel the echo of batik',
  'batik.tekst': 'Get to know batik, make one yourself and see it worn: workshops, talks, a fashion show by Mooch Island Wear, gamelan and a batik market. The afternoon is in Dutch.',
  'batik.datum': 'Sunday 14 March 2027',
  'batik.tijd': '12.00 \u2013 18.00',
  'batik.plaats': 'Museum Sophiahof, The Hague',
  'batik.prijs': '\u20ac 7.50 \u00b7 workshops included',
  'batik.knop': 'Programme and tickets',
  'batik.fotoAlt': 'Dani of Mooch Island Wear in her studio, wearing a batik blouse',
  'nav.nieuwsbrief': 'Newsletter',
  'home.aanbodKicker': 'From us',
  'home.aanbodTitel': 'Take something home',
  'home.aanbodTekst': 'A calendar, a magazine, a dictionary and a journey. Everything we make comes from the same source, and what it earns goes back into passing on Javanese culture.',
  'home.aanbodBekijk': 'Take a look →',
  'home.vraagKicker': 'Frequently asked questions',
  'home.vraagTitel': 'What people ask us',
  'vraag.wieV': 'What does Stichting Gema Rasa do?',
  'vraag.wieA': 'We keep Javanese culture alive in the Netherlands: a gamelan orchestra, a dance group, theatre productions, workshops and classes, the magazine Suwara Jawa and the Echo\u2019s van Java festival. We perform at festivals, museums, schools and commemorations, and we pass the tradition on to a next generation.',
  'vraag.boekenV': 'Can I book you for a performance or workshop?',
  'vraag.boekenA': 'Yes. Our <a href="/en/menukaart/">cultural menu</a> lists what we offer: from a fifteen-minute ceremonial opening with gamelan to a two-and-a-half-hour programme, plus talks, workshops and dance performances. Tell us through <a href="/en/contact/">contact</a> what the occasion is and we will think along.',
  'vraag.kostenV': 'What does a performance cost?',
  'vraag.kostenA': 'It depends on what you choose. A story or talk of 30 to 45 minutes is \u20ac 440. A ceremonial opening with live gamelan starts at \u20ac 800. A full two-and-a-half-hour programme is between \u20ac 1,100 and \u20ac 1,430. All prices and what they include are on the <a href="/en/menukaart/">menu</a>.',
  'vraag.standV': 'Can I have a stand at Echo\u2019s van Java?',
  'vraag.standA': 'Yes, we are looking for them. Do you cook, make something with your hands, or represent an organisation that belongs here? For the 19 June 2027 edition we are looking for kitchens, makers and organisations. Sign up at <a href="https://echosvanjava.nl/standhouders/" target="_blank" rel="noopener">echosvanjava.nl/standhouders</a> or email info@stichtinggemarasa.com.',
  'vraag.meespelenV': 'I play gamelan \u2014 can I join?',
  'vraag.meespelenA': 'Please do. Our gamelan orchestra Jiwa Manunggal rehearses at KizzMotions in Hoogvliet Rotterdam, and there is room for new players. Experience is welcome but not required: we will teach you. Let us know through <a href="/en/contact/">contact</a> and we will invite you to a rehearsal.',
  'vraag.oefenenV': 'Where do you rehearse, and can I come and watch?',
  'vraag.oefenenA': 'The gamelan group rehearses at KizzMotions, Suikerbakkerstraat 40 in Hoogvliet Rotterdam. Would you like to watch or play along? Let us know through <a href="/en/contact/">contact</a> and we will tell you when we are there.',
  'vraag.lerenV': 'Can I learn Javanese or gamelan myself?',
  'vraag.lerenA': 'Both. The <a href="/en/gamelancursus/">gamelan course</a> is free and online: sixteen short lessons on the instruments, the tunings and the notation. And with <a href="https://dictionary.carajawa.nl/">Cara Jawa</a> you learn Javanese words, with the pronunciation.',
  'vraag.festivalV': 'When is the next Echo\u2019s van Java Festival?',
  'vraag.festivalA': 'Saturday 19 June 2027 at Landgoed Vidaa in Bergschenhoek. Tickets are on sale: \u20ac 6.50 until 28 February, \u20ac 7.50 after that, and children up to and including 12 go free. Everything is at <a href="https://echosvanjava.nl/" target="_blank" rel="noopener">echosvanjava.nl</a>.',
  'vraag.steunV': 'How can I support you?',
  'vraag.steunA': 'You can <a href="/en/steun/">donate</a>, buy something we make — the calendar, the magazine — or advertise in Suwara Jawa. And we are looking for a space in the Rotterdam\u2013The Hague area where our gamelan can stay set up; if you know of one, we would love to hear.',
  'nav.cursus': 'Course',
  'nav.kalender': 'Javanese calendar',
  'nav.cultuur': 'Javanese culture',
  'nav.watisgamelan': 'What is gamelan?',
  'nav.gamelannl': 'Gamelan in the Netherlands',
  'nav.watiswayang': 'What is wayang?',
  'nav.verhalen': 'Javanese stories',
  'nav.javaansleren': 'Learn Javanese',
  'nav.weton': 'Weton and neptu',
  'pres.kicker': 'Saturday 14 November · 09.00 (Dutch time)',
  'pres.titel': 'Online presentation about the 2027 study trip to Java',
  'pres.tekst': 'Wati of Budaya Jivana Yasa walks you through the fifteen-day programme in Yogyakarta: dance, gamelan, batik, museums, temples and a performance on the Ramayana stage at Prambanan. On Zoom, with time for your questions. The presentation is given in Dutch.',
  'pres.knop': 'Sign up',
  'nav.surjav': 'Surinamese Javanese',

  'footer.over': 'A cultural organisation dedicated to Javanese culture in the Netherlands. With passion and commitment we bring the rich traditions of Java to a wide audience.',
  'footer.nieuwsbrief': 'Subscribe to our newsletter',
  'footer.emailPlaceholder': 'your@email.com',
  'footer.inschrijven': 'Subscribe',
  'footer.akkoord': 'Yes, send me the newsletter. You can unsubscribe at any time.',
  'footer.links': 'Quick links',
  'footer.contactgegevens': 'Our contact details',
  'footer.rechten': '© Stichting Gema Rasa. All rights reserved 2026.',
  'footer.slogan': 'Building bridges through Javanese performing arts',

  'home.titel': 'Javanese culture in the Netherlands — gamelan, dance and theatre | Stichting Gema Rasa',
  'home.omschrijving': 'Stichting Gema Rasa keeps Javanese culture alive in the Netherlands: the gamelan orchestra Jiwa Manunggal, dance group Beksa Laras Ati, workshops, the magazine Suwara Jawa and the Echo\u2019s van Java festival. Available to book for festivals, museums and schools.',
  'home.bekijkNieuws': 'Read our news',
  'home.strip1': 'Live gamelan — Jiwa Manunggal orchestra',
  'home.strip2': 'Javanese dance & theatre',
  'home.strip3': 'Education & workshops',
  'home.strip4': 'Stories from the Javanese tradition',
  /* The Onzichtbare Verhalen block on the home page, below the hero. */
  'home.ovKicker': 'Onzichtbare Verhalen',
  'home.ovTitel': 'Six residents, six stories',
  'home.ovTekst': 'Surinamese-Javanese residents of The Hague carry a history you cannot see on the street. Six of them were filmed in a place that means something to them — a bench in the neighbourhood, the Blue Bridge, the house where the dance lessons began. Watch the films.',
  'home.ovKnop': 'About the project →',
  'home.merchKicker': 'SGR Merchandise',
  'home.merchTitel': 'Support culture with an exclusive keepsake',
  'home.merchTekst1': 'Our exclusive merchandise is designed with care and creativity by the young people of Stichting Gema Rasa.',
  'home.merchTekst2': 'With your purchase you not only support our cultural projects, but you also help preserve and pass on Javanese culture.',
  'home.shop': 'Shop',
  'home.overKicker': 'The Foundation',
  'home.overTitel': 'Stichting Gema Rasa',
  'home.overTekst': 'A cultural organisation devoted to Javanese culture in the Netherlands, bringing the rich traditions of Java to a wide audience.',
  'home.gemaTekst': 'Literally translated, "gema" means "echo" in Javanese and Indonesian. For the foundation it symbolises the resonance of Javanese culture and traditions echoing through the generations.',
  'home.rasaTekst': '"Rasa" can be translated as "feeling", "taste" or "essence". It refers to the deep emotional connection one experiences when practising and experiencing Javanese dance and music.',
  'home.fotoKicker': 'Impressions',
  'home.fotoTitel': 'Gema Rasa in pictures',
  'home.nieuwsKicker': 'Photos, Videos & News',
  'home.nieuwsTitel': 'See our performances and events',
  'home.nieuwsTekst': 'The latest news from the gamelan orchestra and the projects of Stichting Gema Rasa.',
  'home.alleBerichten': 'All articles',
  'home.alleEvenementen': 'Full agenda',
  'home.gratis': 'Free',
  'home.ctaTitel': 'Invite Gema Rasa to your event',
  'home.ctaTekst': 'Experience the enchanting music of the Jiwa Manunggal Gamelan Group. Curious what we could do for you? Take a look at our cultural menu.',
  'home.ctaKnop': 'See what we offer',
  'home.ctaContact': 'Contact us',
  'home.agendaKicker': 'Agenda',
  'home.agendaTitel': 'Events we support',
  'home.agendaTekst': 'Events where our gamelan group Jiwa Manunggal performs, or that help spread Javanese culture.',
  'home.iniKicker': 'Our network',
  'home.iniTitel': 'Our initiatives',
  'home.iniBezoek': 'Visit',
  'home.iniTekst': 'Stichting Gema Rasa connects several projects around Javanese culture, language and performing arts.',

  'algemeen.leesMeer': 'Read more',
  'algemeen.tickets': 'Tickets',
  'algemeen.merk': 'Stichting Gema Rasa',

  'form.bezig': 'Sending…',
  'form.bedankt': 'Thank you! We have received your message.',
  'form.bedanktNieuwsbrief': "Thank you! You're on the list.",
  'form.fout': 'Something went wrong. Please try again later.',
  'form.offline': 'No connection. Please check your internet and try again.',
};

const id: Woordenboek = {
  'nav.stichting': 'Tentang Yayasan',
  'nav.leden': 'Anggota Kami',
  'nav.gamelan': 'Grup Gamelan',
  'nav.vrienden': 'Sahabat Kami',
  'nav.contact': 'Kontak',
  'nav.steun': 'Dukung Kami',
  'nav.home': 'Beranda',
  'nav.nieuws': 'Berita',
  'nav.agenda': 'Agenda',
  'nav.festival': 'Echo\u2019s van Java',
  'nav.wayang': 'Gema Wayang',
  'nav.batik': 'Gema Batik',
  'batik.kicker': 'Satu sore dari Echo\u2019s van Java',
  'batik.goud': 'Gema',
  'batik.wit': 'Batik',
  'batik.motto': 'Rasakan gema batik',
  'batik.tekst': 'Kenali batik, buat sendiri, dan lihat batik dikenakan: lokakarya, bincang-bincang, peragaan busana Mooch Island Wear, gamelan dan pasar batik. Acara berbahasa Belanda.',
  'batik.datum': 'Minggu 14 Maret 2027',
  'batik.tijd': 'pukul 12.00 \u2013 18.00',
  'batik.plaats': 'Museum Sophiahof, Den Haag',
  'batik.prijs': '\u20ac 7,50 \u00b7 termasuk lokakarya',
  'batik.knop': 'Program dan tiket',
  'batik.fotoAlt': 'Dani dari Mooch Island Wear di studionya, mengenakan blus batik',
  'nav.nieuwsbrief': 'Buletin',
  'home.aanbodKicker': 'Dari kami',
  'home.aanbodTitel': 'Bawa pulang',
  'home.aanbodTekst': 'Kalender, majalah, kamus dan perjalanan. Semua yang kami buat berasal dari sumber yang sama, dan hasilnya kembali untuk mewariskan budaya Jawa.',
  'home.aanbodBekijk': 'Lihat →',
  'home.vraagKicker': 'Pertanyaan yang sering diajukan',
  'home.vraagTitel': 'Yang sering ditanyakan',
  'vraag.wieV': 'Apa yang dilakukan Stichting Gema Rasa?',
  'vraag.wieA': 'Kami menjaga budaya Jawa tetap hidup di Belanda: orkes gamelan, kelompok tari, produksi teater, lokakarya dan kelas, majalah Suwara Jawa dan festival Echo\u2019s van Java. Kami tampil di festival, museum, sekolah dan peringatan, dan mewariskan tradisi kepada generasi berikutnya.',
  'vraag.boekenV': 'Bisakah saya memesan penampilan atau lokakarya?',
  'vraag.boekenA': 'Bisa. Di <a href="/id/menukaart/">menu budaya</a> kami tercantum apa yang kami tawarkan: dari pembukaan upacara dengan gamelan selama lima belas menit sampai program dua setengah jam, ditambah ceramah, lokakarya dan tari. Ceritakan acaranya lewat <a href="/id/contact/">kontak</a>, nanti kami bantu pikirkan.',
  'vraag.kostenV': 'Berapa biaya satu penampilan?',
  'vraag.kostenA': 'Tergantung pilihan Anda. Cerita atau ceramah 30 sampai 45 menit \u20ac 440. Pembukaan upacara dengan gamelan langsung mulai \u20ac 800. Program lengkap dua setengah jam antara \u20ac 1.100 dan \u20ac 1.430. Semua harga ada di <a href="/id/menukaart/">menu</a>.',
  'vraag.standV': 'Bisakah saya membuka stan di Echo\u2019s van Java?',
  'vraag.standA': 'Bisa, kami sedang mencari. Anda memasak, membuat sesuatu dengan tangan, atau mewakili organisasi yang cocok di sini? Untuk edisi 19 Juni 2027 kami mencari dapur, pengrajin dan organisasi. Daftar di <a href="https://echosvanjava.nl/standhouders/" target="_blank" rel="noopener">echosvanjava.nl/standhouders</a> atau email info@stichtinggemarasa.com.',
  'vraag.meespelenV': 'Saya bermain gamelan \u2014 bisakah saya ikut?',
  'vraag.meespelenA': 'Silakan. Orkes gamelan kami Jiwa Manunggal berlatih di KizzMotions, Hoogvliet Rotterdam, dan masih ada tempat untuk pemain baru. Pengalaman bagus, tapi tidak wajib: kami ajari. Beri tahu lewat <a href="/id/contact/">kontak</a>, nanti kami undang ke latihan.',
  'vraag.oefenenV': 'Di mana Anda berlatih, dan bolehkah saya menonton?',
  'vraag.oefenenA': 'Kelompok gamelan berlatih di KizzMotions, Suikerbakkerstraat 40, Hoogvliet Rotterdam. Ingin menonton atau ikut bermain? Beri tahu lewat <a href="/id/contact/">kontak</a>, nanti kami kabari kapan kami ada di sana.',
  'vraag.lerenV': 'Bisakah saya belajar bahasa Jawa atau gamelan sendiri?',
  'vraag.lerenA': 'Keduanya bisa. <a href="/id/gamelancursus/">Kursus gamelan</a> gratis dan daring: enam belas pelajaran singkat tentang instrumen, laras dan notasi. Dengan <a href="https://dictionary.carajawa.nl/">Cara Jawa</a> Anda belajar kata-kata Jawa, lengkap dengan pelafalannya.',
  'vraag.festivalV': 'Kapan Echo\u2019s van Java Festival berikutnya?',
  'vraag.festivalA': 'Sabtu 19 Juni 2027 di Landgoed Vidaa, Bergschenhoek. Tiket sudah dijual: \u20ac 6,50 sampai 28 Februari, setelah itu \u20ac 7,50, dan anak sampai usia 12 tahun gratis. Selengkapnya di <a href="https://echosvanjava.nl/" target="_blank" rel="noopener">echosvanjava.nl</a>.',
  'vraag.steunV': 'Bagaimana saya bisa mendukung?',
  'vraag.steunA': 'Anda bisa <a href="/id/steun/">berdonasi</a>, membeli hasil karya kami — kalender, majalah — atau memasang iklan di Suwara Jawa. Kami juga mencari ruang di wilayah Rotterdam\u2013Den Haag tempat gamelan kami bisa tetap terpasang; bila tahu, kabari kami.',
  'nav.cursus': 'Kursus',
  'nav.kalender': 'Kalender Jawa',
  'nav.cultuur': 'Budaya Jawa',
  'nav.watisgamelan': 'Apa itu gamelan?',
  'nav.gamelannl': 'Gamelan di Belanda',
  'nav.watiswayang': 'Apa itu wayang?',
  'nav.verhalen': 'Cerita Jawa',
  'nav.javaansleren': 'Belajar bahasa Jawa',
  'nav.weton': 'Weton dan neptu',
  'pres.kicker': 'Sabtu 14 November · 09.00 (waktu Belanda)',
  'pres.titel': 'Presentasi daring tentang Educatiereis Java 2027',
  'pres.tekst': 'Wati dari Budaya Jivana Yasa menjelaskan seluruh program lima belas hari di Yogyakarta: tari, gamelan, batik, museum, candi, dan pentas di panggung Ramayana di Prambanan. Lewat Zoom, dan Anda bisa bertanya langsung. Presentasi disampaikan dalam bahasa Belanda.',
  'pres.knop': 'Daftar',
  'nav.surjav': 'Jawa-Suriname',

  'footer.over': 'Sebuah organisasi budaya yang berdedikasi untuk budaya Jawa di Belanda. Dengan penuh semangat kami menghadirkan kekayaan tradisi Jawa kepada khalayak luas.',
  'footer.nieuwsbrief': 'Berlangganan buletin kami',
  'footer.emailPlaceholder': 'email@anda.com',
  'footer.inschrijven': 'Berlangganan',
  'footer.akkoord': 'Ya, kirimkan buletin kepada saya. Anda dapat berhenti berlangganan kapan saja.',
  'footer.links': 'Tautan berguna',
  'footer.contactgegevens': 'Informasi kontak kami',
  'footer.rechten': '© Stichting Gema Rasa. Hak cipta dilindungi 2026.',
  'footer.slogan': 'Membangun jembatan melalui seni pertunjukan Jawa',

  'home.titel': 'Budaya Jawa di Belanda — gamelan, tari dan teater | Stichting Gema Rasa',
  'home.omschrijving': 'Stichting Gema Rasa menjaga budaya Jawa tetap hidup di Belanda: orkes gamelan Jiwa Manunggal, kelompok tari Beksa Laras Ati, lokakarya, majalah Suwara Jawa dan festival Echo\u2019s van Java. Bisa dipesan untuk festival, museum dan sekolah.',
  'home.bekijkNieuws': 'Lihat berita',
  'home.strip1': 'Gamelan langsung — orkestra Jiwa Manunggal',
  'home.strip2': 'Tari & teater Jawa',
  'home.strip3': 'Edukasi & lokakarya',
  'home.strip4': 'Cerita dari tradisi Jawa',
  /* Blok Onzichtbare Verhalen di beranda, di bawah hero. */
  'home.ovKicker': 'Onzichtbare Verhalen',
  'home.ovTitel': 'Enam warga, enam cerita',
  'home.ovTekst': 'Warga Den Haag keturunan Jawa-Suriname membawa sejarah yang tidak terlihat di jalan. Enam di antaranya dipotret di tempat yang berarti bagi mereka — sebuah bangku di lingkungan rumah, Jembatan Biru, rumah tempat pelajaran tari dimulai. Tonton filmnya.',
  'home.ovKnop': 'Tentang proyek ini →',
  'home.merchKicker': 'Merchandise SGR',
  'home.merchTitel': 'Dukung budaya dengan kenang-kenangan eksklusif',
  'home.merchTekst1': 'Merchandise eksklusif kami dirancang dengan penuh perhatian dan kreativitas oleh generasi muda Stichting Gema Rasa.',
  'home.merchTekst2': 'Dengan pembelian Anda, Anda tidak hanya mendukung proyek budaya kami, tetapi juga membantu melestarikan dan mewariskan budaya Jawa.',
  'home.shop': 'Toko',
  'home.overKicker': 'Tentang Yayasan',
  'home.overTitel': 'Stichting Gema Rasa',
  'home.overTekst': 'Organisasi budaya yang dengan penuh dedikasi memajukan budaya Jawa di Belanda, serta menghadirkan kekayaan tradisi Jawa kepada khalayak luas.',
  'home.gemaTekst': 'Secara harfiah, "gema" berarti "gaung" dalam bahasa Jawa dan Indonesia. Bagi yayasan, kata ini melambangkan gaung budaya dan tradisi Jawa yang bergema lintas generasi.',
  'home.rasaTekst': '"Rasa" dapat diterjemahkan sebagai "perasaan", "cita rasa" atau "esensi". Kata ini merujuk pada ikatan emosional mendalam yang muncul saat menekuni dan merasakan tari serta musik Jawa.',
  'home.fotoKicker': 'Dokumentasi',
  'home.fotoTitel': 'Gema Rasa dalam gambar',
  'home.nieuwsKicker': 'Foto, Video & Berita',
  'home.nieuwsTitel': 'Lihat pertunjukan dan acara kami',
  'home.nieuwsTekst': 'Berita terbaru dari orkestra gamelan dan proyek-proyek Stichting Gema Rasa.',
  'home.alleBerichten': 'Semua berita',
  'home.alleEvenementen': 'Agenda lengkap',
  'home.gratis': 'Gratis',
  'home.ctaTitel': 'Undang Gema Rasa ke acara Anda',
  'home.ctaTekst': 'Rasakan musik memikat dari Grup Gamelan Jiwa Manunggal. Penasaran apa yang bisa kami lakukan untuk Anda? Lihat menu budaya kami.',
  'home.ctaKnop': 'Lihat penawaran kami',
  'home.ctaContact': 'Hubungi kami',
  'home.agendaKicker': 'Agenda',
  'home.agendaTitel': 'Acara yang kami dukung',
  'home.agendaTekst': 'Acara tempat grup gamelan Jiwa Manunggal tampil, atau yang turut menyebarkan budaya Jawa.',
  'home.iniKicker': 'Jaringan kami',
  'home.iniTitel': 'Inisiatif kami',
  'home.iniBezoek': 'Kunjungi',
  'home.iniTekst': 'Stichting Gema Rasa menghubungkan berbagai proyek seputar budaya, bahasa, dan seni pertunjukan Jawa.',

  'algemeen.leesMeer': 'Baca selengkapnya',
  'algemeen.tickets': 'Tiket',
  'algemeen.merk': 'Stichting Gema Rasa',

  'form.bezig': 'Mengirim…',
  'form.bedankt': 'Terima kasih! Pesan Anda telah kami terima.',
  'form.bedanktNieuwsbrief': 'Terima kasih! Anda telah terdaftar.',
  'form.fout': 'Terjadi kesalahan. Silakan coba lagi nanti.',
  'form.offline': 'Tidak ada koneksi. Periksa internet Anda dan coba lagi.',
};

import { paginaNL, paginaEN, paginaID } from './paginas.ts';
import { javaNL, javaEN, javaID } from './java2027.ts';

const woordenboeken: Record<Taal, Woordenboek> = {
  nl: { ...nl, ...paginaNL, ...javaNL },
  en: { ...en, ...paginaEN, ...javaEN },
  id: { ...id, ...paginaID, ...javaID },
};
const nlVolledig = woordenboeken.nl;

/** Haalt een tekst op; valt terug op Nederlands als de vertaling ontbreekt. */
export function t(taal: Taal, sleutel: string): string {
  return woordenboeken[taal]?.[sleutel] ?? nlVolledig[sleutel] ?? sleutel;
}
