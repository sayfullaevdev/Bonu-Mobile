import { useQuery } from '@tanstack/react-query';
import { productRepository } from '@infrastructure/di/container';

export function useProducts() {
  return useQuery({
    queryKey: ['catalog', 'products'],
    queryFn: () => productRepository.listProducts(),
  });
}
