import { Card, CardContent } from '@/components/ui/Card';
import type { BaseInfo } from '../../schemas/baseInfoSchema';
import { LecturerPortrait } from '../LecturerPortrait';

export default function BaseInfoCard({ ...baseInfo }: BaseInfo) {
  return (
    <Card>
      <CardContent className="flex flex-row gap-4">
        <LecturerPortrait
          className="size-12 text-base md:size-20 md:text-2xl lg:size-28 lg:text-3xl"
          name={baseInfo.name}
          photoUrl={baseInfo.photoUrl}
          shape="circle"
        />

        <div className="flex flex-col text-primary-foreground">
          <p className="text-xl font-medium">{baseInfo.title}</p>
          <p className="text-3xl font-bold">{baseInfo.name}</p>
          <div className="text-sm text-muted-foreground">tag: Informatyka, Kryptografia</div>
        </div>
      </CardContent>
    </Card>
  );
}
