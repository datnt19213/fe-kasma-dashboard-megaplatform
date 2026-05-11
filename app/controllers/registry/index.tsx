import type { BuildAction } from 'remix/fetch-router';

import type { routes } from '@/routes';
import { RegistryPage } from '@/ui/registry';
import { render } from '@/utils/render';

export const registry: BuildAction<"GET", typeof routes.registry> = {
  handler({ request }) {
    return render(RegistryPage(), request);
  },
};
