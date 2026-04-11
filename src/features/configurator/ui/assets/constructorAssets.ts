import type { ImageSourcePropType } from 'react-native';

/**
 * В RN `require()` для локальных ассетов не может быть динамическим.
 * Поэтому держим явные мапы — это и удобно для масштабирования (добавили файл → добавили ключ).
 */
/* eslint-disable @typescript-eslint/no-require-imports -- RN assets must use static require() */

export type ShapeKey =
  | 'classic_round'
  | 'classic_square'
  | 'double_barrel'
  | 'heart'
  | 'mini_cake'
  | 'sheet'
  | 'small_heart'
  | 'small_standard'
  | 'standard';

export type FlavorKey = 'vanilla' | 'nutella' | 'pistachio' | 'red_velvet' | 'choco_crunch' | 'cinnamon' | 'fruits';

export type StepKey = 'shape' | 'flavor' | 'color' | 'toppings' | 'print';

export const STEP_ICONS: Record<StepKey, ImageSourcePropType> = {
  shape: require('../../../../../assets/constructors/icons/shape.png'),
  flavor: require('../../../../../assets/constructors/icons/flavor.png'),
  color: require('../../../../../assets/constructors/icons/color.png'),
  // В наборе нет отдельной иконки топпингов — используем print как замену
  toppings: require('../../../../../assets/constructors/icons/print.png'),
  print: require('../../../../../assets/constructors/icons/print.png'),
};

export const SHAPE_CARDS: Record<ShapeKey, ImageSourcePropType> = {
  classic_round: require('../../../../../assets/constructors/images/shapes/classic_round.png'),
  classic_square: require('../../../../../assets/constructors/images/shapes/classic_square.png'),
  double_barrel: require('../../../../../assets/constructors/images/shapes/double_barrel.png'),
  heart: require('../../../../../assets/constructors/images/shapes/heart.png'),
  mini_cake: require('../../../../../assets/constructors/images/shapes/mini_cake.png'),
  sheet: require('../../../../../assets/constructors/images/shapes/sheet.png'),
  small_heart: require('../../../../../assets/constructors/images/shapes/small_heart.png'),
  small_standard: require('../../../../../assets/constructors/images/shapes/small_standard.png'),
  standard: require('../../../../../assets/constructors/images/shapes/standard.png'),
};

export const FLAVOR_CARDS: Record<FlavorKey, ImageSourcePropType> = {
  vanilla: require('../../../../../assets/constructors/images/flavors/vanilla.png'),
  nutella: require('../../../../../assets/constructors/images/flavors/nutella.png'),
  pistachio: require('../../../../../assets/constructors/images/flavors/pistachio.png'),
  red_velvet: require('../../../../../assets/constructors/images/flavors/red_velvet.png'),
  choco_crunch: require('../../../../../assets/constructors/images/flavors/choco_crunch.png'),
  cinnamon: require('../../../../../assets/constructors/images/flavors/cinnamon.png'),
  fruits: require('../../../../../assets/constructors/images/flavors/fruits.png'),
};

export type CakeView = 'front' | 'top' | 'cut';

function cakeBasePath(shape: ShapeKey, view: CakeView) {
  // Базовые файлы лежат как `assets/constructors/cakes/<shape>/<view>.png`
  switch (shape) {
    case 'classic_round':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/classic_round/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/classic_round/top.png')
          : require('../../../../../assets/constructors/cakes/classic_round/cut.png');
    case 'classic_square':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/classic_square/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/classic_square/top.png')
          : require('../../../../../assets/constructors/cakes/classic_square/cut.png');
    case 'double_barrel':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/double_barrel/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/double_barrel/top.png')
          : require('../../../../../assets/constructors/cakes/double_barrel/cut.png');
    case 'heart':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/heart/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/heart/top.png')
          : require('../../../../../assets/constructors/cakes/heart/cut.png');
    case 'mini_cake':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/mini_cake/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/mini_cake/top.png')
          : require('../../../../../assets/constructors/cakes/mini_cake/cut.png');
    case 'sheet':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/sheet/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/sheet/top.png')
          : require('../../../../../assets/constructors/cakes/sheet/cut.png');
    case 'small_heart':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/small_heart/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/small_heart/top.png')
          : require('../../../../../assets/constructors/cakes/small_heart/cut.png');
    case 'small_standard':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/small_standard/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/small_standard/top.png')
          : require('../../../../../assets/constructors/cakes/small_standard/cut.png');
    case 'standard':
      return view === 'front'
        ? require('../../../../../assets/constructors/cakes/standard/front.png')
        : view === 'top'
          ? require('../../../../../assets/constructors/cakes/standard/top.png')
          : require('../../../../../assets/constructors/cakes/standard/cut.png');
  }
}

