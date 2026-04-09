/** UI-копирайт по умолчанию (русский). */

export const ru = {
  nav: {
    catalog: 'Каталог',
    cart: 'Корзина',
    configurator: 'Сборка',
    home: 'Главная',
    tabHome: 'Главная',
    tabConstructor: 'Конструктор',
    tabCart: 'Корзина',
    tabProfile: 'Профиль',
    profile: 'Профиль',
  },
  profile: {
    title: 'Профиль',
    subtitle: 'Аккаунт и настройки',
    placeholder: 'Скоро здесь появятся заказы и данные профиля.',
  },
  home: {
    title: 'Конфигуратор товара',
    subtitle: 'Архитектура по фичам · моки и API через DI',
    browseCatalog: 'Смотреть каталог',
    openCart: 'Корзина',
    banner: {
      startCta: 'Начать',
      a11yCarousel: 'Промо-баннеры, листайте вбок',
    },
    discover: {
      sectionTitle: 'Новые идеи',
    },
  },
  catalog: {
    title: 'Каталог',
    loadError: 'Не удалось загрузить каталог',
    retry: 'Повторить',
    a11yList: 'Список товаров',
  },
  product: {
    fromPrice: 'от',
    a11yOpen: (name: string) => `Открыть: ${name}`,
  },
  cart: {
    title: 'Корзина',
    emptyTitle: 'Корзина пуста',
    emptyHint: 'Соберите товар в каталоге и добавьте в корзину.',
    toCatalog: 'В каталог',
    subtotal: 'Промежуточно',
    clear: 'Очистить корзину',
    continue: 'Продолжить покупки',
    remove: 'Удалить',
    a11yList: 'Список позиций в корзине',
  },
  configurator: {
    productTitle: (productId: string) => (productId === 'cake_01' ? 'Торт на заказ' : `Товар ${productId}`),
    schemaVersion: (version: string, step: string) => `Схема v${version} · Шаг ${step}`,
    loadError: 'Не удалось загрузить конфигуратор',
    retry: 'Повторить',
    prev: 'Назад',
    next: 'Далее',
    review: 'Проверить',
    addToCart: 'В корзину',
    back: 'К каталогу',
  },
  price: {
    calculating: 'Считаем…',
    unavailable: 'Цена недоступна',
    total: 'Итого',
  },
  errorBoundary: {
    title: 'Что-то пошло не так',
  },
  optionPicker: {
    max: (n: number) => ` (макс. ${n})`,
  },
} as const;
