# Your data and security

CustosHome is built so that you stay in control: of your systems, your credentials and of what an AI assistant gets to know.

## What stays where

| What                        | Where                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------- |
| Credentials of your systems | only with you, sealed with the server key; never with the assistant, never in the log |
| Data of your systems        | stays in the systems; CustosHome reads it only when the assistant calls a tool        |
| Answers to tools            | go to the assistant that asked – exactly what the tool returns                        |
| Log                         | in the database of CustosHome, with you                                               |

## The log

Every call is written down: which assistant, for which person, when, which tool, with which inputs, and whether it was allowed, refused or confirmed. The entries are chained and can only be added to; a changed entry shows up when the chain is checked. An admin may trim old entries – that is logged too.

## Notifications

When you switch on [notifications](approvals.md), CustosHome sends them encrypted through the push service of your browser maker. It learns that and when one comes and from which address, but not the text.

## What leaves the house

| What                               | Where to                               | When                                                                |
| ---------------------------------- | -------------------------------------- | ------------------------------------------------------------------- |
| Answers of your tools              | the AI assistant you approved          | when it calls one                                                   |
| Fetching the package catalogue     | GitHub                                 | when you look at packages or update them                            |
| Asking for a new version           | GitHub                                 | when you open the overview or **Versions**, every six hours at most |
| Fetching the manual for the search | GitHub                                 | when you search in the Workbench, once a day at most                |
| Notifications, encrypted           | the push service of your browser maker | only when you switch them on                                        |
| A copy of the backup, encrypted    | your WebDAV folder                     | only when you enter one                                             |
| Log                                | your log server                        | only when you enter one                                             |

With a fetch GitHub learns your IP address. CustosHome does not send along what you search for or what you have installed. Packages also reach the addresses that stand in their settings.

## Run it safely

- **Access from outside:** publish CustosHome only with https through your reverse proxy. The port in the compose file is open on the server itself only; leave it that way when the proxy runs on the same server. CustosHome treats every request as if it came from the internet.
- **Sign-in:** use a passkey or a second factor, at least for everyone who manages something. Under [Sign-in protection](sign-in-protection.md) you make that a must.
- **Rights:** allow an AI assistant only what it needs, and let changes ask first. What an assistant reads can slip it instructions from somebody else.
- **Updates:** keep CustosHome and the packages [up to date](versions.md). The overview tells you when there is something new.
- **Backup:** download the [emergency sheet](backup.md#emergency-sheet) and keep the backups in a second place too, best outside the house.

![The overview says what needs doing](shot:overview)

## Packages

Packages come from a signed catalogue. Their code runs in a sealed-off WebAssembly sandbox without file access and reaches only the addresses from its settings. What a package may do is shown in the preview before installing.

## The container

- CustosHome runs as a normal user without root rights. Only the first moment of the start needs root, to take over the data folder and the Docker socket.
- The container's file system is read-only; data lives only in the data folder.
- CustosHome passes on the Docker socket only with a fixed list of requests that read.

> **Be aware:** whoever can open the Docker socket is root on the host. CustosHome's list of reading requests is the guard. Without Docker in CustosHome, leave out the line with the socket.

## Reporting security issues

Please not in public, but as described in [SECURITY.md](https://github.com/motom001/custoshome/blob/main/SECURITY.md).
