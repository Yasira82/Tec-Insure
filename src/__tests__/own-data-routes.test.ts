import { ownDataRoutes } from './helpers/own-data';

ownDataRoutes([
  { name: 'GET insure/protection', load: async () => (await import('@/app/api/bff/insure/protection/route')).GET, publicHalf: true },
], () => ({ data: { risk: null, protections: [] } }));
