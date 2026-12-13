# Overview and Found

The **Overview** is the start of the Workbench. It says what needs doing in this installation right now, shows the running version and, below, everything CustosHome has found in your home.

![The overview](shot:overview)

## Notes

If there is something to do – a newer version, a connection that does not answer – it is listed under **Notes**. When everything is set up, it says so. **Reload** checks at once.

## Found {#found}

CustosHome looks in your home network and in Docker for systems there is a package for: at the Docker socket, at running containers, at known names and answers on the network. Each finding names how it was recognised and how sure that is ("clear match" or "hint only").

- **Set up connection** installs the matching package if it is still missing and creates the connection with the address found.
- **Not now** hides the finding.
- **Look again** searches at once; otherwise CustosHome searches again when you install a package or a container is added.

Findings that are set up disappear and new ones come in, until there is nothing new left.

![The overview right after setup: CustosHome has found the Docker socket](shot:overview-first)
