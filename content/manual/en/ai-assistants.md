# Connect AI assistants

An AI assistant such as Claude works with CustosHome on behalf of the person who approved it. It never gets more than that person may do – and a new one may only read at first.

![The area "AI assistants" with the address and the steps for Claude](shot:ai-assistants)

## The address

**Workbench → AI assistants** shows the one address an assistant needs, for example `https://custoshome.example.org/mcp`. You copy neither a key nor a password: the assistant asks you to sign in to CustosHome and approve it (OAuth).

> Claude in the browser, the desktop and the mobile app connects from the internet. For that, CustosHome must be reachable from outside over https, for example through your reverse proxy. Claude Code on a computer in your network works without.

## Allow a new one

Choose **+ AI assistant** and then **Allow a new AI assistant for 2 minutes**. Approve it within that time, with the steps below. CustosHome accepts no new one otherwise; those already approved keep connecting.

## Claude

1. Open the connectors in Claude: [claude.ai/customize/connectors](https://claude.ai/customize/connectors).
2. Choose "Add" and then "Add custom connector".
3. Enter "CustosHome" as the name and the address, and confirm.
4. Choose "Connect". The sign-in page of CustosHome opens: sign in and approve Claude.
5. Turn CustosHome on in a chat from the tools menu (+).

Once added, the connector is there in the browser, the desktop and the mobile app. When you install a package later, CustosHome tells the connected assistants; in Claude the list of tools can be refreshed right away from the connector's menu (⋯).

## Claude Code

```sh
claude mcp add --transport http custoshome https://custoshome.example.org/mcp
```

Start Claude Code, type `/mcp`, choose `custoshome` and sign in. The browser opens the sign-in page of CustosHome: sign in and approve Claude Code. The line with your address is ready to copy in the Workbench.

## Other assistants

Any assistant that connects to an MCP server over HTTP with sign-in (OAuth) works. Enter the address, choose OAuth, leave client ID and secret empty and sign in when it asks you to.

## An AI assistant for another person

An AI assistant belongs to the person who approves it with their account. Only this person gets its approvals and notifications, nobody else, not even an admin. So everyone in the home can have their own:

1. Create an account for the other person under **Workbench → Users**.
2. Choose **+ AI assistant** and allow a new one for two minutes.
3. The other person connects CustosHome in their own AI assistant and signs in **with their own account**, best in their own browser. If somebody else is still signed in there, **Use another account** helps.
4. On their phone they turn on the notifications under **My account**.

An AI assistant cannot be moved to another person. Disconnect it and let the other person approve it.

## Approved AI assistants

The list shows every assistant that may act right now: for whom, when last used, whether it only reads. Its page names who is **responsible** and since when it is connected. **Disconnect** ends it at once; it can be connected again later. What it may do in detail you set under [Rights](../rights/).
