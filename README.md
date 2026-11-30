# Rick-Morty

A Rick and Morty fan site in mid development. It uses HTML5, CSS3, and vanilla JavaScript.

## Local development

From the repository root, run the following command with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`. The home section shows the fullscreen cast background and a circular mouse cursor over the artwork. Use **Favorite Characters** in the navigation to see the character portraits. Stop the server with Ctrl+C.

Check that the navigation works with a keyboard and that the cursor returns to normal when it leaves the artwork. The background stays fixed while scrolling on desktop when reduced motion is off. The print stylesheet keeps the title, introduction, and credit on a light background.

## Project files

- `index.html` is the entry point.
- `css/style.css` holds site styles.
- `js/script.js` holds client-side behavior.
- `assets/images/` holds the wide and mobile versions of the fullscreen background from the *Rick and Morty* episode “Total Rickall.” Portrait screens up to `56rem` wide use the mobile crop. [Image source](https://github.com/BrettCrafton/Rick-and-Morty-Parasite-Detector/blob/HEAD/css/total-rickall.png)
- `AGENTS.md` contains development guidelines.

## Favorite Characters

Add profile text to the corresponding `character-blurb` paragraph in `index.html`. The character images supplied in `Webpage_Rick&Morty_images.zip` live in `assets/images/characters/`. Each card shows a main portrait and any additional pictures in an expandable gallery.

## Merch Store

The fictional catalog lives in the `merch` section of `index.html`. Its product images come from `Merch.zip` and live in `assets/images/merch/`.

## Deployment on Ubuntu with Nginx

Copy `index.html`, `css/`, `js/`, and any site assets into the site’s Nginx document root, preserving their directory structure. Give Nginx read access to the deployed files and keep Git metadata and development documentation outside the public directory. Configure `index.html` as the directory index, then check that the page and its assets load at the deployed URL.

Use relative URLs for site assets, such as `css/style.css` in `index.html` and `../assets/images/filename.webp` in stylesheets. Relative URLs let the site load from a domain root or a subdirectory.

## AI-assisted deployment experiment

We’re using Codex to test how much of the deployment workflow it can handle from a GitHub checkout. Codex reviewed the static site, staged the HTML, CSS, JavaScript, and images for `/rick-and-morty/`, and verified over local HTTP that all 23 staged files loaded.

The site is staged. Publishing it to Nginx and verifying the live URL are the next steps in the experiment.
