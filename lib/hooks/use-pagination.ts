'use client';

import { useState } from 'react';

interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
}

export function usePagination(initialPageSize: number = 10) {
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    pageSize: initialPageSize,
    totalPages: 1,
    totalItems: 0,
  });

  const goToPage = (page: number) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: page }));
    }
  };

  const nextPage = () => {
    goToPage(pagination.currentPage + 1);
  };

  const prevPage = () => {
    goToPage(pagination.currentPage - 1);
  };

  const setPageSize = (size: number) => {
    setPagination((prev) => ({ ...prev, pageSize: size, currentPage: 1 }));
  };

  const updateTotalItems = (total: number) => {
    const totalPages = Math.ceil(total / pagination.pageSize);
    setPagination((prev) => ({
      ...prev,
      totalItems: total,
      totalPages,
    }));
  };

  const reset = () => {
    setPagination({
      currentPage: 1,
      pageSize: initialPageSize,
      totalPages: 1,
      totalItems: 0,
    });
  };

  return {
    ...pagination,
    goToPage,
    nextPage,
    prevPage,
    setPageSize,
    updateTotalItems,
    reset,
    hasNextPage: pagination.currentPage < pagination.totalPages,
    hasPrevPage: pagination.currentPage > 1,
  };
}
