# Sanitized browser observations

These are manually transcribed excerpts of browser tool results. The linked
screenshots were captured during this session; no raw network logs were saved.

## Broken images

On both initial load and reload, the image inspection returned:

| Image source | Complete | Natural dimensions |
|---|---|---|
| `asdf.jpg` | true | 0 x 0 |
| `hjkl.jpg` | true | 0 x 0 |
| `img/avatar-blank.jpg` | true | 160 x 160 |

Two HTTP 404 resource errors were reported on each load.
[Screenshot after reload](broken-images.png).

## JavaScript onload error

On initial navigation and reload, the browser reported:

```text
TypeError: Cannot read properties of undefined (reading 'xyz')
  at loadError (https://the-internet.herokuapp.com/javascript_error:8:52)
  at onload (https://the-internet.herokuapp.com/javascript_error:12:30)
```

The page itself says it has a JavaScript error in the onload event.

## About destination

The visible About link on the Disappearing Elements page had the destination
`/about/`. Following it showed a **Not Found** heading and a browser 404
resource error. Reload returned HTTP 404 and the same heading.
[Screenshot after reload](about-not-found.png).
