/**
 * Палитра: #FFFFFF · #FEF5E4 · #352E57 · #847AB9.
 */
export const tokens = {
  colors: {
    /** Полотно экрана */
    bg: '#FFFFFF',
    /** Фон нижнего таб-бара (тёмная «плашка») */
    tabBar: '#352E57',
    /** Активная вкладка на тёмном таб-баре */
    tabBarActive: '#FEF5E4',
    /** Неактивные иконки/подписи на тёмном таб-баре */
    tabBarInactive: 'rgba(255, 255, 255, 0.52)',
    /** Карточки, листы, модалки */
    surface: '#FFFFFF',
    /** Вторичные панели, выделенные строки — лёгкий лиловый туман */
    surface2: '#EEE8F7',
    /** Основной «чернильный» для текста и сильных блоков */
    text: '#352E57',
    /** Лаванда — вторичный текст, иконки, акценты */
    muted: '#847AB9',
    /** Заливка основных кнопок и ярких акцентов */
    accent: '#847AB9',
    /** Полоса доставки / hero на тёмном фоне */
    headerBar: '#352E57',
    /** Текст и иконки на headerBar */
    onHeader: '#FFFFFF',
    onHeaderMuted: 'rgba(255, 255, 255, 0.78)',
    /** Текст на accent и тёмных кнопках */
    onPrimary: '#FFFFFF',
    /** Разделители — смесь крема и лаванды */
    border: '#D8CFE8',
    /** Ошибки */
    danger: '#9B2335',
    /** Скелетоны */
    skeleton: '#E4DFEC',
  },
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    pill: 999,
  },
  space: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 32,
    8: 40,
  },
  typography: {
    heading: { fontSize: 22, fontWeight: '400' as const, fontFamily: 'Roboto_800ExtraBold' },
    title: { fontSize: 18, fontWeight: '400' as const, fontFamily: 'Roboto_700Bold' },
    body: { fontSize: 15, fontWeight: '400' as const, fontFamily: 'Roboto_500Medium' },
    caption: { fontSize: 13, fontWeight: '400' as const, fontFamily: 'Roboto_500Medium' },
  },
} as const;

export type Space = keyof typeof tokens.space;
