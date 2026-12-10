---
title: Jupyter
subtitle: Interactive notebook platform
logo: { src: /assets/logos/jupyter.svg }
category: Python
created_at: 2026-12-10
updated: 2026-12-10
last_verified_at: 2026-12-10
last_verified_with: "JupyterLab 4.6.7, Notebook 7.6.6, nbconvert 7.17.2, Jupyter Server 2.21.1."
tier: t2
fragments:
  - "jupyter lab"
  - "jupyter notebook"
  - "nbconvert --to"
  - "Shift+Enter"
  - "Ctrl+Enter"
  - "Esc"
  - "A, B, M"
  - "D, D"
  - "%time"
  - "%matplotlib"
  - "!pip install"
  - "kernelspec list"
  - "ipykernel"
  - "--to html"
  - "--execute"
  - "--no-input"
  - "--clear-output"
  - "jupyter server"
  - "--no-browser"
  - "labextension"
keywords: [jupyter notebook, jupyterlab, nbconvert, kernels, ipynb]
intro: |
  Jupyter is an interactive notebook platform that combines live code, rich output, and prose in .ipynb documents.
links:
  - title: Jupyter documentation
    url: https://docs.jupyter.org/en/latest/
  - title: JupyterLab documentation
    url: https://jupyterlab.readthedocs.io/en/stable/
  - title: nbconvert documentation
    url: https://nbconvert.readthedocs.io/en/latest/
---

## Start

### Install

```sh
pip install jupyterlab
pip install notebook
```

