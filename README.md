# gribaselect

A standalone React control for asynchronous search, pagination, retry and cancellation. It works independently of gribaform.

Run `npm ci`, `npm run build` and `npm pack` in this directory. Install the resulting archive in your React app.

Pass id, name, value (a choice with value and label, or null), onChange and a stable load(query, page, signal) callback. Pages start at 1. Return a promise resolving to { items, more }. Forward signal to fetch. The default search delay is 250 ms. Validate the selected value separately when a choice is required. Search text alone does not count as a selection.

## Optional TanStack Query integration

Use the application's QueryClient. Include all parameters affecting the response in the query key, including tenant and language when applicable.

```ts
import type { QueryClient } from '@tanstack/react-query'
import type { LoadOptions } from 'gribaselect'

export function cities(client: QueryClient, org: string, fetchPage: LoadOptions): LoadOptions {
  return (query, page) => client.fetchQuery({
    queryKey: ['cities', org, query, page],
    queryFn: ({ signal }) => fetchPage(query, page, signal),
    staleTime: 60_000,
    retry: false,
  })
}
```

Memoize the loader with useMemo(() => cities(client, org, fetchPage), [client, org, fetchPage]). The example uses the QueryClient signal for shared requests. The control ignores stale responses when the search changes, while an outstanding request can still populate the shared cache.

[MIT](LICENSE)
