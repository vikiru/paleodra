import Link from 'next/link';

import { Logo } from '@/components/layout/Logo';
import { Separator } from '@/components/ui/separator';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-border/60">
      <div className="w-full px-2 py-6 sm:px-4">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3 lg:items-center">
          <div className="flex flex-col space-y-3">
            <Logo />
            <p className="text-sm text-muted-foreground sm:text-base">
              Your gateway to the prehistoric world. Discover, learn, and explore the fascinating age of dinosaurs.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="mt-2 lg:mt-0">
                <h4 className="mb-2 font-semibold text-foreground">Explore</h4>
                <div className="flex flex-col items-start space-y-2">
                  <Link
                    className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline sm:text-base"
                    href="/explore"
                  >
                    All Dinosaurs
                  </Link>
                  <Link
                    className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline sm:text-base"
                    href="/dinodex"
                  >
                    DinoDex
                  </Link>
                </div>
              </div>

              <div className="mt-2 lg:mt-0">
                <h4 className="mb-2 font-semibold text-foreground">Read More</h4>
                <div className="flex flex-col items-start space-y-2">
                  <a
                    className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline sm:text-base"
                    href="https://github.com/vikiru/paleodra"
                  >
                    GitHub
                  </a>
                  <a
                    className="text-sm text-muted-foreground transition-colors hover:text-primary hover:underline sm:text-base"
                    href="https://vikiru.github.io/restasaurus/"
                  >
                    API Documentation
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div></div>
        </div>
      </div>

      <Separator orientation="horizontal" />
      <div className="container mx-auto px-2 py-6 sm:px-4">
        <p className="text-center text-xs text-muted-foreground sm:text-sm">
          © {currentYear} Paleodra. All dinosaur info and images are sourced directly from Wikipedia Articles and belong
          to their respective authors. All dinosaur text is available under the{' '}
          <a
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
            href="https://creativecommons.org/licenses/by-sa/4.0/"
          >
            Creative Commons Attribution-ShareAlike 4.0 License
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
