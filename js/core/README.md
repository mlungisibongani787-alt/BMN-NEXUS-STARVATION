# Core module contract

Own the router, tool registry, document handles, IndexedDB persistence, download helpers, worker pool, settings and event bus. UI modules must not each implement their own file store. Never send document bytes to a remote endpoint without a clear user action and disclosure.