function cakeFlavorLayerPath(shape: ShapeKey, view: CakeView, flavor: FlavorKey): ImageSourcePropType | undefined {
  // Flavor layers live at: `assets/constructors/cakes/<shape>/flavors/<fronts|tops|cuts>/<flavor>.png`
  const isFront = view === 'front';
  const isTop = view === 'top';

  switch (shape) {
    case 'classic_round':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_round/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_round/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/classic_round/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_round/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_round/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/classic_round/flavors/cuts/nutella.png');
        case 'pistachio':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_round/flavors/fronts/pistachio.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_round/flavors/tops/pistachio.png')
              : require('../../../../../assets/constructors/cakes/classic_round/flavors/cuts/pistachio.png');
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_round/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_round/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/classic_round/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_round/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_round/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/classic_round/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_round/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_round/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/classic_round/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_round/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_round/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/classic_round/flavors/cuts/fruits.png');
      }
    case 'classic_square':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_square/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_square/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/classic_square/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_square/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_square/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/classic_square/flavors/cuts/nutella.png');
        case 'pistachio':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_square/flavors/fronts/pistachio.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_square/flavors/tops/pistachio.png')
              : require('../../../../../assets/constructors/cakes/classic_square/flavors/cuts/pistachio.png');
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_square/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_square/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/classic_square/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_square/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_square/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/classic_square/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_square/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_square/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/classic_square/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/classic_square/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/classic_square/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/classic_square/flavors/cuts/fruits.png');
      }
    case 'double_barrel':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/double_barrel/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/double_barrel/flavors/cuts/nutella.png');
        case 'pistachio':
          return isFront
            ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/fronts/pistachio.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/tops/pistachio.png')
              : require('../../../../../assets/constructors/cakes/double_barrel/flavors/cuts/pistachio.png');
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/double_barrel/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/double_barrel/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/double_barrel/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/double_barrel/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/double_barrel/flavors/cuts/fruits.png');
      }
    case 'heart':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/heart/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/heart/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/heart/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/heart/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/heart/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/heart/flavors/cuts/nutella.png');
        case 'pistachio':
          return isFront
            ? require('../../../../../assets/constructors/cakes/heart/flavors/fronts/pistachio.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/heart/flavors/tops/pistachio.png')
              : require('../../../../../assets/constructors/cakes/heart/flavors/cuts/pistachio.png');
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/heart/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/heart/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/heart/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/heart/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/heart/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/heart/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/heart/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/heart/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/heart/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/heart/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/heart/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/heart/flavors/cuts/fruits.png');
      }
    case 'mini_cake':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/mini_cake/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/mini_cake/flavors/cuts/nutella.png');
        case 'pistachio':
          return isFront
            ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/fronts/pistachio.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/tops/pistachio.png')
              : require('../../../../../assets/constructors/cakes/mini_cake/flavors/cuts/pistachio.png');
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/mini_cake/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/mini_cake/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/mini_cake/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/mini_cake/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/mini_cake/flavors/cuts/fruits.png');
      }
    case 'sheet':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/sheet/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/sheet/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/sheet/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/sheet/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/sheet/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/sheet/flavors/cuts/nutella.png');
        case 'pistachio':
          // Some sheet flavors are missing for certain views in assets; fallback to no flavor layer.
          return view === 'cut' ? require('../../../../../assets/constructors/cakes/sheet/flavors/cuts/pistachio.png') : undefined;
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/sheet/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/sheet/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/sheet/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/sheet/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/sheet/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/sheet/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/sheet/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/sheet/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/sheet/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/sheet/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/sheet/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/sheet/flavors/cuts/fruits.png');
      }
    case 'small_heart':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_heart/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_heart/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/small_heart/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_heart/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_heart/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/small_heart/flavors/cuts/nutella.png');
        case 'pistachio':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_heart/flavors/fronts/pistachio.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_heart/flavors/tops/pistachio.png')
              : require('../../../../../assets/constructors/cakes/small_heart/flavors/cuts/pistachio.png');
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_heart/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_heart/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/small_heart/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_heart/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_heart/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/small_heart/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_heart/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_heart/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/small_heart/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_heart/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_heart/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/small_heart/flavors/cuts/fruits.png');
      }
    case 'small_standard':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_standard/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_standard/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/small_standard/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_standard/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_standard/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/small_standard/flavors/cuts/nutella.png');
        case 'pistachio':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_standard/flavors/fronts/pistachio.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_standard/flavors/tops/pistachio.png')
              : require('../../../../../assets/constructors/cakes/small_standard/flavors/cuts/pistachio.png');
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_standard/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_standard/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/small_standard/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_standard/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_standard/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/small_standard/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_standard/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_standard/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/small_standard/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/small_standard/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/small_standard/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/small_standard/flavors/cuts/fruits.png');
      }
    case 'standard':
      switch (flavor) {
        case 'vanilla':
          return isFront
            ? require('../../../../../assets/constructors/cakes/standard/flavors/fronts/vanilla.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/standard/flavors/tops/vanilla.png')
              : require('../../../../../assets/constructors/cakes/standard/flavors/cuts/vanilla.png');
        case 'nutella':
          return isFront
            ? require('../../../../../assets/constructors/cakes/standard/flavors/fronts/nutella.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/standard/flavors/tops/nutella.png')
              : require('../../../../../assets/constructors/cakes/standard/flavors/cuts/nutella.png');
        case 'pistachio':
          return isFront
            ? require('../../../../../assets/constructors/cakes/standard/flavors/fronts/pistachio.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/standard/flavors/tops/pistachio.png')
              : require('../../../../../assets/constructors/cakes/standard/flavors/cuts/pistachio.png');
        case 'red_velvet':
          return isFront
            ? require('../../../../../assets/constructors/cakes/standard/flavors/fronts/red_velvet.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/standard/flavors/tops/red_velvet.png')
              : require('../../../../../assets/constructors/cakes/standard/flavors/cuts/red_velvet.png');
        case 'choco_crunch':
          return isFront
            ? require('../../../../../assets/constructors/cakes/standard/flavors/fronts/choco_crunch.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/standard/flavors/tops/choco_crunch.png')
              : require('../../../../../assets/constructors/cakes/standard/flavors/cuts/choco_crunch.png');
        case 'cinnamon':
          return isFront
            ? require('../../../../../assets/constructors/cakes/standard/flavors/fronts/cinnamon.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/standard/flavors/tops/cinnamon.png')
              : require('../../../../../assets/constructors/cakes/standard/flavors/cuts/cinnamon.png');
        case 'fruits':
          return isFront
            ? require('../../../../../assets/constructors/cakes/standard/flavors/fronts/fruits.png')
            : isTop
              ? require('../../../../../assets/constructors/cakes/standard/flavors/tops/fruits.png')
              : require('../../../../../assets/constructors/cakes/standard/flavors/cuts/fruits.png');
      }
  }
}

