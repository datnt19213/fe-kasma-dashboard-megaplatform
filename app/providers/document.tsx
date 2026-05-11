import type { RemixNode } from 'remix/ui';

import { routes } from '../routes';

export interface DocumentProps {
  children?: RemixNode;
  title?: string;
}

const DEFAULT_TITLE = decodeURIComponent("KASMA - DASHBOARD");

export function Document() {
  return ({ title = DEFAULT_TITLE, children }: DocumentProps) => (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="stylesheet"
          href={routes.assets.href({ path: "../styles/tailwind.css" })}
        />
        <title>{title}</title>
      </head>
      <body>
        {children}
        <script
          type="module"
          src={routes.assets.href({ path: "../app/assets/entry.ts" })}
        ></script>
      </body>
    </html>
  );
}
