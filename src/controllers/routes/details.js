import { getRouteById, getSchedulesByRoute } from '../../models/model.js';

export default async function routeDetailsPage(req, res, next) {
  try {
    const { routeId } = req.params;

    // Get the route (already formatted in the model)
    const route = await getRouteById(routeId);

    if (!route) {
      const err = new Error('Route not found');
      err.status = 404;
      return next(err);
    }

    // Attach schedules
    route.schedules = await getSchedulesByRoute(routeId);

    // Render details page
    res.render('routes/details', {
      title: route.name,
      details: route
    });

  } catch (err) {
    next(err);
  }
}
