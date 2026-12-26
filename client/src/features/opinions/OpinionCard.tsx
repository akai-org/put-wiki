import { Card } from '@/components/ui/Card';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';

//export interface OpinionCardProps {

//}

export function OpinionCard() {
  return (
    <Card className="flex w-full flex-col gap-4 rounded-lg bg-foreground p-4 text-background shadow-md">
      <div className="flex flex-col">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Avatar className="size-7 rounded-full">
              <AvatarImage src="https://via.placeholder.com/50" />
            </Avatar>
            <span className="font-semibold">Jan Kowalski</span>
          </div>
          <div className="flex flex-col items-end gap-2">{new Date().toLocaleDateString()}</div>
        </div>
        <p>Laboratoria dr inz Lena Wolska 2024/25</p>
      </div>
      <p>Jasne zasady zaliczenia.</p>
      <div className="flex justify-between">
        <div className="flex gap-2">
          <Button onClick={() => console.log('Like button clicked')} variant="ghost">
            <ThumbsUp className="size-4" />
          </Button>
          <Button onClick={() => console.log('Dislike button clicked')} variant="ghost">
            <ThumbsDown className="size-4" />
          </Button>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Button variant="ghost">zglos</Button>
        </div>
      </div>
    </Card>
  );
}
