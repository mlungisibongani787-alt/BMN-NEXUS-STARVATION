# Tools module contract

Each tool exports a route component, input schema, capability declaration and processor. Processors accept document handles and return new outputs; never mutate the source file. Include progress, cancellation, validation and deterministic tests.
