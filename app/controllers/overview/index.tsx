import type { BuildAction } from 'remix/fetch-router';

import type { routes } from '@/routes';
import { OverviewPage } from '@/ui/overview';
import { render } from '@/utils/render';

export const overview: BuildAction<"GET", typeof routes.overview> = {
  handler({ request }) {
    return render(OverviewPage(), request);
  },
};
