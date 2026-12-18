# Kurdology AI

A classroom demo for writing in Kurdish. Try the on-screen keyboard, accept or dismiss corrections, compare Sorani and Badini phrases, add teacher vocabulary, and take a five-question quiz.

## Run locally

Open `index.html` in your browser. Keep all the files together. No installation, API key, or build step is required.

## Publish on GitHub Pages

1. Upload all eight files from this folder to the root of your repository. Check that `index.html` appears next to this README.
2. Commit the files to the main branch.
3. In Settings → Pages, choose **Deploy from a branch**. Select **main** and **/(root)**, then save.
4. Once deployment finishes, use the link shown on the Pages screen.

[GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit the demo

- `index.html` contains the interface.
- `style.css` and `mountains.svg` control the design.
- `app.js` contains the keyboard, language rules, dictionary, conversation examples, and quiz.
- The two Noto Sans Arabic fonts are distributed with their license in `license.txt`.

The demo uses a small local dictionary and predefined rules. Conversation examples run on one device. Teacher entries stay in the current browser when local storage is available. They are not shared with other visitors.
