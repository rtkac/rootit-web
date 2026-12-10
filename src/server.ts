import handler from '@tanstack/react-start/server-entry'
import { paraglideMiddleware } from './paraglide/server.js'

export default {
  fetch(request: Request): Promise<Response> {
    // The router de-localizes the URL itself, so it gets the original request.
    return paraglideMiddleware(request, () => handler.fetch(request))
  },
}
