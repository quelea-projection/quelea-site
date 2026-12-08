# Quelea website

This is a static website; there is no build step or package installation.

To preview it locally from the project directory, run:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ and stop the server with Ctrl+C. Some features, including Google Translate and external links, require an internet connection.

The displayed release version is set in `js/version.js`. Update `queleaVersion` there to change it across the homepage, resources, contributors, and version history pages. This runs directly in the browser and works on GitHub Pages without a build step; the version display requires JavaScript.
