export interface Event {
  start: string;
  end?: string;
  venue: string;
  city: string;
  kind: "show" | "workshop" | "panel";
  note?: { de: string; en: string };
  url: string;
  action: "tickets" | "info" | "directions";
}

const events: Event[] = [
  {
    start: "2026-09-27",
    venue: "Swiss Space Museum Regensdorf",
    city: "Regensdorf",
    kind: "panel",
    url: "https://eventfrog.ch/de/p/kunst-ausstellungen/kultur/on-the-moon-wenn-weltraumforschung-auf-kunst-trifft-7499800650567443282.html",
    action: "tickets",
  },
  {
    start: "2026-10-23T20:00:00+02:00",
    venue: "Zirkusquartier Zürich",
    city: "Zürich",
    kind: "show",
    note: { de: "Premiere", en: "Premiere" },
    url: "https://zirkusquartier.ch/veranstaltungen/on-the-moon/?vorstellung=25959",
    action: "tickets",
  },
  {
    start: "2026-10-24T18:00:00+02:00",
    venue: "Zirkusquartier Zürich",
    city: "Zürich",
    kind: "show",
    url: "https://zirkusquartier.ch/veranstaltungen/on-the-moon/?vorstellung=25960",
    action: "tickets",
  },
  {
    start: "2026-10-25T17:00:00+01:00",
    venue: "Zirkusquartier Zürich",
    city: "Zürich",
    kind: "show",
    url: "https://zirkusquartier.ch/veranstaltungen/on-the-moon/?vorstellung=25961",
    action: "tickets",
  },
  {
    start: "2026-10-26",
    end: "2026-10-27",
    venue: "Zirkusquartier Zürich",
    city: "Zürich",
    kind: "show",
    note: { de: "Schulaufführungen", en: "School performances" },
    url: "https://www.schuleundkultur.zh.ch/veranstaltung/13564/on-the-moon",
    action: "info",
  },
  {
    start: "2026-11-08T18:30:00+01:00",
    venue: "Zirkusquartier Zürich",
    city: "Zürich",
    kind: "show",
    note: { de: "Brücki 235 Aufführungsfenster", en: "Brücki 235 showcase" },
    url: "https://bruecki235.ch/agenda/auffuehrungsfenster13-zq-2",
    action: "tickets",
  },
  {
    start: "2027-01-10T10:00:00+01:00",
    venue: "Südpol Luzern",
    city: "Luzern",
    kind: "show",
    url: "https://www.sudpol.ch/programm?event=familiensonntag-cie-youkali-on-the-moon",
    action: "tickets",
  },
  {
    start: "2027-01-11T09:30:00+01:00",
    venue: "Südpol Luzern",
    city: "Luzern",
    kind: "show",
    note: { de: "Schulaufführung", en: "School performance" },
    url: "https://www.sudpol.ch/programm?event=cie-youkali-on-the-moon",
    action: "info",
  },
  {
    start: "2027-03-15",
    end: "2027-03-18",
    venue: "Kulturmärz Wetzikon",
    city: "Wetzikon",
    kind: "workshop",
    note: { de: "Workshops für Schulen", en: "School workshops" },
    url: "https://www.wetzikon.ch/kulturmaerz#anchor_cfd0f6ae",
    action: "info",
  },
  {
    start: "2027-03-17T15:00:00+01:00",
    venue: "Kulturmärz Wetzikon",
    city: "Wetzikon",
    kind: "show",
    url: "https://maps.app.goo.gl/jWKUM8t9MooN18c3A",
    action: "directions",
  },
  {
    start: "2027-04-07",
    end: "2027-04-09",
    venue: "Young Dance Festival Zug",
    city: "Zug",
    kind: "workshop",
    note: { de: "Workshops für Schulen", en: "School workshops" },
    url: "https://www.youngdance.ch/de/event/on_the_moon",
    action: "info",
  },
  {
    start: "2027-05-05",
    venue: "Kulturstunde Basel",
    city: "Basel",
    kind: "show",
    note: { de: "Schulaufführung", en: "School performance" },
    url: "https://www.kulturstunde.ch/",
    action: "info",
  },
];

export function swissToday() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Zurich" }).format(new Date());
}

export function lastDay(event: Event) {
  return event.end ?? event.start.slice(0, 10);
}

export function getSchedule() {
  const today = swissToday();
  return {
    upcoming: events.filter(event => lastDay(event) >= today),
    past: events.filter(event => lastDay(event) < today).reverse(),
  };
}
