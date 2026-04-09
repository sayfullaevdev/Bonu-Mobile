import type { ConfiguratorRepository } from './repository.interface';
import type { ConfigDTO } from '@shared/contracts/configurator';
import { parseConfigDTO } from '../lib/validation';
import { mapConfigDTOToDomain } from '../lib/mappers';
import type { ConfiguratorDraft } from '../model/types';
import { computeLocalPrice } from '../model/pricing';

const mockConfigDTOByProductId: Record<string, ConfigDTO> = {
  cake_01: {
    productId: 'cake_01',
    version: '2026-04-07',
    // Для конструктора: базовую цену задаёт выбранная форма (shape),
    // чтобы при смене формы сумма не "плюсовалась", а заменялась.
    // Все суммы в UZS * 100 (в UI делится на 100).
    basePriceCents: 0,
    currency: 'UZS',
    groups: [
      {
        id: 'shape',
        title: 'Форма',
        min: 1,
        max: 1,
        resetsOnChange: ['flavor', 'color', 'toppings'],
        choices: [
          {
            id: 'classic_round',
            label: 'Классический круг',
            priceModifierCents: 2100000, // 21 000 UZS
            metadata: { imageKey: 'shape:classic_round', subtitle: 'На 12–16 человек', details: '1.6 kg | 8x3' },
          },
          {
            id: 'classic_square',
            label: 'Классический квадрат',
            priceModifierCents: 2200000, // 22 000 UZS
            metadata: { imageKey: 'shape:classic_square', subtitle: 'На 12–16 человек', details: '1.7 kg | 8x3' },
          },
          {
            id: 'double_barrel',
            label: 'Двойной ярус',
            priceModifierCents: 2800000, // 28 000 UZS
            metadata: { imageKey: 'shape:double_barrel', subtitle: 'На 18–24 человека', details: '2.6 kg' },
          },
          {
            id: 'small_standard',
            label: 'Маленький стандарт',
            priceModifierCents: 1500000, // 15 000 UZS
            metadata: {
              imageKey: 'shape:small_standard',
              subtitle: 'На 5–8 человек',
              details: '1 kg | 6x3',
              badge: 'Хит',
            },
          },
          {
            id: 'mini_cake',
            label: 'Мини торт',
            priceModifierCents: 1200000, // 12 000 UZS
            metadata: { imageKey: 'shape:mini_cake', subtitle: 'На 2–4 человека', details: '1/2 kg | 4x3' },
          },
          {
            id: 'small_heart',
            label: 'Маленькое сердце',
            priceModifierCents: 1400000, // 14 000 UZS
            metadata: { imageKey: 'shape:small_heart', subtitle: 'На 5–8 человек', details: '1 kg | 6x3' },
          },
          {
            id: 'sheet',
            label: 'Лист',
            priceModifierCents: 2600000, // 26 000 UZS
            metadata: { imageKey: 'shape:sheet', subtitle: 'На 16–22 человека', details: '2.2 kg' },
          },
          { id: 'standard', label: 'Стандарт', priceModifierCents: 1800000, metadata: { imageKey: 'shape:standard', subtitle: 'На 14–18 человек', details: '1.8 kg | 6x6' } }, // 18 000 UZS
          { id: 'heart', label: 'Сердце', priceModifierCents: 1900000, metadata: { imageKey: 'shape:heart', subtitle: 'Для особых моментов', details: '1.2 kg' } }, // 19 000 UZS
        ],
      },
      {
        id: 'flavor',
        title: 'Вкус',
        min: 1,
        max: 1,
        choices: [
          { id: 'vanilla', label: 'Ваниль', priceModifierCents: 0, metadata: { imageKey: 'flavor:vanilla' } },
          { id: 'nutella', label: 'Нутелла', priceModifierCents: 150000, metadata: { imageKey: 'flavor:nutella' } }, // +1 500 UZS
          { id: 'pistachio', label: 'Фисташка', priceModifierCents: 220000, metadata: { imageKey: 'flavor:pistachio' } }, // +2 200 UZS
          { id: 'red_velvet', label: 'Красный бархат', priceModifierCents: 180000, metadata: { imageKey: 'flavor:red_velvet' } }, // +1 800 UZS
          { id: 'choco_crunch', label: 'Шоко-кранч', priceModifierCents: 160000, metadata: { imageKey: 'flavor:choco_crunch' } }, // +1 600 UZS
          { id: 'cinnamon', label: 'Корица', priceModifierCents: 120000, metadata: { imageKey: 'flavor:cinnamon' } }, // +1 200 UZS
          { id: 'fruits', label: 'Фрукты', priceModifierCents: 90000, metadata: { imageKey: 'flavor:fruits' } }, // +900 UZS
        ],
      },
      {
        id: 'color',
        title: 'Цвет',
        min: 0,
        max: 1,
        choices: [
          { id: 'white', label: 'Белый', priceModifierCents: 0, metadata: { swatch: '#FFFFFF' } },
          { id: 'sky', label: 'Голубой', priceModifierCents: 0, metadata: { swatch: '#BFE9FF' } },
          { id: 'mint', label: 'Мятный', priceModifierCents: 0, metadata: { swatch: '#CFE7C6' } },
          { id: 'blush', label: 'Розовый', priceModifierCents: 0, metadata: { swatch: '#F6C7CF' } },
          { id: 'lemon', label: 'Жёлтый', priceModifierCents: 0, metadata: { swatch: '#FFE08A' } },

          { id: 'cream', label: 'Кремовый', priceModifierCents: 0, metadata: { swatch: '#F7E2C7' } },
          { id: 'cyan', label: 'Бирюзовый', priceModifierCents: 0, metadata: { swatch: '#29C5E6' } },
          { id: 'green', label: 'Зелёный', priceModifierCents: 0, metadata: { swatch: '#63B86B' } },
          { id: 'peach', label: 'Персиковый', priceModifierCents: 0, metadata: { swatch: '#F6B3A6' } },
          { id: 'orange', label: 'Оранжевый', priceModifierCents: 0, metadata: { swatch: '#F59E3A' } },

          { id: 'sand', label: 'Песочный', priceModifierCents: 0, metadata: { swatch: '#F2D1A3' } },
          { id: 'navy', label: 'Синий', priceModifierCents: 0, metadata: { swatch: '#264B7F' } },
          { id: 'lime', label: 'Лайм', priceModifierCents: 0, metadata: { swatch: '#47B94A' } },
          { id: 'pink', label: 'Фуксия', priceModifierCents: 0, metadata: { swatch: '#FF6FB4' } },
          { id: 'red', label: 'Красный', priceModifierCents: 0, metadata: { swatch: '#D43C3C' } },

          { id: 'caramel', label: 'Карамель', priceModifierCents: 0, metadata: { swatch: '#D9A874' } },
          { id: 'lavender', label: 'Лаванда', priceModifierCents: 0, metadata: { swatch: '#D9D2F2' } },
          { id: 'violet', label: 'Фиолетовый', priceModifierCents: 0, metadata: { swatch: '#A184C9' } },
          { id: 'magenta', label: 'Малиновый', priceModifierCents: 0, metadata: { swatch: '#D14D86' } },
          { id: 'pipette', label: 'Пипетка', priceModifierCents: 0, metadata: { swatch: '#F6C7CF', isPicker: true } },
        ],
      },
      {
        id: 'toppings',
        title: 'Топпинги',
        min: 0,
        max: 3,
        choices: [
          // В продакшене эти элементы будут приходить с бэкенда.
          { id: 'witches_dont_age', label: 'Ведьмы не стареют', priceModifierCents: 250, metadata: { imageKey: 'topping:witches_dont_age' } },
          { id: 'berries', label: 'Ягоды', priceModifierCents: 200 },
          { id: 'sprinkles', label: 'Посыпка', priceModifierCents: 50 },
        ],
      },
      {
        id: 'print',
        title: 'Надпись',
        min: 0,
        max: 1,
        choices: [{ id: 'enabled', label: 'Добавить надпись', priceModifierCents: 300 }],
      },
    ],
  },
};

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

function getSchemaOrThrow(productId: string) {
  const dto = mockConfigDTOByProductId[productId];
  if (!dto) throw new Error(`Неизвестный товар: ${productId}`);
  return mapConfigDTOToDomain(parseConfigDTO(dto));
}

export const configuratorRepositoryMock: ConfiguratorRepository = {
  async getSchema(productId) {
    await delay(120);
    return getSchemaOrThrow(productId);
  },

  async validateSelection(_productId, draft: ConfiguratorDraft) {
    await delay(30);
    if (!draft.selection || typeof draft.selection !== 'object') {
      return { ok: false, errors: ['Некорректный выбор опций'] };
    }
    return { ok: true };
  },

  async previewPrice(productId, draft) {
    await delay(60);
    const schema = getSchemaOrThrow(productId);
    return { cents: computeLocalPrice(schema, draft.selection), currency: schema.currency };
  },
};
