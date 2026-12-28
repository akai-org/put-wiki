import type { Meta, StoryObj } from '@storybook/react-vite';
import { withAppProvidersDecorator } from '@/tests/utils/withAppProvidersDecorator';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../Pagination';

const meta = {
  title: 'Components/UI/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  decorators: [withAppProvidersDecorator],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled to="/lecturers" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive to="/lecturers">
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink search={{ page: 2 }} to="/lecturers">
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink search={{ page: 3 }} to="/lecturers">
            3
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext search={{ page: 2 }} to="/lecturers" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};

export const MiddlePageActive: Story = {
  render: () => (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious search={{ page: 4 }} to="/lecturers" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink to="/lecturers">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink isActive search={{ page: 5 }} to="/lecturers">
            5
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink search={{ page: 6 }} to="/lecturers">
            6
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext search={{ page: 6 }} to="/lecturers" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
};
