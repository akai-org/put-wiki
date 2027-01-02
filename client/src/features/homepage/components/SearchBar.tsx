import { Input } from '@/components/ui/Input';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/DropdownMenu';

export default function SearchBar() {
  return (
    <div className="m-4 grid gap-3">
      <div className="grid grid-cols-7 gap-3">
        <Input
          className="col-span-6 min-w-0 shadow-none"
          placeholder="Wpisz nazwę przedmiotu lub imię prowadzącego"
        />
        <Button className="col-span-1 shrink-0">
          <ArrowRight /> Wyszukaj
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
        <SemesterFilter />
        <SortFilter />
      </div>
    </div>
  );
}

function SemesterFilter() {
  const [semester, setSemester] = useState('');

  return (
    <div className="flex items-center gap-2">
      <p>Semestr</p>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button className="bg-white shadow-none dark:bg-white" variant="outline">
            {semester || 'Wybierz semestr'} <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setSemester('1')}>1</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSemester('2')}>2</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSemester('3')}>3</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSemester('4')}>4</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSemester('5')}>5</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSemester('6')}>6</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSemester('7')}>7</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function SortFilter() {
  const [sortType, setSortType] = useState('nazwy A-Z');

  return (
    <div className="flex items-center gap-2">
      <p>Sortuj wg</p>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button className="bg-white shadow-none dark:bg-white" variant="outline">
            {sortType} <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => setSortType('nazwy A-Z')}>nazwy A-Z</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortType('nazwy Z-A')}>nazwy Z-A</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortType('ocen')}>ocen</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setSortType('liczby opinii')}>
            liczby opinii
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
