import { useEffect } from 'react';

import searchIndexData from '@/data/searchIndex.json';
import { useSearchStore } from '@/store/searchStore';

export function useSearchInitializer() {
  const initializeSearch = useSearchStore((state) => state.initializeSearch);
  const isInitialized = useSearchStore((state) => state.isInitialized);

  useEffect(() => {
    if (!isInitialized) {
      initializeSearch(searchIndexData);
    }
  }, [initializeSearch, isInitialized]);

  return { isInitialized };
}
