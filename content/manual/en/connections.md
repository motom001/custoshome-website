# Connections

A connection is a device or service a package reaches: your Docker host, your Home Assistant, a printer. Each has its own name, its own address and its own credentials. If you have two NAS, those are two connections of the same package.

![The area "Connections"](shot:connections)

## Add a connection

1. Open **Workbench → Connections** and choose **+ Connection**.
2. Choose the package and give the connection a name, for example the room.
3. On the next page you enter address and credentials – the package says what it needs.

It is quicker from [Found](../overview/#found): what CustosHome has recognised in your home network you set up there with **Set up connection**, package and address included.

![A new connection](shot:connection)

## Disable a connection for a while

To leave a device alone for a while, open its connection and choose **Disable** at the top, beside its state. The list then shows it in grey as "disabled". No assistant sees its tools, and CustosHome no longer asks the device. Address, credentials, rights and history stay. **Enable again** in the same place brings it back.

If it says "switched off" in red, that was not you: the device refused the credentials too often, and CustosHome stopped asking by itself. Check the credentials and choose **Switch on again**.

## Credentials

Tokens and passwords are stored sealed with your server's key. They never reach the AI assistant and never appear in the log. Best create a user of its own for CustosHome with only the rights the assistant needs – in Home Assistant, for example, a separate user with a long-lived access token.

## In the tool

The assistant sees each tool once and picks the connection with `instance`, for example `docker.@nas.containers.list`. Under [Rights](../rights/) you can allow some connections and not others.
