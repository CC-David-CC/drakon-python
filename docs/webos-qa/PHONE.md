# DRAKON Python in WebOS

Open **Programming → DRAKON Python**. Tap **Source** in a narrow window to see generated code and **Diagram** to return to the drawing. A wider window shows both panes. The dark WebOS workspace keeps Python's teal accent. The compact toolbar also fits when My files opens the project in a split window.

| Tested item | Version |
| --- | --- |
| DRAKON Python runtime | `77c1f11c40abeba9de071b2228387350e4f53660` |
| WebOS viewer | `51ee63af95a5ee14d1326eaadbc69fe00a6f7bdb499bf294377f86d26cdc2641` |
| Galaxy S10+ portrait | Chrome 158.0.8127.92 at 411 CSS pixels wide |
| Moto G 5G landscape | Chrome 158.0.8127.42 at 822 × 331 CSS pixels |
| Tablet touch emulation | Chromium at 1024 × 768 CSS pixels |
| Desktop Chromium | 1300 × 850 CSS pixels |

## Edit, export, and reopen

1. In the Signal bands example, select the line that returns `"strong"` and tap the pencil to edit the linked diagram item. In a short landscape window, scroll the source pane to the line first.
2. Enter `return "webos_ok"` and tap **Apply**. The field and button stayed reachable above the software keyboard on both phones.
3. Tap **Save**, cancel the first folder prompt, and retry. A bare name gets the editable `.drakonpy` extension. Choose **Export .py** to save the source separately.
4. Close the editor and reopen the diagram from My files. Guest files are temporary in the current tab. On the isolated signed-in instance, a fresh session reopened the diagram, saved a later revision, and verified that the exported module kept its earlier bytes.
5. The exported file compiled under Python 3. Executing it and calling `signal_band(71)` returned `webos_ok`. Calling `signal_band(12)` returned `weak`.

The portrait baseline passed four of ten workflows. It covered editing a diagram action, following the source-to-diagram link, completing the editable project cycle, and exporting a runnable Python file. Desktop passed those four plus zoom and centering, Undo and Redo, adding a function, and importing a legacy DRAKON Editor `.drn` file. Broader diagram construction and clipboard behavior remain open.

Tablet touch emulation passed the file cycle with the diagram and source side by side. At 474 CSS pixels in a Files split, all tested toolbar controls fit and Source opened by touch. The landscape phone canvas is short. Its keyboard left about 118 CSS pixels of visible height.

## Build and release

The WebOS viewer packages the files listed in `webos-files.json`. The app includes its runtime and Python rules in `language.mjs`. For a standalone preview, run `python3 -m http.server 8000` here and open port 8000 in a browser.

Both phones completed the guest workflow on the hosted viewer. All 21 changed paths matched over HTTPS. On box-webhost, `sudo python3 -I -B /var/backups/webos-drakon-python-portrait-51ee63af95a5/deploy-viewer.py rollback` restores viewer `bf0df3442489`.

## Screenshots

![Samsung Galaxy S10+ portrait showing generated Python and confirmation that the script saved to My files](s10-source.png)

![Moto G 5G landscape showing diagram and Python side by side after export](moto-landscape.png)
