import { renderToString } from 'react-dom/server'
import Site from './SiteApp.jsx'
export const render = (data) => renderToString(<Site data={data} />)
