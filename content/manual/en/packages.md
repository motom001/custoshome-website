# Packages

A package teaches CustosHome one system of your home – Docker, Home Assistant, your NAS, the network – and brings the tools the assistant can use for it. Install only what you have.

![The area "Packages" with the installed Docker package](shot:packages)

## Install from the catalogue

1. Open **Workbench → Packages** and choose **Fetch catalogue**.
2. **Available** lists all packages of the [signed catalogue](https://motom001.github.io/custoshome-registry/).
3. Choose a package. The **preview** shows what it brings and what its code may do: which tools, which addresses it reaches.
4. Confirm with **Install**.

CustosHome then creates a [connection](../connections/) for the package or asks for address and credentials.

![The preview before installing](shot:package-preview)

## Install from a file

Without internet: under **Upload a package file** you pick a single package file (`.zip`) or a bundle that you put together on the catalogue website under "Download packages". Both are checked as strictly as the catalogue. If the file's checksum is in the official catalogue, it counts as official; for any other you confirm where it comes from.

## An installed package

When you choose a package in the list, you see its version, its origin, what its code may do, whether it runs and how often it was called. **History** shows when it was installed and updated. **Remove** takes it out again, together with its connections.

![The Docker package, opened](shot:package)

## New versions

**Fetch catalogue** also names newer versions of installed packages. They are listed under **New versions**; **Update all** fetches them at once, again with a preview.

## What a package may do

- Its code runs sealed off in a WebAssembly sandbox on your server, without access to files.
- It reaches only the addresses you enter in its settings.
- Every package starts read-only. Tools that change something stay hidden until you allow them under [Rights](../rights/).
