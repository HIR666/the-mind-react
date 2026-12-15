import { AccessTimeRounded, ApartmentRounded, CheckRounded, CoffeeOutlined, DirectionsBusOutlined, EmojiEventsOutlined, GroupsOutlined, MenuBookOutlined, RestaurantOutlined, SchoolOutlined, SportsEsportsOutlined, SportsTennisOutlined, StyleOutlined } from '@mui/icons-material';
import type { ReactNode } from 'react';
const icons: Record<string, ReactNode> = {
  '🎳': <SportsTennisOutlined />, '🎲': <StyleOutlined />, '☕': <CoffeeOutlined />,
  '🍔': <RestaurantOutlined />, '🥪': <RestaurantOutlined />, '🥤': <CoffeeOutlined />,
  '🏆': <EmojiEventsOutlined />, '🎮': <SportsEsportsOutlined />, '👩‍🏫': <SchoolOutlined />,
  '👟': <CheckRounded />, '🚌': <DirectionsBusOutlined />, '🎨': <MenuBookOutlined />,
  '🧑‍🤝‍🧑': <GroupsOutlined />, '⏰': <AccessTimeRounded />, '🏫': <ApartmentRounded />,
};
export function ContentIcon({ value }: { value: ReactNode }) {
  return typeof value === 'string' ? icons[value] ?? <CheckRounded /> : value;
}
