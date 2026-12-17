// Module registry. Every pillar of the Command Center is a module.
//
// To add a module: create src/modules/<id>/index.js exporting an object with
//   id            unique key, also used in the URL (/<id>)
//   name          label in the navigation
//   icon          JSX icon for the navigation
//   Page          the module's screen; lazy-loaded, may use its own nested <Routes>
//   DashboardCard optional; a small summary shown on the home dashboard
// then add it to the list below. Order here = order in the nav and dashboard.
import studies from './studies'

export const modules = [studies]
