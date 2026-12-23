/** Allt innehåll som ändras ofta ligger här. Texter skrivs som [svenska, engelska]. */
export type Txt = readonly [sv: string, en: string];

/** false = demo: göms för Google och märks "Designförslag" i sidfoten. Sätt true när hotellet lanserar sajten. */
export const LIVE = false;

export const PHONE = "0511-177 10";
export const TEL = "tel:+4651117710";
export const EMAIL = "info@brunsbo.se";
export const ADDRESS = { street: "Brunsbo Biskopsgård 4", zip: "532 94", city: "Skara" };
export const WEBOOK = "https://brunsbo.webook.today";
export const TABLE = (event: number) => `https://webook.today/book/?id=28&event=${event}&ref=lp`;

/** Hotellets befintliga bokning (direct-book). Datum i formatet ÅÅÅÅ-MM-DD. */
export function roomUrl(ci: string, co: string, adults: number, en: boolean) {
  const q = new URLSearchParams({
    locale: en ? "en" : "sv", "items[0][adults]": String(adults), "items[0][children]": "0", "items[0][infants]": "0",
    currency: "SEK", checkInDate: ci, checkOutDate: co, trackPage: "yes",
  });
  return `https://direct-book.com/properties/BrunsboDirect?${q}`;
}
export const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Stockholm" }).format(new Date());
export function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export const NAV: { href: string; label: Txt }[] = [
  { href: "#rum", label: ["Rum", "Rooms"] },
  { href: "#dygn", label: ["Mat & upplevelser", "Food & days"] },
  { href: "#fest", label: ["Bröllop & fest", "Weddings & parties"] },
  { href: "#konferens", label: ["Konferens", "Meetings"] },
  { href: "#varderingar", label: ["Våra värderingar", "Our values"] },
  { href: "#kontakt", label: ["Kontakt", "Contact"] },
];

export const ROOMS: { id: number; img: string; img2: string; name: Txt; size: Txt; text: Txt }[] = [
  { id: 3777, img: "svit", img2: "svit2", name: ["Svit", "Suite"], size: ["4 sängar", "4 beds"],
    text: ["King size-säng i det stora rummet, två enkelsängar och soffa i det andra. Badkar med guldtassar och egen duschkabin. Frukost ingår.",
      "King-size bed in the main room, two singles and a sofa in the other. Bathtub on golden feet plus a separate shower. Breakfast included."] },
  { id: 3774, img: "dubbel", img2: "dubbel2", name: ["Dubbelrum", "Double room"], size: ["2 personer", "2 guests"],
    text: ["I den historiska byggnaden, med eget badrum, Wi-Fi på 600 Mbit och frukost.", "In the historic building, with private bathroom, 600 Mbit Wi-Fi and breakfast."] },
  { id: 3778, img: "fyrbadd", img2: "fyrbadd2", name: ["Fyrbäddsrum", "Family room"], size: ["2 vuxna, 2 barn", "2 adults, 2 children"],
    text: ["I den historiska byggnaden, med eget badrum.", "In the historic building, with private bathroom."] },
  { id: 3775, img: "lagenhet", img2: "lagenhet2", name: ["Lägenhet", "Apartment"], size: ["4 vuxna, 1 barn", "4 adults, 1 child"],
    text: ["Två sovrum, eget kök och eget badrum.", "Two bedrooms, your own kitchen and bathroom."] },
  { id: 3776, img: "bbd", img2: "bbd2", name: ["Bed & Breakfast, dubbel", "Bed & Breakfast, double"], size: ["2 personer", "2 guests"],
    text: ["Dubbelrum med delat badrum.", "Double room with shared bathroom."] },
  { id: 3779, img: "bbt", img2: "bbt2", name: ["Bed & Breakfast, trippel", "Bed & Breakfast, triple"], size: ["3 personer", "3 guests"],
    text: ["Trippelrum med delat badrum.", "Triple room with shared bathroom."] },
];

