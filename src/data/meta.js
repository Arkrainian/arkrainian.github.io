import { resumeData } from './resumeData';
import { work } from './work';

export const SITE = 'https://arkrainian.github.io';
export const SITE_NAME = 'Krish’s Domain';
export const REPLY_TIME = 'two days';

const ROUTES = {
  '/': [SITE_NAME, 'Black hole simulators, flight models and machine learning projects by Krish, a high school student in Los Angeles.'],
  '/projects': ['Work', 'Every project by Krish: a black hole ray tracer, a Su-57 flight model, N-body gravity, machine learning and games.'],
  '/record': ['Record', 'Experience, leadership, education and awards, including LA Metro, UC Irvine, CyberPatriot and PULSE Astrophysics.'],
  '/resume': ['Résumé', 'Krish’s one-page résumé, ready to print or save as a PDF.'],
  '/resume-2': ['Academic résumé', 'Krish’s one-page academic résumé, ready to print or save as a PDF.'],
  '/contact': ['Contact', `Write to Krish about a simulation, a game or something that flies. Replies come within ${REPLY_TIME}.`],
  '/privacy': ['Privacy', 'What this site collects, which is very little, and which outside services it uses.'],
  '/thanks': ['Message sent', 'Your message is on its way to Krish.', true],
  '/login': ['Sign in', 'Site administration.', true],
  '/mfa': ['Verify', 'Site administration.', true],
  '/admin': ['Admin', 'Site administration.', true],
};

const clean = (path) => path.replace(/\/+$/, '') || '/';

export function metaFor(pathname) {
  const path = clean(pathname);
  const url = `${SITE}${path === '/' ? '/' : `${path}/`}`;
  const project = work.find((p) => path === `/projects/${p.id}`);
  const image = `${SITE}/og.jpg`;
  if (project) {
    return {
      path, url, image, name: project.name, title: `${project.name} | ${SITE_NAME}`, description: project.description,
      crumbs: [['Home', '/'], ['Work', '/projects'], [project.name, path]],
    };
  }
  const role = resumeData.leadership.find((r) => path === `/leadership/${r.slug}`);
  if (role) {
    return {
      path, url, image, name: role.name, title: `${role.name} | ${SITE_NAME}`,
      description: `${role.role}${role.place === role.name ? '' : `, ${role.place}`}. ${role.line}.`,
      crumbs: [['Home', '/'], ['Record', '/record'], [role.name, path]],
    };
  }
  const [name, description, noindex = false] = ROUTES[path] ?? ['Page not found', 'This page does not exist.', true];
  return {
    path, url, image, name, description, noindex,
    title: path === '/' ? SITE_NAME : `${name} | ${SITE_NAME}`,
    crumbs: path === '/' ? [] : [['Home', '/'], [name, path]],
  };
}

export const allRoutes = [...Object.keys(ROUTES), ...work.map((p) => `/projects/${p.id}`), ...resumeData.leadership.map((r) => `/leadership/${r.slug}`)];

export function schemaFor(meta) {
  const person = {
    '@type': 'Person', '@id': `${SITE}/#krish`, name: 'Krish', alternateName: ['Arkrainian', 'Acrowbatics100'], url: `${SITE}/`,
    sameAs: ['https://github.com/Arkrainian', 'https://www.youtube.com/@Acrowbatics100'],
    knowsAbout: ['Computational physics', 'General relativity', 'Flight simulation', 'Machine learning'],
  };
  const graph = [person, { '@type': 'WebSite', '@id': `${SITE}/#site`, name: SITE_NAME, url: `${SITE}/`, author: { '@id': person['@id'] } }];
  if (meta.crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: meta.crumbs.map(([name, path], i) => ({
        '@type': 'ListItem', position: i + 1, name, item: `${SITE}${path === '/' ? '/' : `${path}/`}`,
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
