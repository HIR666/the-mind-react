import { axiosClient } from './axiosClient';
export const gameCategories = { all: 'كل الألعاب', family: 'عائلية', party: 'للمجموعة', strategy: 'استراتيجية', classic: 'كلاسيكية', cooperative: 'تعاونية' } as const;
export interface ManagedBoardGame {
  id: number; slug: string; name: string; name_en: string; aliases: string; category: Exclude<keyof typeof gameCategories, 'all'>;
  players: string; minutes: string; difficulty: string; description: string; art: 'cards' | 'chess' | 'blocks' | 'map';
  image_url: string | null; is_published: boolean; sort_order: number;
}
export async function fetchBoardGames(signal?: AbortSignal) {
  const body = await axiosClient.get<unknown, { data: ManagedBoardGame[] }>('/boardgames', { signal, withCredentials: false, timeout: 15000 });
  if (!Array.isArray(body.data) || !body.data.every(game => typeof game.id === 'number' && typeof game.name === 'string' && typeof game.description === 'string' && typeof game.aliases === 'string' && game.category in gameCategories)) throw new Error('Invalid board-game response');
  return body.data;
}

