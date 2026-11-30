import bgames from '@/assets/arcade/bgames-3d.jpg.asset.json';
import crazygames from '@/assets/arcade/crazygames-3d.jpg.asset.json';
import danforun from '@/assets/arcade/danforun.jpg.asset.json';
import kizi from '@/assets/arcade/kizi-3d.jpg.asset.json';
import kongregate from '@/assets/arcade/kongregate-3d.jpg.asset.json';
import lagosLife from '@/assets/arcade/lagos-life-logo.png.asset.json';
import poki from '@/assets/arcade/poki-3d.jpg.asset.json';
import viverse from '@/assets/arcade/viverse.jpg.asset.json';
import webGames from '@/assets/arcade/web-games.jpg.asset.json';
import weekly from '@/assets/arcade/weekly-arcade-3d.jpg.asset.json';

/** External game collections members can open from the Arcade. Edit this list to add or remove games. A `game` entry plays inside the Arcade instead of opening a link. */
export type ArcadeLink = { id: string; name: string; url?: string; image?: string; tagline?: string; game?: 'match' };

export const arcadeLinks: ArcadeLink[] = [
  { id: 'bgames-3d', name: 'BGames 3D', url: 'https://www.bgames.com/3d-games/', image: bgames.url },
  { id: 'crazygames-3d', name: 'CrazyGames 3D', url: 'https://www.crazygames.com/t/3d', image: crazygames.url },
  { id: 'danforun', name: 'Danforun', url: 'https://danforun.com/', image: danforun.url },
  { id: 'kizi-3d', name: 'Kizi 3D', url: 'https://kizi.com/3d', image: kizi.url },
  { id: 'kongregate-3d', name: 'Kongregate 3D', url: 'https://www.kongregate.com/en/3d-games', image: kongregate.url },
  { id: 'lagos-life', name: 'Lagos Life', url: 'https://lagoslife.app/', image: lagosLife.url, tagline: 'Live your Lagos story.' },
  { id: 'poki-3d', name: 'Poki 3D', url: 'https://poki.com/en/3d', image: poki.url },
  { id: 'viverse', name: 'Viverse', url: 'https://www.viverse.com/', image: viverse.url },
  { id: 'web-games', name: 'Web Games', url: 'https://web-games.io/', image: webGames.url },
  { id: 'weekly-arcade-3d', name: 'Weekly Arcade 3D', url: 'https://weeklyarcade.games/games/3d/', image: weekly.url },
  { id: 'culture-match', name: 'Culture Match', game: 'match', tagline: 'Find your pairs. Find your rhythm.' },
];
