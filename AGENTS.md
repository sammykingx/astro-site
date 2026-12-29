## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Rules

### Component Scripts & Data Loading
- Keep components lean and strictly responsible for presenting data.
- Component script blocks may only:
  1. Import components.
  2. Import the corresponding loader function from `src/loaders/**`.
  3. Call the loader to assign a result variable used in the template.
- Do not put `fetch`, filtering, mapping/reshaping, or default fallbacks (`??` / `||`) in components; keep all of that in `src/loaders/**`.

> Bad (logic inside component)
> - Calling `fetch()`, `.filter()` / `.map()`, or fallback defaults directly in `.astro` frontmatter.
---
> Good (delegated to `src/loaders/**`)
> - `src/loaders/posts.ts` exports `loadPublishedPosts()` returning ready-to-render items with defaults.
> - `PostsList.astro` only imports `Badge` and `loadPublishedPosts`, sets `const posts = await loadPublishedPosts()`, and renders `posts`.

### Grid & Flex Child Elements
- Use `<Fragment>` instead of a `<div>` when wrapping, mapping, or conditionally rendering child elements inside a CSS `grid` or `flex` container in `.astro` files so unintended grid cells or flex items doesn't break `grid-template-columns`, `gap`, `flex-grow`, or alignment.
```astro
// Bad design
<div class="grid grid-cols-2 gap-4">
  {items.map((item) => (
    <div class="contents-wrapper">
        {item.isFeatured && <span class="badge">Featured</span>}
        <Card title={item.title} />
    </div>
  ))}
</div>

// Good design
<div class="grid grid-cols-2 gap-4">
  {items.map((item) => (
    <Fragment>
      {item.isFeatured && <span class="badge">Featured</span>}
      <Card title={item.title} />
    </Fragment>
  ))}
</div>
```