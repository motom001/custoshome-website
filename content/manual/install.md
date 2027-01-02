# Install

CustosHome runs as one container. You need a computer in your home network with Docker – a server, a NAS or a Raspberry Pi – and, for Claude in the browser or the app, an https address through your reverse proxy.

## 1. Start the container

1. Download the [`docker-compose.yml`](https://github.com/motom001/custoshome/blob/main/docker-compose.yml) to your server.
2. Start CustosHome:

   ```sh
   docker compose up -d
   ```

There is nothing to set. CustosHome finds the Docker socket by itself, creates its data folder and then runs as a normal user without root rights.

> The port is bound to `127.0.0.1:3000` only. Your reverse proxy (Nginx Proxy Manager, Caddy, Traefik …) forwards a host name with https to it, for example `https://custoshome.example.org`.

<a id="setup"></a>

## 2. Set up

Open CustosHome in your browser right after the start, through your reverse proxy or on the server itself. An assistant leads you through four steps:

1. **Language:** the one CustosHome speaks with you.
2. **Your account:** name, email address and password. With it you manage CustosHome.
3. **Public address:** the address at which your AI assistant reaches CustosHome. It is filled in with the address you opened the page with.
4. **Summary:** nothing is made before **Set up now**. Then you are signed in.

![The assistant of the first start](shot:setup)

> Whoever opens a fresh CustosHome first sets it up and becomes its admin. So do it right after the start. Then the assistant is closed for good.

![The summary before setting up](shot:setup-summary)

## 3. What next

- [Connect an AI assistant](ai-assistants.md) – with the address from the Workbench.
- [Install packages](packages.md) – one for each system of your home.

## Settings

None is needed; each one only overrides. All start with `CUSTOSHOME_`:

| Variable                   | What                                                 |
| -------------------------- | ---------------------------------------------------- |
| `CUSTOSHOME_PUBLIC_URL`    | the https address at which Claude reaches CustosHome |
| `CUSTOSHOME_DOCKER_SOCKET` | another path, or `off` for no Docker                 |
| `CUSTOSHOME_PORT`          | port inside the container, default `3000`            |
| `CUSTOSHOME_DATA_DIR`      | data folder, default `/data`                         |

More on these, on the Docker socket and on a data folder on a NAS: [docs/deploy.md](https://github.com/motom001/custoshome/blob/main/docs/deploy.md).
