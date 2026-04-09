import type { ConfigDTO } from '@shared/contracts/configurator';
import type { ConfigSchema } from '../model/types';

export function mapConfigDTOToDomain(dto: ConfigDTO): ConfigSchema {
  return {
    productId: dto.productId,
    version: dto.version,
    basePriceCents: dto.basePriceCents,
    currency: dto.currency,
    groups: dto.groups.map((g) => ({
      id: g.id,
      title: g.title,
      min: g.min,
      max: g.max,
      resetsOnChange: g.resetsOnChange,
      choices: g.choices.map((c) => ({
        id: c.id,
        label: c.label,
        priceModifierCents: c.priceModifierCents,
        metadata: c.metadata,
      })),
    })),
  };
}

