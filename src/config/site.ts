export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface Social {
  type: 'instagram' | 'facebook' | 'vimeo' | 'youtube' | 'telegram' | 'email';
  url: string;
}

export const site = {
  name: 'ILYA ARZHINOVSKY',
  role: 'CINEMATOGRAPHER',
  url: 'https://ilyaarzhinovsky.com',
  description: 'Ilya Arzhinovsky — cinematographer',

  nav: [
    { label: 'WORK', href: '/work' },
    { label: 'ABOUT', href: '/' },
    // Side work, kept a step back from the cinematography. An empty href makes it a toggle.
    {
      label: 'MORE',
      href: '',
      children: [
        { label: 'COLOR', href: '/colorist' },
        { label: 'LIGHTING', href: '/gaffer' },
        { label: 'PHOTO', href: '/photo' },
      ],
    },
  ] as NavItem[],

  // An empty url hides the icon.
  socials: [
    { type: 'telegram', url: 'https://t.me/ilyaarzh' },
    { type: 'instagram', url: 'https://www.instagram.com/ilyaarzh/' },
    { type: 'email', url: 'mailto:arzhinovsk@gmail.com' },
    { type: 'vimeo', url: 'https://vimeo.com/ilyaarzh' },
    { type: 'facebook', url: '' },
    { type: 'youtube', url: '' },
  ] as Social[],

  about: {
    // vimeo.com/ilyaarzh/showreel2026 redirects here; the numeric id is what embeds.
    showreel: 'https://vimeo.com/1234513679',
    photo: 'photo_2026-10-15 22.46.39.jpeg', // square portrait in src/assets; empty -> hidden
    intro: {
      name: 'Ilya Arzhinovsky',
      // One string per paragraph; links may be written as <a href="…">…</a>.
      bio: [
        'I’m Ilya Arzhinovsky, a cinematographer based in Moscow. I graduated from film school, where I studied cinematography.',
        'I love the whole process of making a film. Digging through references, talking through ideas, sketching storyboards and figuring out how to light a scene. I particularly enjoy prep and scouting locations. But my favorite part is still being on set.',
        'I’m drawn to natural, honest images and a camera that feels alive, but I never stick to one look. I love exploring different visual styles, and you’ll see that range throughout my work. I also have a soft spot for film and have shot a few projects on 8mm.',
        'I shoot commercials, music videos, fashion films, narrative films and documentaries.',
        'I also work as a <a href="/colorist">colorist</a> and <a href="/gaffer">gaffer</a>, and <a href="/photo">shoot stills</a>.',
        'Available for projects worldwide.',
      ],
    },
    representedBy: {
      show: false,
      name: 'AGENCY',
      url: '',
      logo: '', // empty -> SOON 204/70
    },
  },

  projectNav: false,

  analytics: { umamiWebsiteId: '' }, // empty -> script is not injected
};