Installs Lab and Jupyter Server; the second package adds the Notebook 7 UI. See: [Installation](https://docs.jupyter.org/en/latest/install.html)

### Interface

![JupyterLab window with a file browser, notebook, and split document panes](/assets/illustrations/jupyterlab-interface.png "JupyterLab docs screenshot · © Project Jupyter contributors · BSD-3-Clause.")
<!-- {: .-figure} -->

- Left sidebar: file browser, running kernels and terminals, table of contents
- Main work area: tabbed notebooks, terminals, and consoles
- Right sidebar: property inspector and debugger

See: [Interface](https://jupyterlab.readthedocs.io/en/stable/user/interface.html)

### Launch JupyterLab

```sh
jupyter lab
jupyter lab --no-browser --port 8889
```
<!-- {: data-highlight="jupyter lab"} -->

Open the token URL printed in the terminal. See: [JupyterLab](https://jupyterlab.readthedocs.io/en/stable/getting_started/installation.html)

### Launch Notebook

```sh
jupyter notebook
```
<!-- {: data-highlight="jupyter notebook"} -->

Notebook 7 is the lightweight single-document editor. See: [Notebook](https://jupyter-notebook.readthedocs.io/en/latest/)

### Open a notebook

```sh
jupyter lab report.ipynb
```
<!-- {: data-highlight="report.ipynb"} -->

Pass a notebook path to open it directly. See: [URLs](https://jupyterlab.readthedocs.io/en/stable/user/urls.html)

### Resume a server

```sh
jupyter server list
```
<!-- {: data-highlight="jupyter server list"} -->

Reopen a listed URL to reconnect with its token. See: [Server security](https://jupyter-server.readthedocs.io/en/stable/operators/security.html)

## Everyday keys
<!-- {: .-three-column} -->

### Switch modes

| Key | Mode |
| --- | --- |
| `Esc` | Command mode: keys act on cells |
| `Enter` | Edit mode: typing edits the cell |
<!-- {: .-shortcuts} -->

In Lab 4, a selected cell has a gray border in command mode and a blue one in edit mode.

See: [Notebooks](https://jupyterlab.readthedocs.io/en/stable/user/notebook.html)

### Run cells

| Shortcut | Action |
| --- | --- |
| `Shift+Enter` | Run and select next |
| `Ctrl+Enter` | Run and stay put |
| `Alt+Enter` | Run, insert below |
<!-- {: .-shortcuts} -->

Use `Cmd` for `Ctrl` on macOS.

See: [Commands](https://jupyterlab.readthedocs.io/en/stable/user/commands_list.html)

### Add and change cells

| Key | Action |
| --- | --- |
| `A` | Insert a cell above |
| `B` | Insert a cell below |
| `M` | Change to Markdown |
| `Y` | Change to code |
| `R` | Change to raw |
| `D`, `D` | Delete the selected cell |
<!-- {: .-shortcuts} -->

These keys run in command mode, after `Esc`.

See: [Commands](https://jupyterlab.readthedocs.io/en/stable/user/commands_list.html)

### Copy and undo

| Key | Action |
| --- | --- |
| `C` | Copy selected cells |
| `X` | Cut selected cells |
| `V` | Paste below the selection |
| `Z` | Undo the last cell operation |
| `Shift+Z` | Redo the cell operation |
<!-- {: .-shortcuts} -->

See: [Commands](https://jupyterlab.readthedocs.io/en/stable/user/commands_list.html)

### Check and save

| Key | Action |
| --- | --- |
| `Tab` | Complete names in a cell |
| `Shift+Tab` | Show the object tooltip |
| `Ctrl+S` | Save the notebook |
| `Alt+ArrowUp` | Recall previous input |
<!-- {: .-shortcuts} -->

Kernel history needs "Kernel history access" enabled in notebook settings.

See: [Notebooks](https://jupyterlab.readthedocs.io/en/stable/user/notebook.html)

## Cells

### Cell types

| Type | Holds |
| --- | --- |
| **Code** | Executable source and captured output |
| **Markdown** | Rendered text, lists, and equations |
| **Raw** | Unrendered text passed to converters |
<!-- {: .-headers} -->

A notebook stores cells, outputs, and metadata as JSON in a `.ipynb` file.

See: [Notebook format](https://nbformat.readthedocs.io/en/latest/)

### Magics and shell

#### Timing

```python
%time sum(range(1_000_000))
```
<!-- {: data-highlight="%time"} -->

#### Plots

```python
%matplotlib inline
```
<!-- {: data-highlight="%matplotlib inline"} -->

#### Shell

```python
!pip install pandas
```
<!-- {: data-highlight="!pip install"} -->

Magics start with `%`; `!` runs a shell command. Lab renders static matplotlib plots without `%matplotlib inline`.

See: [IPython magics](https://ipython.readthedocs.io/en/stable/interactive/magics.html)

## Kernels

### List specs

```sh
jupyter kernelspec list
```
<!-- {: data-highlight="jupyter kernelspec list"} -->

Each spec maps a name such as `python3` to the interpreter that runs cells.

See: [Kernel specs](https://jupyter-client.readthedocs.io/en/latest/kernels.html)

### Register an environment

```sh
/path/to/env/bin/python -m pip install ipykernel
/path/to/env/bin/python -m ipykernel install --user \
  --name myenv --display-name "Python (myenv)"
```
<!-- {: data-highlight="-m ipykernel install"} -->

`--name` is the internal ID and overwrites a spec with the same name; `--display-name` is the menu label.

See: [Installing the IPython kernel](https://ipython.readthedocs.io/en/stable/install/kernel_install.html)

### Switch or restart

1. Kernel → Change Kernel… selects a spec.
2. Kernel → Restart Kernel clears variables and state.
3. Kernel → Interrupt Kernel stops a busy cell.

See: [Kernel menu](https://jupyterlab.readthedocs.io/en/stable/user/interface.html)

### Remove a spec

```sh
jupyter kernelspec uninstall myenv
```
<!-- {: data-highlight="jupyter kernelspec uninstall"} -->

This removes the registration, not the Python environment.

See: [Installing the IPython kernel](https://ipython.readthedocs.io/en/stable/install/kernel_install.html)

## JupyterLab

### Palette and panels

![JupyterLab file browser and activity bar](/assets/illustrations/jupyterlab-file-browser.png "Cropped from JupyterLab docs · BSD-3-Clause.")
<!-- {: .-figure} -->

| Shortcut | Opens |
| --- | --- |
| `Ctrl+Shift+C` | Command palette |
| `Ctrl+B` | Left sidebar |
| `Ctrl+J` | Right sidebar |
| `Ctrl+Shift+D` | Simple Interface mode |
<!-- {: .-shortcuts} -->

See: [Interface](https://jupyterlab.readthedocs.io/en/stable/user/interface.html)

### Split the work area

![JupyterLab tabs list](/assets/illustrations/jupyterlab-tabs.png "JupyterLab docs screenshot · BSD-3-Clause.")
<!-- {: .-figure} -->

1. Drag a tab to a pane edge to subdivide the work area.
2. Drag it to the centre of another pane to move it.
3. View → Simple Interface hides the other tabs.

See: [Interface](https://jupyterlab.readthedocs.io/en/stable/user/interface.html)

### Property inspector

![JupyterLab property inspector](/assets/illustrations/jupyterlab-inspector.png "Cropped from JupyterLab docs · BSD-3-Clause.")
<!-- {: .-figure} -->

- Common tools: layout options for the selection
- Advanced tools: JSON metadata editor

See: [Interface](https://jupyterlab.readthedocs.io/en/stable/user/interface.html)

## Extensions

### Install a package

```sh
pip install jupyterlab-git
```

Restart Lab to load a newly installed extension.

See: [Extensions](https://jupyterlab.readthedocs.io/en/stable/user/extensions.html)

### List and toggle

#### List

```sh
jupyter labextension list
```
<!-- {: data-highlight="jupyter labextension list"} -->

#### Disable

```sh
jupyter labextension disable my-extension
```
<!-- {: data-highlight="jupyter labextension disable"} -->

#### Enable

```sh
jupyter labextension enable my-extension
```
<!-- {: data-highlight="jupyter labextension enable"} -->

An extension's plugin namespace may differ from its pip package name.

See: [Managing extensions](https://jupyterlab.readthedocs.io/en/stable/user/extensions.html)

### Extension manager

```sh
jupyter lab --LabApp.extension_manager=readonly
```
<!-- {: data-highlight="--LabApp.extension_manager=readonly"} -->

The sidebar manager searches PyPI; installing requires acknowledging a disclaimer. `readonly` only shows installed extensions.

See: [Extension manager](https://jupyterlab.readthedocs.io/en/stable/user/extensions.html)

## Convert

### Export a format

```sh
jupyter nbconvert --to html report.ipynb
jupyter nbconvert --to pdf report.ipynb
jupyter nbconvert --to script report.ipynb
```
<!-- {: data-highlight="--to html; --to pdf; --to script"} -->

#### Targets

| Flag | Output |
| --- | --- |
| `--to html` | Static HTML; `lab` template by default |
| `--to pdf` | PDF via LaTeX; needs a TeX install |
| `--to webpdf` | PDF via headless Chromium |
| `--to script` | Source in the notebook's language |
| `--to markdown` | Markdown with images alongside |
| `--to slides` | Reveal.js HTML slideshow |
<!-- {: .-key-values} -->

`--to` is required in nbconvert 6 and later.

See: [nbconvert usage](https://nbconvert.readthedocs.io/en/latest/usage.html)

### Execute on export

#### Save the executed notebook

```sh
jupyter nbconvert --to notebook --execute report.ipynb
# creates report.nbconvert.ipynb
```
<!-- {: data-highlight="--to notebook"} -->

#### Export after execution

```sh
jupyter nbconvert --to html --execute --allow-errors report.ipynb
```
<!-- {: data-highlight="--execute"} -->

#### Overwrite in place

```sh
jupyter nbconvert --to notebook --execute --inplace report.ipynb
```
<!-- {: data-highlight="--inplace"} -->

Execution stops at a cell error unless `--allow-errors` is set.

See: [nbconvert usage](https://nbconvert.readthedocs.io/en/latest/usage.html)

### Hide code input

```sh
jupyter nbconvert --to html --no-input report.ipynb
```
<!-- {: data-highlight="--no-input"} -->

`--no-input` hides code input and prompts but keeps outputs.

See: [Configuration options](https://nbconvert.readthedocs.io/en/stable/config_options.html)

### Clear output

```sh
jupyter nbconvert --clear-output report.ipynb
```
<!-- {: data-highlight="--clear-output"} -->

This saves the notebook in place; `--inplace` is unnecessary.

See: [Configuration options](https://nbconvert.readthedocs.io/en/stable/config_options.html)

## Servers

### Start on a port

```sh
jupyter lab --no-browser --port 8888
```
<!-- {: data-highlight="--port 8888"} -->

Lab prints a token URL in the terminal.

See: [Server security](https://jupyter-server.readthedocs.io/en/stable/operators/security.html)

### Stop

```sh
jupyter server stop 8888
```
<!-- {: data-highlight="jupyter server stop"} -->

The argument is the port; it defaults to 8888 when omitted.

See: [jupyter server CLI](https://jupyter-server.readthedocs.io/en/stable/api/jupyter_server.html)

### Token or password

```sh
jupyter server password
jupyter lab --IdentityProvider.token=mytoken
```
<!-- {: data-highlight="jupyter server password; --IdentityProvider.token=mytoken"} -->

Token authentication is on by default; setting a password disables it. A server can run arbitrary code, so keep its token private.

See: [Server security](https://jupyter-server.readthedocs.io/en/stable/operators/security.html)

### Configuration

#### Generate

```sh
jupyter server --generate-config
```
<!-- {: data-highlight="--generate-config"} -->

#### jupyter_server_config.py

```python
c.ServerApp.port = 8888
c.ServerApp.root_dir = "/data"
```
<!-- {: data-highlight="c.ServerApp.port; c.ServerApp.root_dir"} -->

The config file lives in `~/.jupyter/`.

See: [Configuration options](https://jupyter-server.readthedocs.io/en/stable/other/full-config.html)