/**
 * Растровая текстура слоя цвета (`color_layer/<view>.png`) — как на вебе перед multiply SVG.
 * Размеры совпадают с базовым PNG той же формы/ракурса.
 */
export function getColorLayerTextureSource(shape: ShapeKey, view: CakeView): ImageSourcePropType | undefined {
  switch (shape) {
    case 'classic_round':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/classic_round/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/classic_round/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/classic_round/color_layer/cut.png');
      }
    case 'classic_square':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/classic_square/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/classic_square/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/classic_square/color_layer/cut.png');
      }
    case 'double_barrel':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/double_barrel/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/double_barrel/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/double_barrel/color_layer/cut.png');
      }
    case 'heart':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/heart/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/heart/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/heart/color_layer/cut.png');
      }
    case 'mini_cake':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/mini_cake/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/mini_cake/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/mini_cake/color_layer/cut.png');
      }
    case 'sheet':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/sheet/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/sheet/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/sheet/color_layer/cut.png');
      }
    case 'small_heart':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/small_heart/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/small_heart/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/small_heart/color_layer/cut.png');
      }
    case 'small_standard':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/small_standard/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/small_standard/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/small_standard/color_layer/cut.png');
      }
    case 'standard':
      switch (view) {
        case 'front':
          return require('../../../../../assets/constructors/cakes/standard/color_layer/front.png');
        case 'top':
          return require('../../../../../assets/constructors/cakes/standard/color_layer/top.png');
        case 'cut':
          return require('../../../../../assets/constructors/cakes/standard/color_layer/cut.png');
      }
    default:
      return undefined;
  }
}

/**
 * Вкусные слои пока включаем только для пары форм в UI (чтобы не раздувать файл).
 * Для продакшена стоит расширить на все формы или построить генератор карты.
 */
/**
 * Raster слои превью: база + вкус. Цвет глазури — отдельным SVG поверх (см. CakePreview + color_layer_svg.json),
 * иначе PNG вкуса перекрывал бы tint и «цвет пропадал» после выбора вкуса.
 */
export function getCakeLayerSources(args: { shape: ShapeKey; view: CakeView; flavor?: FlavorKey }) {
  const base = cakeBasePath(args.shape, args.view);
  const layers: ImageSourcePropType[] = [base];
  if (args.flavor) {
    const flavorLayer = cakeFlavorLayerPath(args.shape, args.view, args.flavor);
    if (flavorLayer) layers.push(flavorLayer);
  }
  return layers;
}

