import { Clock, Footprints, HelpCircle, Utensils } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { memo } from 'react';

import type { DinosaurMetadata } from '@/types/DinosaurMetadata';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type DinoCardProps = {
  dino: DinosaurMetadata & { isUndiscovered?: boolean };
};

export const DinoCard = memo(function DinoCard({ dino }: DinoCardProps) {
  const isUndiscovered = dino.isUndiscovered || false;

  return (
    <Card
      className={`group relative overflow-hidden border-border/10 bg-background/30 ${isUndiscovered ? 'opacity-75' : ''} pt-0`}
    >
      {/* Image Section */}
      <CardContent className="px-0">
        <div className="aspect-video w-full">
          {isUndiscovered ? (
            <div className="flex h-full w-full items-center justify-center bg-muted/50">
              <HelpCircle className="h-16 w-16 text-muted-foreground/50" />
            </div>
          ) : (
            <div className="relative h-full w-full">
              {dino.imageURL ? (
                <Image alt={dino.name} className="rounded-t-xl" fill src={dino.imageURL} />
              ) : (
                <div className="h-full w-full rounded-t-xl bg-muted/20" />
              )}
            </div>
          )}
        </div>
        {!isUndiscovered && (
          <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/30 to-transparent opacity-0" />
        )}
      </CardContent>

      {/* Content Section */}
      <CardHeader className="px-4 pb-2">
        <CardTitle className="font-heading text-lg leading-tight font-bold sm:text-xl">
          {isUndiscovered ? (
            <span className="text-muted-foreground">Undiscovered Species</span>
          ) : (
            <Link
              className="transition-colors after:absolute after:inset-0 hover:text-primary"
              href={`/dinos/${dino.id}`}
            >
              {dino.name}
            </Link>
          )}
        </CardTitle>
        <CardDescription className="flex items-center text-xs text-muted-foreground capitalize sm:text-xs">
          <Clock className="mr-1 h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3" />
          <span>
            {isUndiscovered || dino.temporalRange === 'Unknown' ? 'Unknown Era' : dino.temporalRange || 'Unknown'}
          </span>
        </CardDescription>
      </CardHeader>

      {/* Badges */}
      <CardContent className="px-4 pt-0">
        <div className="flex items-start gap-1.5 sm:gap-2">
          <Badge className="shrink-0 capitalize" variant={isUndiscovered ? 'outline' : 'default'}>
            <Utensils className="mr-1.5 h-3 w-3" />
            <span className="max-w-20 truncate sm:max-w-none">{isUndiscovered ? 'Unknown' : dino.diet}</span>
          </Badge>
          <Badge className="shrink-0 capitalize" variant={isUndiscovered ? 'outline' : 'secondary'}>
            <Footprints className="mr-1.5 h-3 w-3" />
            <span className="max-w-20 truncate sm:max-w-none">{isUndiscovered ? 'Unknown' : dino.locomotionType}</span>
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
});
