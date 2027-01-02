# Versions and updates

**Workbench → Versions** shows which version of CustosHome is running, from which commit, on which Node.js and operating system, and which packages are installed.

![Versions and components](shot:versions)

## Check for newer versions

When you open the overview of the Workbench, CustosHome asks GitHub for the newest image on your channel and keeps the answer for six hours. **Check for newer versions** asks at once. GitHub learns your IP address, but nothing about your installation.

## Update

You update CustosHome like any container:

```sh
docker compose pull
docker compose up -d
```

The channels: `next` gets every change, `beta` once a week, `latest` after at least seven days without a critical bug. `beta` and `latest` exist once the first version has come out on them; until then take `next`.

## For support

**Copy for support** puts everything on this page as text on the clipboard – to paste into an issue. It contains no personal data.
