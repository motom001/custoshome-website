# How CustosHome is built

CustosHome is a gate between your AI assistant and the systems of your home. It runs as one container on your own hardware, bundles Docker, network, NAS, smart home and more into a single MCP server, and decides on every call whether the assistant may make it.

![The overview of the Workbench with what CustosHome has found](shot:overview)

## My area and the Workbench

In [My area](my-area.md) you answer what your AI assistant asks and see what it did for you. Everyone with an account has it.

In the **Workbench** CustosHome is set up. You land there after signing in when you manage something, otherwise in My area. The areas are on the left, the list of the area in the middle, and what you are working on right now on the right. Every heading carries a small **?** – it opens the matching page of this manual. The **search** at the top finds areas, settings, people and places in this manual.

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
| Reported errors    | what somebody reported and what CustosHome noticed itself    |
| System health      | load, processes and how full the folders are                 |
| Versions           | which version runs, whether there is a newer one, components |

## Words you will meet often

- **Package:** teaches CustosHome a system, for example Docker or Home Assistant, together with its tools.
- **Tool:** one thing the assistant can call, such as "list containers". It either **reads** or **changes**.
- **Connection:** a device or service a package reaches, with its own address and credentials.
- **Approved AI assistant:** an assistant that a person has signed in to CustosHome and approved. It acts on their behalf.
