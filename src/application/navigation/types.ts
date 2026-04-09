import type { NavigatorScreenParams } from '@react-navigation/native';

/** Каталог → конфигуратор (общий поток для вкладок «Главная» и «Конструктор»). */
export type CatalogFlowParamList = {
  Catalog: undefined;
  Configurator: { productId: string };
};

export type HomeStackParamList = {
  HomeMain: undefined;
} & CatalogFlowParamList;

export type CartStackParamList = {
  CartMain: undefined;
};

export type ProfileStackParamList = {
  Profile: undefined;
};

export type MainTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList> | undefined;
  Constructor: NavigatorScreenParams<CatalogFlowParamList> | undefined;
  Cart: NavigatorScreenParams<CartStackParamList> | undefined;
  Profile: NavigatorScreenParams<ProfileStackParamList> | undefined;
};

/** @deprecated Используйте MainTabParamList — корень навигации — табы. */
export type RootStackParamList = MainTabParamList;

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- RN типы для useNavigation()
    interface RootParamList extends MainTabParamList {}
  }
}
