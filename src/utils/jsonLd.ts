import type { FaqItem } from '../data/faq';
import { SITE_LINKS } from '../data/links';
import type { Project } from '../data/projects';
import type { TeamMember } from '../data/team';

export type JsonLdNode = Record<string, unknown>;

function normalizeSiteRoot(site: URL, base: string): string {
  const cleanBase = base.replace(/^\/|\/$/g, '');
  const path = cleanBase ? `/${cleanBase}/` : '/';
  return new URL(path, site).toString();
}

export function getOrgId(site: URL, base: string): string {
  return `${normalizeSiteRoot(site, base)}#organization`;
}

export function getWebsiteId(site: URL, base: string): string {
  return `${normalizeSiteRoot(site, base)}#website`;
}

// Convert DD.MM.YYYY display dates to ISO 8601 (YYYY-MM-DD) required by Schema.org
function toIsoDate(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const dmy = trimmed.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  return undefined;
}

export function buildBaseGraph(site: URL, base: string): JsonLdNode[] {
  const siteRoot = normalizeSiteRoot(site, base);
  const orgId = getOrgId(site, base);
  const websiteId = getWebsiteId(site, base);

  return [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: 'Перекладацька Братва',
      alternateName: 'Perekladatska Bratva',
      url: siteRoot,
      logo: {
        '@type': 'ImageObject',
        url: new URL('favicon.png', siteRoot).toString(),
      },
      email: SITE_LINKS.email,
      contactPoint: {
        '@type': 'ContactPoint',
        email: SITE_LINKS.email,
        contactType: 'customer support',
        availableLanguage: ['uk', 'en'],
      },
      sameAs: [
        SITE_LINKS.telegram,
        SITE_LINKS.youtube,
        SITE_LINKS.github,
        SITE_LINKS.lbkLauncher,
      ],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteRoot,
      name: 'Перекладацька Братва',
      alternateName: 'Perekladatska Bratva',
      inLanguage: ['uk', 'en'],
      publisher: { '@id': orgId },
    },
  ];
}

export function buildBreadcrumbList(
  site: URL,
  base: string,
  items: Array<{ name: string; path: string }>,
): JsonLdNode {
  const cleanBase = base.replace(/\/$/, '');
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => {
      const normalizedPath = entry.path.startsWith('/') ? entry.path : `/${entry.path}`;
      const withTrailingSlash = normalizedPath.endsWith('/') ? normalizedPath : `${normalizedPath}/`;
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        item: new URL(`${cleanBase}${withTrailingSlash}`, site).toString(),
      };
    }),
  };
}

export function buildFaqPage(items: FaqItem[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildProjectSchema(
  project: Project,
  options: {
    site: URL;
    base: string;
    pageUrl: string;
    imageUrl: string;
    description: string;
    updatedAt?: string;
  },
): JsonLdNode {
  const orgId = getOrgId(options.site, options.base);
  const gameAbout: JsonLdNode = {
    '@type': 'VideoGame',
    name: project.title,
    genre: project.genre.split(',').map((g) => g.trim()).filter(Boolean),
    datePublished: String(project.releaseYear),
    author: {
      '@type': 'Organization',
      name: project.developer,
    },
    publisher: {
      '@type': 'Organization',
      name: project.publisher,
    },
    sameAs: `https://store.steampowered.com/app/${project.steamAppId}/`,
  };

  const dateModified = toIsoDate(options.updatedAt);

  if (project.status === 'completed') {
    const primaryLink = project.links.find((link) => link.primary) ?? project.links[0];
    const datePublished = toIsoDate(project.releaseDate);

    return {
      '@type': 'SoftwareApplication',
      name: `Українізатор ${project.title}`,
      applicationCategory: 'GameApplication',
      operatingSystem: project.platforms.join(', '),
      inLanguage: 'uk',
      url: options.pageUrl,
      image: options.imageUrl,
      description: options.description,
      ...(datePublished ? { datePublished } : {}),
      ...(dateModified ? { dateModified } : {}),
      ...(primaryLink?.url ? { downloadUrl: primaryLink.url } : {}),
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'UAH',
        availability: 'https://schema.org/InStock',
      },
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      about: gameAbout,
    };
  }

  const dateCreated = toIsoDate(project.startDate);
  return {
    '@type': 'CreativeWork',
    name: `Українізатор ${project.title}`,
    inLanguage: 'uk',
    url: options.pageUrl,
    image: options.imageUrl,
    description: options.description,
    ...(dateCreated ? { dateCreated } : {}),
    ...(dateModified ? { dateModified } : {}),
    author: { '@id': orgId },
    publisher: { '@id': orgId },
    about: gameAbout,
  };
}

export function buildMemberProfilePage(
  member: TeamMember,
  options: {
    site: URL;
    base: string;
    pageUrl: string;
    roles: string[];
    description: string;
  },
): JsonLdNode {
  const orgId = getOrgId(options.site, options.base);
  const cleanBase = options.base.replace(/\/$/, '');
  const sameAs = (member.links ?? [])
    .map((link) => link.url)
    .filter((url) => /^https?:\/\//i.test(url));

  const person: JsonLdNode = {
    '@type': 'Person',
    '@id': `${options.pageUrl}#person`,
    name: member.name,
    url: options.pageUrl,
    jobTitle: options.roles.length > 0 ? options.roles.join(', ') : member.primaryRole,
    description: options.description,
    memberOf: { '@id': orgId },
    ...(member.avatar
      ? { image: new URL(`${cleanBase}${member.avatar}`, options.site).toString() }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return {
    '@type': 'ProfilePage',
    url: options.pageUrl,
    mainEntity: person,
  };
}

// Escape '<' so data strings can never prematurely close the <script> tag
export function serializeJsonLd(nodes: JsonLdNode[]): string {
  const payload = {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}
