# Contributing to Lecture Downloader

Thanks for wanting to help. A few things keep the project healthy.

## Before you start

- For anything bigger than a small fix, open an issue first so we can agree on the approach before you spend time
  on it.
- Never include real personal data in code, tests, issues or screenshots: no names, student numbers, passwords,
  cookies, course names, lecture recordings or transcripts. The tests and the README pictures use made-up data.

## Setting up

There is nothing to build. Open `chrome://extensions`, turn on *Developer mode*, click *Load unpacked* and choose the
`extension` folder. After a change, click the reload arrow on the extension's card.

For the tests and the pictures you need Python 3.10 or newer:

```sh
pip install playwright pillow
python -m playwright install chromium
python tests/e2e.py                     # must pass
python scripts/readme_shots.py --gif    # only if your change alters something the README shows
```

`tests/e2e.py` loads the extension in Chromium against a made-up Panopto server, so it never touches a real one.

## Style

- Plain JavaScript, no build step and no dependencies in the extension.
- Every text the popup shows is in both English and Turkish (`I18N` in `extension/popup.js`).
- Files use LF line endings (`.gitattributes` takes care of it). Match the style around your change.
- The extension must keep refusing encrypted files and must not ask for more permissions than it needs.

## Pull requests

- One topic per pull request, with a short description of what changes for the user.
- Make sure `python tests/e2e.py` passes. CI runs it on every push and pull request.

## Security

Please report security problems privately (see [SECURITY.md](SECURITY.md)), not in public issues.
