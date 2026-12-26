# Working on the blog

## Preview

```shell
bin/serve
```

Opens at http://localhost:4000 and includes drafts. It runs the same Jekyll version as GitHub Pages, in Docker.

## Write an article

```shell
bin/post new "Autoscaling with KEDA"        # creates _drafts/autoscaling-with-keda.md
bin/post publish autoscaling-with-keda      # moves it to _posts/ with today's date
```

The newest article is the top story on the home page. Commit and push to put it live.

## Colours, covers and the reading list

- `_data/topics.yml` sets the title bar colour of each topic. An article uses its first category.
- `bin/art my-slug "Serverless"` draws the cover used for the top story. `bin/post new` runs it for you.
- `bin/share my-slug` makes the image shown when the article is shared on LinkedIn or Slack. `bin/post publish` runs it for you. Run it again if you change the title.
- `_data/start_here.yml` is the "Build a platform" list on the home page.

The outline lives in `_templates/article.md`. Front matter you can use:

| Field | Shows |
|---|---|
| `description` | Intro under the title, article lists, search and link previews |
| `image` | Cover and link preview. `show_image: false` keeps it out of the article |
| `time` | How long it takes to follow along |
| `tested_with` | List of tools and versions |
| `code` | Link to the source code |
| `last_modified_at` | Updated date |

Put these on the line right after a block:

| Marker | Use it on |
|---|---|
| `{: .note}` | A paragraph or quote with a side remark |
| `{: .warning}` | Anything risky or costly |
| `{: .check}` | How to verify the step |
| `{: .output}` | A code block that shows a result. It gets no copy button |
| `{: data-file="name.yaml"}` | A code block the reader should save as a file |

Store images in `assets/images/`, not on an image host, and prefer WebP under 300 KB.
