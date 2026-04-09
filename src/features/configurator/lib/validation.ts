import { configDTOSchema } from '@shared/contracts/configurator';
import type { ConfigDTO } from '@shared/contracts/configurator';

export function parseConfigDTO(input: unknown): ConfigDTO {
  return configDTOSchema.parse(input);
}

