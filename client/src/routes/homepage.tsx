import { createFileRoute } from '@tanstack/react-router';
import { Skeleton } from '@/components/ui/Skeleton';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { homePageQueries } from '@/features/homepage/api/homePageQueries';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowRight, Plus } from 'lucide-react';
import throwRouteError from '@/utils/throwRouteError';
import TableOfSubjects from '@/features/homepage/components/TableOfSubjects';
import SearchBar from '@/features/homepage/components/SearchBar';

export const Route = createFileRoute('/homepage')({
  component: HomePage,
  pendingComponent: HomePageSkeleton,
  loader: async ({ context: { queryClient } }) => {
    try {
      return queryClient.query({
        ...homePageQueries.page(),
      });
    } catch (error) {
      throwRouteError(error);
    }
  },
});

function HomePage() {
  const { data } = useSuspenseQuery(homePageQueries.page());
  return (
    <Container>
      <div className="pt-10">
        <div className="bg-inherit text-white">
          <p className="pb-2 text-3xl font-semibold">{data.title}</p>
          <p>{data.description}</p>
        </div>

        <Card className="mb-8 bg-white text-black">
          <SearchBar />
        </Card>
      </div>
      <div className="grid w-full grid-cols-1 gap-x-4 gap-y-0 md:grid-cols-7">
        <div className="mx-3 flex items-center justify-between md:col-span-5 md:col-start-1 md:row-start-1">
          <h2>Zajrzyj do przedmiotów</h2>
          <Button>Zobacz wszystkie</Button>
        </div>
        <div className="md:col-span-5 md:col-start-1 md:row-start-2">
          <Card className="mx-5.5 mt-2 mb-5.5 gap-0 overflow-hidden border-foreground bg-white p-0 text-black">
            <TableOfSubjects subjects={data.subjects} />
          </Card>
        </div>

        <Card className="m-5.5 bg-foreground text-black md:col-span-2 md:col-start-6 md:row-start-2">
          <p className=" m-3 flex items-center gap-2 font-semibold text-black">
            <Plus /> Twoja wiedza się przyda
          </p>
          <p className=" m-3 text-sm text-muted-foreground">{data.opinionDescription}</p>
          <Button className="m-3">
            {' '}
            <ArrowRight /> Dodaj opinię
          </Button>
        </Card>
      </div>
    </Container>
  );
}

function HomePageSkeleton() {
  return (
    <Container>
      <div aria-busy="true" aria-label="Loading home page" className="animate-pulse py-6">
        <div className="m-3 flex flex-col gap-3">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-5 w-full max-w-2xl" />
          <Skeleton className="h-5 w-4/5 max-w-xl" />
        </div>

        <Card className="px-6">
          <Skeleton className="h-11 w-full" />
        </Card>

        <div className="m-3 flex items-center justify-between gap-4">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-9 w-48" />
        </div>

        <Card>
          <div className="px-6">
            <div className="grid grid-cols-4 border-b pb-3">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-20" />
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-5 w-20" />
            </div>

            {[1, 2, 3].map((row) => (
              <div
                className="grid grid-cols-4 items-center border-b py-4 last:border-b-0"
                key={row}
              >
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-12" />
                <Skeleton className="h-5 w-24" />
              </div>
            ))}
          </div>
        </Card>

        <Skeleton className="m-3 h-9 w-36" />
      </div>
    </Container>
  );
}
