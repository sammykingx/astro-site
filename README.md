# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics

# remove @astroot-Houston as repo contributor (do this on a fresh install)
git commit --ammend --reset-author --no-edit
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

- Professional stack name: **Headless Django + Islands Architecture** or **Headless Python + Islands Architecture**
- Playful stack name:
    - **DARS Stack**: (Django, Astro, REST, SQL)
    - **FARS Stack**: (FastAPI, Astro, REST, SQL)
    - **PARS Stack**: (Python, Astro, REST, SQL)

Astro can either build to static files served directly by Nginx/Caddy with almost zero RAM overhead, or run as a lightweight SSR process alongside