export type Stop = { min: number; sky: string; dark?: boolean; img: string; alt: Txt; nav: Txt; title: Txt; text: Txt; facts: Txt; links?: { href: string; label: Txt }[] };
/** Ett dygn på Brunsbo. min = minuter efter midnatt, sky = bakgrundsfärg. */
export const STOPS: Stop[] = [
  { min: 420, sky: "#dfe9ee", img: "frukost", alt: ["Frukosttallrik med bröd, ägg och pålägg bredvid en våffla", "Breakfast plate with bread, egg and cold cuts next to a waffle"],
    nav: ["Frukost", "Breakfast"], title: ["Frukost med nybakat bröd", "Breakfast with freshly baked bread"],
    text: ["Pålägg, kokta ägg och pannkakor på den gamla biskopsgården. Ingår i dubbelrum och svit.", "Toppings, boiled eggs and pancakes in the old bishop’s manor. Included with double rooms and the suite."],
    facts: ["Alla dagar 07.00–10.00. Drop-in 130 kr, barn under 12 år 60 kr.", "Every day 07.00–10.00. Drop-in SEK 130, children under 12 SEK 60."],
    links: [{ href: TABLE(205), label: ["Boka frukost", "Book breakfast"] }] },
  { min: 540, sky: "#eef3e4", img: "tandem", alt: ["Röd tandemcykel med picknickkorg i parken", "Red tandem with a picnic basket in the park"],
    nav: ["Tandemtur", "Tandem ride"], title: ["Ta en tur på tandemcykeln", "Take the tandem out"],
    text: ["Eller på mountainbike. Vill ni hålla er nära går en discgolfbana med nio hål runt hela gården.", "Or a mountain bike. If you would rather stay close, a 9-hole disc golf course runs around the whole estate."],
    facts: [`Cyklar 08.00–20.00, 150 kr för en heldag. Boka på ${PHONE}.`, `Bikes 08.00–20.00, SEK 150 for a full day. Book on ${PHONE}.`] },
  { min: 720, sky: "#f5f3dc", img: "lunch", alt: ["Panerad fisk med räkor, färskpotatis och citron", "Breaded fish with prawns, new potatoes and lemon"],
    nav: ["Lunch", "Lunch"], title: ["Lunch i restaurangen", "Lunch in the restaurant"],
    text: ["Örterna och jordgubbarna vi odlar i ekobyn används i köket.", "The herbs and strawberries we grow in the eco village are used in the kitchen."],
    facts: ["Alla dagar 12.00–15.00.", "Every day 12.00–15.00."],
    links: [{ href: TABLE(141), label: ["Boka lunch", "Book lunch"] }, { href: `${WEBOOK}/department/146/menu/18/28/se`, label: ["Lunchmeny", "Lunch menu"] }] },
  { min: 960, sky: "#edd3a4", img: "bastu", alt: ["Svart vedeldad bastu på gräsmattan intill dammen", "Black wood-fired sauna on the lawn by the pond"],
    nav: ["Bastu", "Sauna"], title: ["Vedeldad bastu vid dammen", "Wood-fired sauna by the pond"],
    text: ["Plats för sex, dusch utanför och ett lusthus att byta om i. Det finns en vedeldad badtunna också. På vintern tar bastun ungefär sex timmar att värma, så boka i förväg.",
      "Room for six, with a shower outside and a summerhouse to change in. There is a wood-fired hot tub too. The sauna takes about six hours to heat in winter, so book ahead."],
    facts: ["Alla dagar 16.00 och 19.00. 500 kr för två timmar.", "Every day at 16.00 and 19.00. SEK 500 for two hours."],
    links: [{ href: TEL, label: [`Ring ${PHONE}`, `Call ${PHONE}`] }] },
  { min: 1080, sky: "#22303c", dark: true, img: "middag", alt: ["Förrätt med räka och örter på dukat bord", "Starter with prawn and herbs on a set table"],
    nav: ["Middag", "Dinner"], title: ["À la carte när kvällen kommer", "À la carte as evening falls"],
    text: ["Restaurangen är den moderna delen av huset, med loungegrupp och bar.", "The restaurant is the modern part of the house, with a lounge and a bar."],
    facts: ["Alla dagar 17.00–20.00. Stängt på nyårsafton.", "Every day 17.00–20.00. Closed on New Year’s Eve."],
    links: [{ href: TABLE(140), label: ["Boka middag", "Book dinner"] }, { href: `${WEBOOK}/department/146/menu/5/38/se`, label: ["À la carte-meny", "À la carte menu"] }] },
];

export const VENUES: { img: string; name: Txt; min: number; max: number; cap: Txt }[] = [
  { img: "kok", name: ["Biskopsköket", "The Bishop’s Kitchen"], min: 12, max: 30, cap: ["12–30 personer", "12–30 guests"] },
  { img: "salen", name: ["Biskopssalen", "The Bishop’s Hall"], min: 20, max: 40, cap: ["20–40 personer", "20–40 guests"] },
  { img: "ekobyn", name: ["Ekobyn", "The eco village"], min: 20, max: 90, cap: ["Växthusen, upp till 90 personer", "The greenhouses, up to 90 guests"] },
];

export const MEETINGS: { name: Txt; text: Txt }[] = [
  { name: ["Halvdag", "Half day"], text: ["Fyra timmar med fika, upp till 90 personer", "Four hours with coffee, up to 90 people"] },
  { name: ["Heldag", "Full day"], text: ["Åtta timmar med fika, lunch, Wi-Fi, projektor och duk", "Eight hours with coffee, lunch, Wi-Fi, projector and screen"] },
  { name: ["En övernattning", "One night"], text: ["Lokal, middag, fika och frukostbuffé", "Meeting room, dinner, coffee and breakfast buffet"] },
  { name: ["Två övernattningar", "Two nights"], text: ["Mat, fika och frukostbuffé under hela vistelsen", "Meals, coffee and breakfast throughout your stay"] },
];
