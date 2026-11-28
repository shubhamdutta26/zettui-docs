---
title: "Installation"
description: "Install Zettui on Linux or build from Rust source."
---

Zettui is a local-first terminal notes manager written in Rust. The v0.8.1 source includes Linux x86-64 packaging for Debian/Ubuntu, Fedora, Arch/Omarchy and a portable binary.

## Install a Linux release

Download the matching assets from [GitHub Releases](https://github.com/shubhamdutta26/zettui/releases). The filenames below are the ones defined by the v0.8.1 packaging workflow. Use the version you actually downloaded. The source archive alone does not establish whether the release assets have been published.

After downloading the package and `SHA256SUMS`, verify its checksum (use `--ignore-missing` if you downloaded only one of the listed assets):

```bash
sha256sum --check --ignore-missing SHA256SUMS
```

### Debian, Ubuntu and Pop!_OS

```bash
sudo apt install ./zettui_0.8.1_linux_x86_64.deb
```

### Fedora

```bash
sudo dnf install ./zettui_0.8.1_linux_x86_64.rpm
```

### Arch Linux and Omarchy

Download both `PKGBUILD` and the matching portable archive into a fresh directory. Review the recipe, then run as a normal user:

```bash
makepkg -si
```

### Portable Linux binary

```bash
mkdir -p ~/.local/bin
tar -xzf zettui_0.8.1_linux_x86_64.tar.gz
install -m 755 zettui ~/.local/bin/zettui
```

Ensure `~/.local/bin` is on your `PATH`. The archive contains the binary, README, license and configuration example. If extracting into an existing directory, use a fresh directory to avoid replacing local files.

## Build from source

Install Git and a current stable Rust toolchain. The manifest declares Rust 1.88, but the lockfile has not been verified against that exact compiler. CI uses stable Rust.

```bash
git clone https://github.com/shubhamdutta26/zettui.git
cd zettui
cargo install --path . --locked
```

Use the pinned source revision if you need exactly the version documented here: `git checkout b6d5bc758620574ecc0a27b21b788879b110387b` before installing. Ensure Cargo's bin directory is on your `PATH`.

## Verify the installation

```bash
zettui --version
zettui --help
zettui --check-config
```

The application version is defined by Cargo.toml. No live configuration file is installed by the Linux packages. Pandoc is optional and needed only for document export; Zotero integration is also optional.

Continue to [Quick start](/zettui-docs/getting-started/quick-start/).
