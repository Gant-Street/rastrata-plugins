# Contributing a Plugin

1. Scaffold and build your plugin with `@gantstreet/rastrata-plugin-sdk`:
   ```sh
   rastrata plugin init my-connector --kind bank   # or --kind ledger / --kind file
   rastrata plugin test ./plugin-my-connector
   ```
2. Verify all five invariants pass offline with `testPlugin()` (valid manifest, determinism, exact `0.00` balance, zero secret leakage, strict HTTPS egress allowlist).
3. Add your plugin entry to `registry.json` (`tier: "community"`) and open a pull request.
4. CI validates `registry.json` schema, slug uniqueness, HTTPS-only `domains` (no wildcards or IP literals), and manifest integrity automatically.
