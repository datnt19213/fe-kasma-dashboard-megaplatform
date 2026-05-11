import { createRouter } from 'remix/fetch-router';

import { assets } from '@/assets';
import { auth } from '@/controllers/auth';
import { overview } from '@/controllers/overview';
import { registry } from '@/controllers/registry';
import { routes } from '@/routes';

export const router = createRouter()

router.get(routes.assets, async ({ request }) => {
  let response = await assets.fetch(request)
  return response ?? new Response('Not Found', { status: 404 })
})

router.map(routes.overview, overview)
router.map(routes.auth, auth)
router.map(routes.registry, registry)
