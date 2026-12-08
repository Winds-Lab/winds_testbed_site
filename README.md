# Mine Environment Monitoring — console demo

A deployable demonstration of the surface console for a 6TiSCH/RPL wireless
sensor testbed, built at the **WiNDS Lab, IIT (ISM) Dhanbad** as a prototype
for underground mine environment monitoring.

**Live demo:** https://winds-lab.github.io/winds_testbed_site/

## What this is

The real console is not a static site. It is a Python service that reads the
RPL root board over a serial port, keeps the state of the mesh, and serves a
live dashboard. GitHub Pages serves files and nothing else — so what is
published here is an **export**: the pages exactly as they run, with one
captured set of network state behind them.

The data in this export comes from the console's **demonstration feed**, not
from the deployed testbed. It is a working model: a six-station network three
hops deep, with alarms, packet loss, retries and link quality that vary the
way a real one does. Nothing here is a record of a real site.

Every page says so in a banner, and the controls — lamp, reporting rate, root
shell — are disabled rather than silently dead.

## What it demonstrates

| Page | |
|---|---|
| `index.html` | Site map with the RPL tree drawn on it, station quick inspector, readings, remote control, event log |
| `overview.html` | Map-first view for a wall display |
| `kiosk.html` | Reduced view for an unattended screen |
| `diagnostics.html` | Per-node: delivery ratio by window, packet-loss history, parent-selection history, ETX / RSSI / retry charts |

## Regenerating it

Exported from the console with `monitor/make_site.py` in the main project
repository. It rewrites the absolute paths to relative ones so the site works
from a project sub-path, captures the API responses as JSON, and disables the
write endpoints.

Attributions — OpenStreetMap and the fonts — are in `THIRD-PARTY.md`. The map
credit is required by the ODbL and must not be removed.
