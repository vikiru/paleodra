import { Card, CardContent, CardDescription } from '@/components/ui/card';

type StatsCardProps = {
  value: string;
  label: string;
};

export default function StatsCard({ value, label }: StatsCardProps) {
  return (
    <Card className="bg-background">
      <CardContent className="p-6 text-center">
        <div className="mb-2 text-3xl font-bold text-primary">{value}</div>
        <CardDescription className="text-sm font-medium text-muted-foreground sm:text-base">{label}</CardDescription>
      </CardContent>
    </Card>
  );
}
