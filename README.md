# Shlok Games

A simple static HTML5 game arcade designed for GitHub Pages.

## Publish on GitHub Pages

1. Create a new public GitHub repository (for example `shlok-games`).
2. Upload everything in this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. GitHub will show the Pages URL after deployment.

## Add another game

- Put the game's files inside `games/<game-name>/`, or add a wrapper HTML file in `games/`.
- Then add another object to `assets/games.js`.

Example:

```js
{
  title: "My Game",
  slug: "my-game",
  category: "Arcade",
  emoji: "🎮",
  url: "games/my-game/index.html"
}
```

Only upload/host games and assets you have permission to distribute. Some third-party sites disable iframe embedding, so local HTML5 game files are more reliable.
