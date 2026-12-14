const STORAGE_KEY = 'infourense_lang';

const uiTexts = {
  gl: {
    language: 'Idioma',
    kicker: 'Apps locais nun só lugar',
    title: 'Descubre proxectos útiles para Ourense',
    intro:
      'infourense reúne aplicacións e ferramentas relacionadas coa cidade de Ourense para que sexa máis doado atopalas e usalas.',
    appsTitle: 'Aplicacións',
    otherAppsTitle: 'Outras apps de interese',
    footerText: 'Proxecto aberto para centralizar apps da cidade.',
    appsCount: (n) => `${n} app${n === 1 ? '' : 's'}`,
  },
  es: {
    language: 'Idioma',
    kicker: 'Apps locales en un solo lugar',
    title: 'Descubre proyectos útiles para Ourense',
    intro:
      'infourense reúne aplicaciones y herramientas relacionadas con la ciudad de Ourense para que sea más fácil encontrarlas y usarlas.',
    appsTitle: 'Aplicaciones',
    otherAppsTitle: 'Otras apps de interés',
    footerText: 'Proyecto abierto para centralizar apps de la ciudad.',
    appsCount: (n) => `${n} app${n === 1 ? '' : 's'}`,
  },
  en: {
    language: 'Language',
    kicker: 'Local apps in one place',
    title: 'Discover useful projects for Ourense',
    intro:
      'infourense brings together apps and tools related to the city of Ourense so they are easier to find and use.',
    appsTitle: 'Applications',
    otherAppsTitle: 'Other apps of interest',
    footerText: 'Open project to gather city apps in one place.',
    appsCount: (n) => `${n} app${n === 1 ? '' : 's'}`,
  },
};

const apps = [
  {
    url: 'https://busou.es',
    category: {
      gl: 'Mobilidade',
      es: 'Movilidad',
      en: 'Mobility',
    },
    name: {
      gl: 'BusOu',
      es: 'BusOu',
      en: 'BusOu',
    },
    description: {
      gl: 'O teu bus urbano, claro e á man.',
      es: 'Tu bus urbano, claro y a mano.',
      en: 'Your city bus, clear and close at hand.',
    },
  },
  {
    url: 'en-construccion.html',
    newTab: false,
    category: {
      gl: 'Comercio',
      es: 'Comercio',
      en: 'Commerce',
    },
    name: {
      gl: 'Comercio Ourense',
      es: 'Comercio Ourense',
      en: 'Comercio Ourense',
    },
    description: {
      gl: 'Directorio para descubrir comercio local en Ourense.',
      es: 'Directorio para descubrir comercio local en Ourense.',
      en: 'Directory to discover local businesses in Ourense.',
    },
  },
  {
    category: {
      gl: 'App móbil',
      es: 'App móvil',
      en: 'Mobile app',
    },
    name: {
      gl: 'Ourense Concello',
      es: 'Ourense Concello',
      en: 'Ourense Concello',
    },
    description: {
      gl: 'Descarga a app oficial para Android ou iOS.',
      es: 'Descarga la app oficial para Android o iOS.',
      en: 'Download the official app for Android or iOS.',
    },
    links: [
      {
        url: 'https://play.google.com/store/apps/details?id=com.dit.moubil&pli=1',
        label: {
          gl: 'Android',
          es: 'Android',
          en: 'Android',
        },
      },
      {
        url: 'https://apps.apple.com/es/app/ourense-concello/id1664824039',
        label: {
          gl: 'iOS',
          es: 'iOS',
          en: 'iOS',
        },
      },
    ],
  },
  {
    url: 'https://ourense.gal',
    category: {
      gl: 'Administración',
      es: 'Administración',
      en: 'Administration',
    },
    name: {
      gl: 'ourense.gal',
      es: 'ourense.gal',
      en: 'ourense.gal',
    },
    description: {
      gl: 'Portal oficial do Concello de Ourense.',
      es: 'Portal oficial del Ayuntamiento de Ourense.',
      en: 'Official website of Ourense City Council.',
    },
  },
  {
    url: 'https://sede.ourense.gob.es/',
    category: {
      gl: 'Administración',
      es: 'Administración',
      en: 'Administration',
    },
    name: {
      gl: 'Sede electrónica',
      es: 'Sede electrónica',
      en: 'Electronic Office',
    },
    description: {
      gl: 'Trámites e xestións en liña do Concello.',
      es: 'Trámites y gestiones en línea del Ayuntamiento.',
      en: 'Online procedures and services of the City Council.',
    },
  },
  {
    url: 'https://ourense.gal/turismo/',
    category: {
      gl: 'Turismo',
      es: 'Turismo',
      en: 'Tourism',
    },
    name: {
      gl: 'Turismo',
      es: 'Turismo',
      en: 'Tourism',
    },
    description: {
      gl: 'Información turística oficial de Ourense.',
      es: 'Información turística oficial de Ourense.',
      en: 'Official tourism information for Ourense.',
    },
  },
  {
    url: 'https://www.ourense.com/',
    category: {
      gl: 'Novas',
      es: 'Noticias',
      en: 'News',
    },
    name: {
      gl: 'Noticias Ourense',
      es: 'Noticias Ourense',
      en: 'Ourense News',
    },
    description: {
      gl: 'Actualidade e novas da cidade e provincia.',
      es: 'Actualidad y noticias de la ciudad y provincia.',
      en: 'Latest news from the city and province.',
    },
  },
];

