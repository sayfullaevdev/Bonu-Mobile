import type { ConfigDTO } from '@shared/contracts/configurator';

export type Money = { cents: number; currency: string };

export type ConfigChoice = {
  id: string;
  label: string;
  priceModifierCents: number;
  metadata?: Record<string, unknown>;
};

export type ConfigGroup = {
  id: string;
  title: string;
  min: number;
  max: number;
  choices: ConfigChoice[];
  resetsOnChange?: string[];
};

export type ConfigSchema = {
  productId: string;
  version: string;
  basePriceCents: number;
  currency: string;
  groups: ConfigGroup[];
};

export type Selection = Record<string, string[]>;

export type ConfiguratorDraft = {
  selection: Selection;
  schemaVersion?: string;
};

export type SchemaDTO = ConfigDTO;

