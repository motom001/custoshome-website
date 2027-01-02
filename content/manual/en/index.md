# Manual

CustosHome is a gate between your AI assistant and the systems of your home. It runs as one container on your own hardware, bundles Docker, network, NAS, smart home and more into a single MCP server, and decides on every call whether the assistant may make it.

![The overview of the Workbench with what CustosHome has found](shot:overview)

## How this manual is organised

1. [Install](install/): start the container and set it up in the browser.
2. [Connect AI assistants](ai-assistants/): connect Claude, Claude Code and others with one address.
3. [Packages](packages/): install, update and remove one package per system.
4. [Connections](connections/): one connection per device or service, with its address and credentials.
5. [Rights](rights/): decide which assistant may use which tool.
6. [My area](my-area/): answer what the assistant asks and see what it did for you.
7. [Overview and Found](overview/): what needs doing and what CustosHome has recognised in your home network.
8. [Sign-in protection](sign-in-protection/): failed tries, second factor and sign-in through a provider.
9. [Backup](backup/): back up CustosHome and restore it.
10. [Log](log/): look up what CustosHome did and what went wrong.
11. [Versions and updates](versions/), [My account](account/) and [Your data and security](privacy/).

## My area and the Workbench

In [My area](my-area/) you answer what your AI assistant asks and see what it did for you. Everyone with an account has it.

In the **Workbench** CustosHome is set up. You land there after signing in when you manage something, otherwise in My area. The areas are on the left, the list of the area in the middle, and what you are working on right now on the right. Every heading carries a small **?** – it opens the matching page of this manual.

| Area               | What for                                                     |
| ------------------ | ------------------------------------------------------------ |
| Overview           | notes, the version and everything CustosHome has found       |
| Packages           | install packages from the catalogue or from a file           |
| Connections        | one connection per device, with name, address and sign-in    |
| Rights             | who may do what with which tool                              |
| AI assistants      | the address for assistants and the approved assistants       |
| Sign-in protection | failed tries, second factor, sign-in through a provider      |
| Backup             | back up CustosHome every night and restore it                |
| Encryption         | the emergency sheet with the key                             |
| Logging            | how much CustosHome writes down, where and for how long      |
| Log                | what CustosHome did, with search and debug mode              |
| Versions           | which version runs, whether there is a newer one, components |

## Words you will meet often

- **Package:** teaches CustosHome a system, for example Docker or Home Assistant, together with its tools.
- **Tool:** one thing the assistant can call, such as "list containers". It either **reads** or **changes**.
- **Connection:** a device or service a package reaches, with its own address and credentials.
- **Approved AI assistant:** an assistant that a person has signed in to CustosHome and approved. It acts on their behalf.
