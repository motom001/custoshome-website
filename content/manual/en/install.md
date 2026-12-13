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

## 2. Set up {#setup}

On the first start CustosHome writes a **setup code** to the log and to the file `SETUP_CODE` in its data folder:

```sh
docker compose logs custoshome
```

Open CustosHome in your browser. The page asks for the code, the admin's email address and the public address (filled in with the address you opened the page with).

![The page "Set up CustosHome"](shot:setup)

On the next page you choose your password. Then you sign in with email address and password.

![Choose a password](shot:password)

## 3. What next

- [Connect an AI assistant](../ai-assistants/) – with the address from the Workbench.
- [Install packages](../packages/) – one for each system of your home.

## Settings

None is needed; each one only overrides. All start with `CUSTOSHOME_`:

| Variable                   | What                                                                      |
| -------------------------- | ------------------------------------------------------------------------- |
| `CUSTOSHOME_PUBLIC_URL`    | the https address at which Claude reaches CustosHome                      |
| `CUSTOSHOME_ADMIN_EMAIL`   | the first admin; together with a public address the setup page is skipped |
| `CUSTOSHOME_DOCKER_SOCKET` | another path, or `off` for no Docker                                      |
| `CUSTOSHOME_PORT`          | port inside the container, default `3000`                                 |
| `CUSTOSHOME_DATA_DIR`      | data folder, default `/data`                                              |

More on these, on the Docker socket and on a data folder on a NAS: [docs/deploy.md](https://github.com/motom001/custoshome/blob/main/docs/deploy.md).
