# Plasmo Voice server add-ons

The client modpack includes Plasmo Voice. Priority is a server-side add-on and is intentionally not installed in player mod folders.

## Priority 1.1.0

Install `pv-addon-priority-1.1.0.jar` on the server alongside Plasmo Voice. For Fabric/NeoForge, use the server's `mods` folder. For Paper, use `plugins`. Restart the server after installation.

The Priority activation is available to operators by default. The permission is `pv.activation.priority`. Players can open Plasmo Voice with V and configure Priority under Activation.

Sources and licenses:
- Plasmo Voice: https://github.com/plasmoapp/plasmo-voice/ (LGPL-3.0-only)
- Priority: https://github.com/plasmoapp/pv-addon-priority (MIT)

Installation guide: https://plasmovoice.com/docs/addons/types/

## Connectivity 7.7 (Fabric 1.20.1)

Connectivity helps address login timeouts and other connection issues. It is a server add-on for this setup; clients do not need to install it. The 1.20.1 Fabric file requires Cupboard.

The local server uses Connectivity 7.7 and Cupboard 4.4.1. Official downloads:
- Connectivity 7.7: https://www.curseforge.com/minecraft/mc-mods/connectivity/files/9011109
- Cupboard 4.4.1: https://www.curseforge.com/minecraft/mc-mods/cupboard/files/10504540

Restart the server after installing them.

## Connectivity 6.9 (Fabric 1.20.1)

The 6.9 JAR supplied for this server is also available in this folder. It requires Cupboard `>=1.20.1-1.5`. The current local server remains on 7.7.
