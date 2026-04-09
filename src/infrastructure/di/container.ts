import { env } from '@shared/config/env';
import { createFetchHttpClient } from '@shared/lib/http/HttpClient';
import { configuratorRepositoryMock } from '@features/configurator/api/repository.mock';
import { createConfiguratorRepositoryHttp } from '@features/configurator/api/repository.http';
import { mockProductRepository } from '@features/catalog/api/mockProductRepository';
import { createHttpProductRepository } from '@features/catalog/api/httpProductRepository';
import type { ConfiguratorRepository } from '@features/configurator/api/repository.interface';
import type { ProductRepository } from '@features/catalog/api/ProductRepository';

const useMock = env.USE_MOCK_API || !env.API_BASE_URL;

const http = !useMock ? createFetchHttpClient(env.API_BASE_URL) : null;

export const configuratorRepository: ConfiguratorRepository = useMock
  ? configuratorRepositoryMock
  : createConfiguratorRepositoryHttp(http!);

export const productRepository: ProductRepository = useMock
  ? mockProductRepository
  : createHttpProductRepository(http!);
