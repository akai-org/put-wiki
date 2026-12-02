import { createFileRoute } from '@tanstack/react-router';
import { Button } from '@/components/ui/Button';
import { useLogin } from '@/features/auth/api/useLogin';
import welcomeCat from '@/assets/graphics/cats/welcomeCat.png';
export const Route = createFileRoute('/')({
  component: Home,
});

function Home() {
  const { mutate: login, isPending } = useLogin();

  return (
    <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-15 py-10 md:grid-cols-[1fr_1.2fr] lg:px-16">
      <div className="flex flex-col items-center gap-6 text-center md:items-start md:gap-7 md:text-left">
        <div className="flex w-full max-w-lg flex-col items-center gap-4 md:items-start md:gap-4.5">
          <h1 className="font-serif text-5xl leading-none font-normal tracking-normal md:text-7xl">
            Vivamus porttitor ornare malesuada.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-foreground/90 md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vestibulum arcu a
            lorem dignissim, a aliquam ipsum finibus.
          </p>
        </div>
        <div>
          <Button
            className="cursor-pointer self-center md:self-start"
            disabled={isPending}
            onClick={() => login()}
            size="cta"
            variant="cta"
          >
            {isPending ? 'Logowanie...' : 'Zaloguj przez USOS'}
          </Button>
        </div>
      </div>
      <div className="flex justify-center md:justify-end">
        <img
          alt=""
          aria-hidden="true"
          className="pointer-events-none h-auto max-h-[50dvh] w-full max-w-sm object-contain select-none sm:max-w-72 md:max-h-[75dvh] md:max-w-lg lg:max-w-xl xl:max-w-2xl"
          src={welcomeCat}
        />
      </div>
      <div />
    </div>
  );
}
