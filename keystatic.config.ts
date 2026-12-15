import { config, fields, collection, singleton } from '@keystatic/core';

const text = (label: string, description?: string) => fields.text({ label, description });
const para = (label: string, description?: string) => fields.text({ label, description, multiline: true });
const list = (label: string, description?: string) => fields.array(fields.text({ label: 'Item' }), { label, description, itemLabel: (p) => p.value });
const titled = (label: string, opts: { min?: number; max?: number } = {}) =>
  fields.array(fields.object({ title: text('Title'), text: para('Text') }), {
    label, itemLabel: (p) => p.fields.title.value, validation: opts.min ? { length: opts } : undefined,
  });
const order = fields.integer({ label: 'Order', description: 'Lower numbers show first.', defaultValue: 0 });
const seo = (label: string) => fields.object({ title: text('Title'), description: para('Description') }, { label });

export default config({
  // Local files while developing; GitHub login and commits on the live site.
  storage: process.env.NODE_ENV === 'development'
    ? { kind: 'local' }
    : { kind: 'github', repo: 'jp-pacho-ts/zankai-official' },
  ui: { brand: { name: 'ZANKAI' } },
  singletons: {
    settings: singleton({
      label: 'Site settings', path: 'content/settings',
      schema: {
        founderName: text('Founder name'),
        bio: para('Short bio', 'Shown on the About page under "This is who you\'ll be working with."'),
        photo: fields.image({ label: 'Founder photo', directory: 'public/img/me', publicPath: '/img/me/' }),
        email: text('Email'),
        phone: text('Phone', 'e.g. +63 917 123 4567'),
        messenger: fields.url({ label: 'Messenger link', description: 'e.g. https://m.me/yourpage' }),
        viber: text('Viber link', 'e.g. viber://chat?number=%2B639171234567'),
        whatsapp: fields.url({ label: 'WhatsApp link', description: 'e.g. https://wa.me/639171234567' }),
        location: text('Location', 'City, Country. The city alone is used in a few places.'),
        takingProjects: fields.checkbox({ label: 'Taking new projects', defaultValue: true }),
      },
    }),
    home: singleton({
      label: 'Home', path: 'content/home',
      schema: {
        heroLines: fields.array(fields.text({ label: 'Line' }), { label: 'Hero headline lines', description: 'Exactly 3 lines.', itemLabel: (p) => p.value, validation: { length: { min: 3, max: 3 } } }),
        subheading: para('Subheading'),
        whyText: para('"Why ZANKAI" text'),
        compareRows: fields.array(fields.object({ question: text('Question'), agency: text('A typical agency'), zankai: text('ZANKAI') }), { label: 'Comparison table rows', itemLabel: (p) => p.fields.question.value }),
        serviceSummaries: fields.array(fields.object({ title: text('Title'), text: para('Summary'), points: list('Points') }), { label: 'Service summaries', itemLabel: (p) => p.fields.title.value }),
        processSteps: titled('Process steps (exactly 4)', { min: 4, max: 4 }),
        ctaHeading: text('Closing call to action heading'),
        ctaText: text('Closing call to action text', 'Followed by "For more detail, use the full project brief."'),
      },
    }),
    about: singleton({
      label: 'About', path: 'content/about',
      schema: { story: para('Story'), howIWork: titled('How I work'), whatYouGet: titled('What you get'), skills: list('Skills') },
    }),
    contact: singleton({
      label: 'Contact', path: 'content/contact',
      schema: {
        intro: para('Intro text'),
        budgetOptions: list('Budget options'),
        timelineOptions: list('Timeline options'),
        nextSteps: titled('"What happens next" steps, after the fixed first step'),
      },
    }),
    seo: singleton({
      label: 'SEO', path: 'content/seo',
      schema: { home: seo('Home'), work: seo('Work'), services: seo('Services'), about: seo('About'), contact: seo('Contact') },
    }),
  },
  collections: {
    services: collection({
      label: 'Services', path: 'content/services/*', slugField: 'title',
      schema: {
        title: fields.slug({ name: { label: 'Title' }, slug: { label: 'Anchor', description: 'Used in the page link, e.g. /services#design' } }),
        summary: para('Summary'),
        included: list("What's included"),
        goodFor: list('Good for'),
        youGet: list('What you get'),
        startingPrice: text('Starting price', 'e.g. ₱15,000'),
        timeline: text('Typical timeline', 'e.g. 2 to 5 weeks'),
        order,
      },
    }),
    packages: collection({
      label: 'Pricing packages', path: 'content/packages/*', slugField: 'name',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        price: text('Starting price', 'e.g. ₱35,000, ₱100,000+ or ₱2,500/mo'),
        included: list("What's included"),
        timeline: text('Timeline'),
        featured: fields.checkbox({ label: 'Featured', description: 'Marks it "Most popular".' }),
        order,
      },
    }),
    projects: collection({
      label: 'Projects', path: 'content/projects/*', slugField: 'name',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        type: text('Type', 'e.g. Online store'),
        brief: para('Brief'),
        designedFor: text('Designed for'),
        includes: text('Includes'),
        images: fields.array(fields.image({ label: 'Image', directory: 'public/img/projects', publicPath: '/img/projects/', validation: { isRequired: true } }), { label: 'Screenshots', description: 'First: desktop (16:10). Second, optional: phone (9:19).' }),
        url: text('Address shown in the browser bar', 'e.g. northline.shop'),
        liveUrl: fields.url({ label: 'Live URL' }),
        isSample: fields.checkbox({ label: 'Sample project', description: 'Shows the "sample project" label.' }),
        order,
      },
    }),
    testimonials: collection({
      label: 'Testimonials', path: 'content/testimonials/*', slugField: 'name',
      schema: {
        quote: para('Quote'),
        name: fields.slug({ name: { label: 'Name' } }),
        business: text('Business'),
        photo: fields.image({ label: 'Photo', directory: 'public/img/testimonials', publicPath: '/img/testimonials/' }),
        project: fields.relationship({ label: 'Project', collection: 'projects' }),
      },
    }),
    faq: collection({
      label: 'FAQ', path: 'content/faq/*', slugField: 'question',
      schema: { question: fields.slug({ name: { label: 'Question' } }), answer: para('Answer'), order },
    }),
  },
});
