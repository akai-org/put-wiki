import type { Subject } from '../schemas/subjectSchema';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/Table';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Star } from 'lucide-react';
import getOpinionsLabel from '../utils/opinionsLabel';

export default function TableOfSubjects({ subjects }: { subjects: Subject[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-b border-border hover:bg-transparent">
          <TableHead className="bg-foreground py-4 text-lg text-background" colSpan={4}>
            Wybrane przedmioty
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subjects.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4}>
              <p>Brak przedmiotów do wyświetlenia</p>
            </TableCell>
          </TableRow>
        ) : (
          subjects.map((subject) => (
            <TableRow className="border-border" key={subject.courseSlug}>
              <TableCell>
                <p>{subject.name}</p>
                <p>{subject.description}</p>
              </TableCell>
              <TableCell>Semestr {subject.semester}</TableCell>
              <TableCell>
                {subject.rating === 0 ? (
                  <p>Brak ocen</p>
                ) : (
                  <p className="flex items-center gap-1">
                    <Star className="size-4 fill-yellow-400 text-yellow-400" /> {subject.rating}/5
                  </p>
                )}
                {getOpinionsLabel(subject.numberOfOpinions)}
              </TableCell>
              <TableCell>
                <Link params={{ slug: subject.courseSlug }} to="/courses/$slug">
                  <ArrowUpRight className="ml-2 size-4" />
                </Link>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
