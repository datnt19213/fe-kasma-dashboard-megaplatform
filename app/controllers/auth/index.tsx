import type { BuildAction } from 'remix/fetch-router';

import type { routes } from '@/routes';
import { AuthPage } from '@/ui/auth';
import { render } from '@/utils/render';

export const auth: BuildAction<"GET", typeof routes.auth> = {
  handler({ request }) {
    return render(AuthPage(), request);
  },
};
