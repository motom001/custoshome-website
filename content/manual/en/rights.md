# Rights

Here you decide in one table who may do what with which package. The columns are the AI assistants, the API keys and, if you like, the people; the rows are the packages with their connections, groups and tools. At first everything is folded.

![The rights: assistants in the columns, packages and tools in the rows](shot:rights)

## The five rights

| Mark | Right   | Example                  |
| ---- | ------- | ------------------------ |
| C    | Create  | a new automation         |
| R    | Read    | list devices, show a log |
| U    | Update  | rename a device          |
| D    | Delete  | remove a device          |
| X    | Execute | switch a light, restart  |

A row shows only the rights its tools need. `C` means allowed, with CustosHome asking you before each change, `C!` allowed without asking, `C 1/2` partly allowed and `−C` not allowed.

## A click holds at once

A click on a mark allows the right or takes it away, for the row and everything below. There is nothing to save. Taking away and reading need no question; before an assistant may change something, CustosHome names the tools and asks once.

**Last changes** lists every change, and each can be taken back.

When a package does not say what a changing tool does, the tool needs C, U, D and X together. A tool its package locks for AI assistants stays closed until you allow it in its own row.

## When an update says something else

An update never gives anybody more rights by itself. When it says something else about what a tool does, both count together until you confirm it with **Accept** in the row of the tool. There you see for each action what it needed before and what it needs now.

## New AI assistants

The column **New AI assistants** is the start of every assistant to come. Out of the box it may only read. A click there changes nothing for assistants already approved.

## Confirmation before changes {#confirmation}

When a change is allowed with a question, the call of an AI assistant waits until you allow it yourself in CustosHome; a notification tells you. More under [Approvals and notifications](../approvals/).

Programs with an API key get a preview and a confirmation key first instead. The key holds for five minutes, once, and only for exactly these inputs. All steps are in the log.

## The upper limit

An assistant never gets more than the person it acts for, and never more than the person agreed to when approving it. If they agreed to reading only, its column says so.
