'use client';

import { memo, useMemo, useRef } from 'react';

import type { DinosaurMetadata } from '@/types/DinosaurMetadata';

import { DinoGrid } from '@/components/dinodex/DinoGrid';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Spinner } from '@/components/ui/spinner';
import { usePaginationScroll } from '@/hooks/usePaginationScroll';

type PaginatedDinoGridProps = {
  dinosaurs: DinosaurMetadata[];
  itemsPerPage?: number;
};

export const PaginatedDinoGrid = memo(function PaginatedDinoGrid({
  dinosaurs,
  itemsPerPage = 50,
}: PaginatedDinoGridProps) {
  const scrollAreaRef = useRef<HTMLDivElement | null>(null);

  const {
    currentItems,
    currentPage,
    totalPages,
    startIndex,
    handlePageChange,
    handleNextPage,
    handlePreviousPage,
    isFirstPage,
    isLastPage,
    isChangingPage,
  } = usePaginationScroll(dinosaurs, itemsPerPage, scrollAreaRef);

  const paginationItems = useMemo(() => {
    const items = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(i);
      }
    } else {
      items.push(1);

      if (currentPage <= 3) {
        for (let i = 2; i <= 4; i++) {
          items.push(i);
        }
        items.push('ellipsis');
        items.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        items.push('ellipsis');
        for (let i = totalPages - 3; i <= totalPages - 1; i++) {
          items.push(i);
        }
        items.push(totalPages);
      } else {
        items.push('ellipsis');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          items.push(i);
        }
        items.push('ellipsis');
        items.push(totalPages);
      }
    }

    return items;
  }, [currentPage, totalPages]);

  return (
    <div className="relative" ref={scrollAreaRef}>
      {isChangingPage && (
        <div className="flex h-[600px] max-h-[calc(100vh-17rem)] items-center justify-center pr-4">
          <Spinner />
        </div>
      )}
      <DinoGrid dinosaurs={currentItems} />
      {totalPages > 1 && (
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="px-2 text-sm whitespace-nowrap text-gray-500 sm:px-0 dark:text-gray-400">
            Showing {startIndex + 1}-{startIndex + currentItems.length} of {dinosaurs.length} dinosaurs
          </div>
          <div className="overflow-x-auto" id="pagination-controls">
            <Pagination>
              <PaginationContent className="flex-wrap justify-center lg:justify-start">
                <PaginationItem>
                  <PaginationPrevious
                    className={isFirstPage ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    onClick={handlePreviousPage}
                  />
                </PaginationItem>

                {paginationItems.map((value, index) => (
                  <PaginationItem key={value === 'ellipsis' ? `ellipsis-${index}` : `page-${value}`}>
                    {typeof value !== 'number' ? (
                      <PaginationEllipsis />
                    ) : (
                      <PaginationLink
                        className="min-w-8 cursor-pointer text-xs sm:min-w-10 sm:text-sm"
                        isActive={currentPage === value}
                        onClick={() => handlePageChange(value)}
                      >
                        {value}
                      </PaginationLink>
                    )}
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    className={isLastPage ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                    onClick={handleNextPage}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      )}
    </div>
  );
});
