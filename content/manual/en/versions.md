# Versions and updates

**Workbench → Versions** shows which version of CustosHome is running, from which commit, on which Node.js and operating system, and which packages are installed.

![Versions and components](shot:versions)

## Check for newer versions

**Check for newer versions** asks GitHub for the newest image on your channel – only when you press the button. Nothing about your installation is sent.

## Update

You update CustosHome like any container:

```sh
docker compose pull
docker compose up -d
```

The channels: `next` gets every change, `beta` once a week, `latest` after at least seven days without a critical bug.

## For support

**Copy for support** puts everything on this page as text on the clipboard – to paste into an issue. It contains no personal data.
