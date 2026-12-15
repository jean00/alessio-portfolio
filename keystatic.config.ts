import { collection, config, fields, singleton } from '@keystatic/core';

/** Required plain text, rendered escaped by Astro. */
function text(label: string, multiline = false) {
  return fields.text({ label, multiline, validation: { isRequired: true } });
}

/** Restrict optional links to HTTPS and, for videos, supported providers. */
function link(label: string, video = false) {
  return fields.text({
    label,
    validation: {
      pattern: {
        regex: video
          ? /^(?:https:\/\/(?:(?:www\.|m\.)?(?:youtube\.com|instagram\.com)|youtu\.be)\/[^\s]+)?$/i
          : /^(?:https:\/\/[^\s/]+(?:\/\S*)?)?$/i,
        message: video ? 'Enter a YouTube or Instagram HTTPS URL.' : 'Enter an HTTPS URL.',
      },
    },
  });
}

/** Keep public paths consistent with the local upload directory. */
function image(label: string, folder: string, isRequired = false) {
  return fields.image({
    label,
    directory: `public/images/${folder}`,
    publicPath: `/images/${folder}/`,
    validation: { isRequired },
  });
}

/** Use an external policy when provided, otherwise show inline content. */
function policy(label: string) {
  return fields.object(
    {
      label: text('Label'),
      url: link('Policy URL (takes precedence)'),
      content: fields.text({ label: 'Policy text', multiline: true }),
    },
    { label },
  );
}

/** Configure labels separately from optional input hints. */
function formField(label: string) {
  return fields.object(
    {
      label: text('Label'),
      placeholder: fields.text({ label: 'Placeholder' }),
    },
    { label },
  );
}

const sections = [
  { label: 'About', value: 'about' },
  { label: 'Guitar lessons', value: 'lessons' },
  { label: 'My works', value: 'works' },
  { label: 'Contact', value: 'contact' },
] as const;

const heading = {
  label: text('Section label'),
  title: text('Heading'),
};
const ordered = {
  title: fields.slug({ name: { label: 'Title' } }),
  order: fields.integer({
    label: 'Display order',
    defaultValue: 1,
    validation: { isRequired: true, min: 1 },
  }),
};

export default config({
  storage: { kind: 'local' },
  // For Vercel, replace local storage after setting up the GitHub App and server adapter:
  // storage: { kind: 'github', repo: { owner: 'YOUR_OWNER', name: 'YOUR_REPO' } },
  singletons: {
    siteSettings: singleton({
      label: 'Site settings',
      path: 'src/content/site-settings',
      schema: {
        brand: text('Site name'),
        title: text('SEO title'),
        description: text('Meta description', true),
        navLabel: text('Navigation accessible name'),
        nav: fields.array(
          fields.object({
            label: text('Link label'),
            target: fields.select({ label: 'Section', options: sections, defaultValue: 'about' }),
          }),
          { label: 'Navigation links', itemLabel: (props) => props.fields.label.value },
        ),
        location: fields.text({ label: 'Footer location' }),
        copyright: fields.text({ label: 'Copyright' }),
        social: fields.array(
          fields.object({
            name: text('Platform name'),
            url: link('Profile URL'),
            icon: image('Icon', 'social', true),
          }),
          { label: 'Social links', itemLabel: (props) => props.fields.name.value },
        ),
        privacy: policy('Privacy policy'),
        cookies: policy('Cookie policy'),
        back: text('Back to top label'),
        arrow: image('Back to top icon', 'footer'),
      },
    }),
    landingPage: singleton({
      label: 'Landing page',
      path: 'src/content/landing-page',
      schema: {
        hero: fields.object(
          {
            eyebrow: text('Role'),
            title: text('Main heading (line breaks preserved)', true),
            subtitle: text('Subtitle', true),
            cta: text('Primary button'),
            target: fields.select({
              label: 'Button destination',
              options: sections,
              defaultValue: 'contact',
            }),
            secondary: fields.text({ label: 'Secondary link label' }),
            secondaryTarget: fields.select({
              label: 'Secondary destination',
              options: sections,
              defaultValue: 'about',
            }),
            image: image('Portrait', 'hero', true),
            alt: text('Portrait description'),
          },
          { label: 'Hero' },
        ),
        about: fields.object(
          {
            ...heading,
            bio: text('Biography (separate paragraphs with a blank line)', true),
            quote: fields.text({ label: 'Highlighted quote', multiline: true }),
            topics: fields.array(text('Topic'), {
              label: 'Topics',
              itemLabel: (props) => props.value,
            }),
          },
          { label: 'About' },
        ),
        pillarsIntro: fields.object(
          {
            ...heading,
            intro: text('Introduction', true),
          },
          { label: 'Pillars intro' },
        ),
        works: fields.object(
          {
            ...heading,
            videos: text('Video group title'),
            releases: text('Releases group title'),
          },
          { label: 'Showcase headings' },
        ),
        contact: fields.object(
          {
            ...heading,
            intro: text('Introduction', true),
            formLabel: text('Form accessible name'),
            name: formField('Name field'),
            email: formField('Email field'),
            message: formField('Message field'),
            submit: text('Send button'),
            note: text('Information / GDPR notice', true),
          },
          { label: 'Contact / Book a lesson' },
        ),
      },
    }),
  },
  collections: {
    pillars: collection({
      label: 'Teaching pillars',
      path: 'src/content/pillars/*',
      slugField: 'title',
      columns: ['title', 'order'],
      schema: {
        ...ordered,
        description: text('Description', true),
        explore: fields.text({ label: 'Highlighted topics' }),
        image: image('Card image', 'pillars'),
        alt: fields.text({ label: 'Image description' }),
      },
    }),
    showcase: collection({
      label: 'Showcase',
      path: 'src/content/showcase/*',
      slugField: 'title',
      columns: ['title', 'category', 'order'],
      schema: {
        ...ordered,
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Video', value: 'video' },
            { label: 'Music release', value: 'release' },
          ],
          defaultValue: 'video',
        }),
        video: link('Video URL (optional)', true),
        image: image('Preview', 'showcase', true),
        alt: fields.text({ label: 'Preview description (defaults to title)' }),
      },
    }),
  },
});
