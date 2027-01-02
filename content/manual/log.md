# Log

CustosHome writes down what it does: start and stop, sign-ins, changes, tool calls and troubles. You need the log when something does not work, or when you want to know who changed something.

![The log](shot:log)

The entries name who did what and how it ended. Passwords, keys and answers of your systems never stand there. What exactly an AI assistant called, with the details, stands in the Workbench under **Calls**; your own calls are in [My area](my-area.md).

## Find something

Under **Workbench → Log** you filter by level, module and person, or search in the text. A click on an entry shows its details on the right.

If that is not enough, switch on the **debug mode** and repeat what does not work. CustosHome then writes down the single steps too, for 24 hours at most.

**For support** copies the entries shown as text, for example for an issue. Read them first: names and addresses of your devices can stand in them.

<a id="errors"></a>

## Reported errors

When something does not work, everyone can choose **Report an error** in the menu under their name and write what happened. Before sending they see what goes along. The report stays in your CustosHome.

Whoever manages CustosHome finds it under **Workbench → Reported errors**, together with errors that CustosHome noticed itself.

![Reported errors](shot:errors)

## How much, where and how long

![Logging](shot:logging)

Under **Workbench → Logging** you choose:

- **what is written:** everything that happens, only warnings and errors, or only errors;
- **where it lies:** in memory, then it is gone after a restart, or on the disk in the data folder;
- **how long** it stays;
- whether it also goes to a **log server**.

The same lines stand in the output of the container: `docker compose logs custoshome`.
