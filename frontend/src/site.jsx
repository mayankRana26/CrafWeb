import { hydrateRoot } from 'react-dom/client'
import Site from './SiteApp.jsx'
import { flyIn } from './fly.js'
hydrateRoot(
  document.getElementById('root'),
  <Site data={JSON.parse(document.getElementById('data').textContent)} />,
)
setTimeout(flyIn, 150)