# Rastrata Plugins Registry

Public, auditable directory of ingestion plugins for [Rastrata](https://github.com/Gant-Street/rastrata) built with `@gantstreet/rastrata-plugin-sdk` (MIT).

## Install a plugin

```sh
rastrata plugin search
rastrata plugin install stripe
```

Every plugin declares its exact HTTPS outbound `domains` and logical account `roles` upfront. Provider API keys stay on your machine, and plugin access tokens (`rsp_...`) can only push to **For review** — never read reports or post entries.

## Trust tiers

- **`official`**: Authored or audited by Gant Street LLC and live-tested against real provider accounts.
- **`community`**: Passes automated 5-invariant `testPlugin()` verification and maintainer review for local installation.

## Submit a plugin

See [CONTRIBUTING.md](CONTRIBUTING.md).