const otherApps = [
  {
    url: 'https://www.instagram.com/rollerourense/?hl=es',
    category: {
      gl: 'Lecer',
      es: 'Ocio',
      en: 'Leisure',
    },
    name: {
      gl: 'Roller Ourense',
      es: 'Roller Ourense',
      en: 'Roller Ourense',
    },
    description: {
      gl: 'Patinaxe e actividade deportiva na cidade.',
      es: 'Patinaje y actividad deportiva en la ciudad.',
      en: 'Skating and sports activity in the city.',
    },
  },
  {
    url: 'https://es.wikipedia.org/wiki/Orense',
    category: {
      gl: 'Información',
      es: 'Información',
      en: 'Information',
    },
    name: {
      gl: 'Wikipedia: Ourense',
      es: 'Wikipedia: Orense',
      en: 'Wikipedia: Ourense',
    },
    description: {
      gl: 'Historia, xeografía e datos xerais da cidade.',
      es: 'Historia, geografía y datos generales de la ciudad.',
      en: 'History, geography, and general information about the city.',
    },
  },
];

const grid = document.getElementById('appsGrid');
const appCount = document.getElementById('appCount');
const otherGrid = document.getElementById('otherAppsGrid');
const otherAppCount = document.getElementById('otherAppCount');
const langButtons = document.querySelectorAll('.lang-btn');
const i18nNodes = document.querySelectorAll('[data-i18n]');

function getLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved && uiTexts[saved]) return saved;
  return 'gl';
}

function setActiveButton(lang) {
  langButtons.forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function renderCards(targetGrid, list, lang) {
  targetGrid.innerHTML = list
    .map(
      (app, index) => {
        if (app.links?.length) {
          return `
            <div class="col-12 col-md-6 col-lg-4 app-item" style="--card-index: ${index}">
              <article class="app-card p-4">
                <span class="badge rounded-pill mb-3">${app.category[lang]}</span>
                <h4 class="h5 mb-2">${app.name[lang]}</h4>
                <p class="text-muted mb-3">${app.description[lang]}</p>
                <div class="d-grid gap-2 d-sm-flex">
                  ${app.links
                    .map(
                      (link) => `
                        <a class="btn btn-outline-primary btn-sm" href="${link.url}" target="_blank" rel="noopener noreferrer">
                          ${link.label[lang]}
                        </a>
                      `,
                    )
                    .join('')}
                </div>
              </article>
            </div>
          `;
        }

        return `
          <div class="col-12 col-md-6 col-lg-4 app-item" style="--card-index: ${index}">
            <a
              class="card-link"
              href="${app.url}"
              ${app.newTab === false ? '' : 'target="_blank" rel="noopener noreferrer"'}
            >
              <article class="app-card p-4">
                <span class="badge rounded-pill mb-3">${app.category[lang]}</span>
                <h4 class="h5 mb-2">${app.name[lang]}</h4>
                <p class="text-muted mb-3">${app.description[lang]}</p>
              </article>
            </a>
          </div>
        `;
      },
    )
    .join('');
}

function renderApps(lang) {
  renderCards(grid, apps, lang);
  renderCards(otherGrid, otherApps, lang);
  appCount.textContent = uiTexts[lang].appsCount(apps.length);
  otherAppCount.textContent = uiTexts[lang].appsCount(otherApps.length);
}

function renderTexts(lang) {
  i18nNodes.forEach((node) => {
    const key = node.dataset.i18n;
    const text = uiTexts[lang][key];
    if (text) node.textContent = text;
  });
}

function applyLanguage(lang) {
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang;
  setActiveButton(lang);
  renderTexts(lang);
  renderApps(lang);
}

langButtons.forEach((button) => {
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.lang);
  });
});

applyLanguage(getLang());
