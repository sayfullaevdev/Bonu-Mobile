import type { ConfigSchema, ConfiguratorDraft, Money } from '../model/types';

export type ValidationResult = { ok: true } | { ok: false; errors: string[] };

export interface ConfiguratorRepository {
  getSchema(productId: string): Promise<ConfigSchema>;
  validateSelection(productId: string, draft: ConfiguratorDraft): Promise<ValidationResult>;
  previewPrice(productId: string, draft: ConfiguratorDraft): Promise<Money>;
}

