import type { RemixNode } from 'remix/ui';

import { routes } from '../routes';
import { Document } from './document';

export interface LayoutProps {
  children?: RemixNode;
  title?: string;
}

export function Layout() {
  return ({ title, children }: LayoutProps) => (
    <Document title={title}>
      <header>
        <nav className="bg-slate-200 h-16">
          <a href={routes.overview.href()}>Overview</a>{" "}
          <a href={routes.auth.href()}>Auth</a>
          <a href={routes.registry.href()}>Registry</a>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="bg-slate-200 h-16">Footer</footer>
    </Document>
  );
}
