import type { ImageSourcePropType } from 'react-native';

/** Слайды баннера: `image` — `require('...')` для локальных файлов или `{ uri: 'https://...' }`. */

export type HomeBannerSlide = {
  id: string;
  image: ImageSourcePropType;
  text: string;
};

export const HOME_BANNER_SLIDES: HomeBannerSlide[] = [
  {
    id: '1',
    // Metro: локальный ассет; для ImageBackground нужен number | { uri }, не строка в `uri`
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- RN asset
    image: require('../../../../assets/banners/1.png'),
    text: 'Открылись! Создай торт сейчас',
  },
  {
    id: '2',
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- RN asset
    image: require('../../../../assets/banners/2.png'),
    text: 'Свежие ингредиенты',
  },
  {
    id: '3',
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- RN asset
    image: require('../../../../assets/banners/3.png'),
    text: 'Доставка бережно',
  },
  {
    id: '4',
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- RN asset
    image: require('../../../../assets/banners/4.png'),
    text: 'Твой дизайн — в центре',
  },
];
