/* /knowledge.json — everything the voice guide may say, rebuilt from the site's own content on every build,
   so it can never drift from the pages. Ready for a future "Ask anything" backend (see README). */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import SITE from '../data/site.json';
import ABOUT from '../data/about.json';
import HOME from '../data/home.json';
import ANSWERS from '../data/voice-answers.json';

export const GET: APIRoute = async () => {
  const work = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
  const knowledge = {
    note: 'Only facts published on this site. Client work is shown as NDA-safe rebuilds with invented names and data.',
    person: { name: SITE.name, role: SITE.role, location: SITE.location, employer: SITE.employer },
    contact: SITE.contact,
    about: ABOUT,
    domains: HOME.domains,
    alsoWorkedOn: HOME.alsoWorkedOn,
    caseStudies: work.map(w => ({
      title: w.data.pageTitle,
      url: `${SITE.siteUrl}/work/${w.id}/`,
      card: w.data.cardTitle,
      summary: w.data.summary,
      description: w.data.description,
      facts: Object.fromEntries(w.data.meta)
    })),
    approvedAnswers: ANSWERS.map(a => a.answer)
  };
  return new Response(JSON.stringify(knowledge, null, 2), { headers: { 'Content-Type': 'application/json' } });
};
