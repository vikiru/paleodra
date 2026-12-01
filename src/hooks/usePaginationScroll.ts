import { useCallback, useEffect, useRef, useState } from 'react';

import { type PaginationData, usePagination } from '@/hooks/usePagination';

type PaginationScrollData<T> = PaginationData<T> & {
  handlePageChange: (page: number) => void;
  handleNextPage: () => void;
  handlePreviousPage: () => void;
  isChangingPage: boolean;
};

export function usePaginationScroll<T>(
  items: T[],
  itemsPerPage: number = 50,
  scrollAreaRef?: React.RefObject<HTMLDivElement | null>,
): PaginationScrollData<T> {
  const pagination = usePagination<T>(items, itemsPerPage);
  const { goToPage, nextPage, previousPage, resetToFirstPage } = pagination;
  const previousItemsRef = useRef<T[]>([]);
  const [isChangingPage, setIsChangingPage] = useState(false);

  const scrollToTop = useCallback(() => {
    if (scrollAreaRef?.current) {
      const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [scrollAreaRef]);

  const handlePageChange = useCallback(
    (page: number) => {
      setIsChangingPage(true);
      goToPage(page);
      scrollToTop();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      // Brief loading state for smooth transition
      setTimeout(() => setIsChangingPage(false), 300);
    },
    [goToPage, scrollToTop],
  );

  const handleNextPage = useCallback(() => {
    setIsChangingPage(true);
    nextPage();
    scrollToTop();
    setTimeout(() => setIsChangingPage(false), 300);
  }, [nextPage, scrollToTop]);

  const handlePreviousPage = useCallback(() => {
    setIsChangingPage(true);
    previousPage();
    scrollToTop();
    setTimeout(() => setIsChangingPage(false), 300);
  }, [previousPage, scrollToTop]);

  useEffect(() => {
    if (previousItemsRef.current !== items) {
      resetToFirstPage();
      scrollToTop();
      previousItemsRef.current = items;
    }
  }, [items, resetToFirstPage, scrollToTop]);

  return {
    ...pagination,
    handlePageChange,
    handleNextPage,
    handlePreviousPage,
    isChangingPage,
  };
}
