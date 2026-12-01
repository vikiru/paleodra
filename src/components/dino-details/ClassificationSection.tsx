import type { ClassificationInfo } from '@/types/ClassificationInfo';

import { ClassificationTable } from '@/components/dino-details/ClassificationTable';

type ClassificationSectionProps = {
  classificationInfo: ClassificationInfo;
};

export function ClassificationSection({ classificationInfo }: ClassificationSectionProps) {
  return (
    <section className="mt-12 space-y-6" id="classification-section">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Classification</h2>
      <ClassificationTable classificationInfo={classificationInfo} />
    </section>
  );
}
