import { monthNumberToShortName } from '../includes/helpers.js';
import routes from './routes-data.js'; // adjust if needed

export function getRouteById(routeId) {
  const route = routes.find(r => r.id === routeId);

  if (!route) return null;

  return {
    ...route,
    operatingMonths: route.operatingMonths.map(month =>
      monthNumberToShortName(month)
    )
  };
}


export function getRouteById(id) {
  const routes = getAllRoutes();
  return routes.find(route => route.id === id);
}