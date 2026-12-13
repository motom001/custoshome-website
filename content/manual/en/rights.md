# Rights

Here you decide who may do what with which package. The columns are the approved AI assistants, the roles and, if you like, the people; the rows are the packages with their groups and tools.

![The rights: assistants in the columns, packages and tools in the rows](shot:rights)

## The levels

| Level                    | Meaning                                                                        |
| ------------------------ | ------------------------------------------------------------------------------ |
| None                     | the assistant does not see the tool                                            |
| Read                     | it may call tools that read                                                    |
| Write after confirmation | tools that change something first show a preview; they run only after your yes |
| Write                    | tools that change something run without asking                                 |
| Tool default             | what the package intends for the tool                                          |

A level on a package holds for everything below it, as long as a group or tool does not set its own. **Set all …** sets a whole row or column at once. Nothing is stored until **Save rights**.

## New AI assistants

The column **New AI assistants** says what an assistant may do right after it was approved, until you set its own column. Out of the box that is **Read**.

## Confirmation before changes {#confirmation}

When a tool is set to "Write after confirmation", its first call returns only a preview: what would change. The assistant shows it to you; only when you agree does it call the tool again with a confirmation key. The key holds for five minutes, once, and only for exactly these inputs. Both steps are in the log.

## The upper limit

An assistant never gets more than the person it acts for, and never more than the person agreed to when approving it. If they agreed to reading only, its column says so.
