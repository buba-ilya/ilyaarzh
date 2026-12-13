// GAFFER page at /gaffer: one block per project, in this order.
// Stills are paths in src/assets, e.g. 'gaffer/my-project/still-1.jpg'. The grid adapts
// to how many there are (1–6); a portrait ratio puts them all in one row.

import { assetsIn } from '../lib/media';
import { stillsIn, type RolePage } from './role-page';

const stills = stillsIn('gaffer');
const orderedStills = (folder: string, order: number[]) => {
  const files = assetsIn(`gaffer/${folder}`);
  return order.map((n) => files[n - 1]).filter(Boolean);
};

export const gaffer: RolePage = {
  role: 'GAFFER',
  description: 'Ilya Arzhinovsky — gaffer',

  projects: [
    {
      title: 'ULTIMA',
      credits: 'Commercial · DoP Danya Komarov',
      link: 'https://www.instagram.com/p/DacfrqaDKBG/',
      ratio: '4/5',
      stills: stills('ultima', 6),
    },
    {
      title: 'ROZALIA — BOLSHE NE POYMAESH',
      credits: 'Music video · DoP Danya Komarov',
      link: 'https://youtu.be/_LK-Hs24x1k',
      ratio: '3/2',
      stills: stills('rosalia', 6),
    },
    {
      title: 'YANDEX MARKET',
      credits: 'Commercial · DoP Danya Komarov',
      link: 'https://vimeo.com/1254959719?share=copy&fl=sv&fe=ci',
      ratio: '2/1',
      stills: orderedStills('Yandex_Market', [6, 2, 3, 4, 5, 1]),
    },
    {
      title: 'AMINA PIRMANOVA',
      credits: 'YouTube · DoP Ivan Krasikov',
      link: 'https://youtu.be/6IEiCSMN0Y0',
      stills: stills('amina-yt', 6),
    },
    {
      title: 'BLAGODUSHIE',
      credits: 'Short film · DoP Danya Komarov',
      link: '',
      ratio: '3840/1976',
      stills: orderedStills('blagodushie', [6, 2, 3, 4, 5, 1]),
    },
    {
      title: 'SUDEAL — BLESS MODE',
      credits: 'Music video · DoP Lev Margera',
      link: 'https://youtu.be/gF3eUHOWT_s',
      ratio: '19/10',
      stills: stills('sudeal-bless', 6),
    },
    {
      title: 'MOLODOY PLATON — AP',
      credits: 'Music video · DoP Lev Margera',
      link: 'https://youtu.be/ivo0vpo6XWY',
      stills: stills('molodoy-platon', 5),
    },
    {
      title: 'SUDEAL — MTV',
      credits: 'Music video · DoP Lev Margera',
      link: 'https://youtu.be/Fd98BB42X2A',
      stills: stills('sudeal-mtv', 5),
    },
  ],
};
