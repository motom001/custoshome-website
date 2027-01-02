# Backup

CustosHome backs itself up every night, encrypted. A backup holds accounts, connections with their credentials, rights, settings, the log and the installed packages. You find it under **Workbench → Backup**.

![The backups](shot:backup)

<a id="emergency-sheet"></a>

## Download the emergency sheet first

Open **Workbench → Encryption** and choose **Download emergency sheet**. The PDF holds:

- the **key**. Without it nobody can open a backup, not even you.
- an **emergency code**. With it you set a new password when nobody can sign in any more: open `/emergency` at the address of your CustosHome from the home network.

Print the sheet or put it into your password manager, not next to the backups. Every download makes a new emergency code, and the one before stops working.

With the first sheet the nightly backup switches itself on, and the first backup is made at once.

## What happens by itself

- **Every night at 02:00** a backup is made. That is the time of the time zone under **Workbench → Region** ([look and region](look.md)).
- The newest 7 daily, 4 weekly and 3 monthly backups stay. Backups made by hand stay until you delete them.
- **Every Sunday** CustosHome restores the newest backup on trial, without touching your data.
- The **overview** tells you when a backup failed or the last one is older than two days.

## Put the backups in another place

Without further ado the backups lie in the data folder, on the same disk as the data. If that disk breaks, both are gone. Two ways help:

- **Another disk or a NAS:** mount a folder at `/backups` in the Compose file. CustosHome uses it by itself.
- **Off site:** enter a WebDAV folder at the bottom of the page, for example of a Nextcloud. Every backup is then copied there. The key never goes along.

## Restore

1. Choose the backup under **Restore** and look at the comparison.
2. Confirm. CustosHome backs up the current state first, then puts the backup in place.
3. CustosHome starts again. Reload the page after a moment.

What you changed after the backup is gone: a password changed since is the old one again, and an AI assistant connected since must be connected again. A device signed out since may be signed in again; end it under **Users**.

## On a new machine

[Install](install.md) CustosHome as usual, choose **Upload a backup** and restore it with the key from the emergency sheet. If the public address has changed, set `CUSTOSHOME_PUBLIC_URL`.
