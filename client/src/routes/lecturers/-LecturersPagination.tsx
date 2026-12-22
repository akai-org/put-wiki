import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';
import { getPaginationRange } from '@/utils';

interface LecturersPaginationProps {
  currentPage: number;
  totalPages: number;
}

export function LecturersPagination({ currentPage, totalPages }: LecturersPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const items = getPaginationRange(currentPage, totalPages);
  const isFirstPage = currentPage <= 1;
  const isLastPage = currentPage >= totalPages;

  return (
    <Pagination className="pt-2">
      <PaginationContent className="flex-wrap justify-center">
        <PaginationItem>
          <PaginationPrevious
            disabled={isFirstPage}
            search={(prev) => ({ ...prev, page: Math.max(1, currentPage - 1) })}
            to="/lecturers"
          />
        </PaginationItem>

        {items.map((item, index) => (
          <PaginationItem key={item === 'ellipsis' ? `ellipsis-${index}` : `page-${item}`}>
            {item === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                activeOptions={{ exact: true }}
                search={(prev) => ({ ...prev, page: item })}
                to="/lecturers"
              >
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            disabled={isLastPage}
            search={(prev) => ({ ...prev, page: Math.min(totalPages, currentPage + 1) })}
            to="/lecturers"
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
