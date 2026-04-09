import type { ImageSourcePropType } from 'react-native';

export type DiscoverIdeaCard = {
  id: string;
  image: ImageSourcePropType;
  title: string;
  cta: string;
};

export const DISCOVER_IDEA_CARDS: DiscoverIdeaCard[] = [
  {
    id: 'custom-cake',
    image: require('../../../../assets/banners/SectionB1.png'),
    title: 'Собери свой торт',
    cta: 'Начать',
  },
  {
    id: 'delivery',
    image: {
      uri: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=88',
    },
    title: 'Быстрая доставка',
    cta: 'Заказать',
  },
  {
    id: 'season',
    image: {
      uri: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=88',
    },
    title: 'Сезонные вкусы',
    cta: 'Смотреть',
  },
];
