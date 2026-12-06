# nightly-wasteland-disk-guardian

A whimsical Bash utility that watches your disk usage and warns you with post‑apocalyptic messages when space runs low.

## Usage

```sh
./src/disk_guardian.sh [path]
```

- `path` – optional filesystem path to check (defaults to `/`).

The script prints a themed warning if the usage exceeds **80%** and exits with code `1`. Otherwise it reports that all is calm and exits with code `0`.

## Exit codes

- `0` – sufficient space (≤ 80%).
- `1` – warning issued (usage > 80%).
- `2` – error determining usage.

## Example

```sh
$ ./src/disk_guardian.sh /
✅  Disk usage at 45% on / – all is calm.
```

```sh
$ ./src/disk_guardian.sh /
   _____                     _   _                 
  / ____|                   | | (_)                
 | (___   ___  __ _ _ __ ___| |_ _  ___  _ __  ___ 
  \___ \ / _ \/ _` | '__/ __| __| |/ _ \| '_ \/ __|
  ____) |  __/ (_| | | | (__| |_| | (_) | | | \__ \
 |_____/ \___|\__, |_|  \___|\__|_|\___/|_| |_|___/
               __/ |                           
              |___/                            
⚠️  Disk usage at 85% on / – the wasteland is expanding!
```
