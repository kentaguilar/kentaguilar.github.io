---
layout: post
title: Docker in 15 Minutes
date: 2026-12-09 09:00:00 +0800
description: A fast, practical tour of Docker, from your first container to a multi-service app with Docker Compose.
tags: docker devops containers tutorial
categories: engineering
thumbnail: assets/img/posts/docker-in-15-minutes.svg
toc:
  sidebar: left
---

{% include figure.liquid loading="eager" path="assets/img/posts/docker-in-15-minutes.svg" class="img-fluid rounded z-depth-1" alt="Stacked containers next to a terminal running docker compose up" %}

"It works on my machine" has ended more friendships than any other sentence in software. Docker fixes that by packaging your app together with everything it needs to run, so it behaves the same on your laptop, your teammate's laptop and the production server. This very website runs locally with a single `docker compose up`.

Give me 15 minutes.

## Minute 0-2: The four ideas you need

- **Image**: a read-only template containing your app, its runtime and its dependencies. Think of it as a recipe, or a class.
- **Container**: a running instance of an image. Isolated, disposable and fast to start. Think of it as the meal, or an object.
- **Dockerfile**: the text file that describes how to build an image, step by step.
- **Registry**: where images are stored and shared, such as Docker Hub or your cloud provider's registry.

Containers are not virtual machines. They share the host's kernel, which is why they start in seconds and you can run dozens on a laptop.

## Minute 2-4: Install and run your first container

Install **Docker Desktop** (Windows and macOS) or **Docker Engine** (Linux) from [docker.com](https://www.docker.com/), then:

```bash
docker --version
docker run hello-world
```

That second command downloaded an image, created a container from it, ran it, and printed a message. Now something more useful, a web server:

```bash
docker run -d --name web -p 8080:80 nginx
```

Open `http://localhost:8080` and you will see the nginx welcome page.

- `-d` runs it in the background (detached).
- `--name web` gives it a friendly name.
- `-p 8080:80` maps port 8080 on your machine to port 80 inside the container.

## Minute 4-6: Everyday commands

```bash
docker ps                 # running containers
docker ps -a              # all containers, including stopped ones
docker logs -f web        # follow a container's logs
docker exec -it web sh    # open a shell inside a running container
docker stop web           # stop it
docker start web          # start it again
docker rm -f web          # remove it (forcefully, even if running)

docker images             # images on your machine
docker pull python:3.13   # download an image
docker rmi nginx          # remove an image
```

Containers are meant to be **disposable**. Stop thinking of them as servers you maintain, and start thinking of them as processes you can throw away and recreate at any time.

## Minute 6-9: Write your own Dockerfile

Here is a small Node.js app. The same pattern works for Python, Go, .NET or anything else.

```javascript
// index.js
const http = require("http");
const port = process.env.PORT || 3000;

http.createServer((req, res) => res.end("Hello from a container!\n")).listen(port, () => console.log(`Listening on ${port}`));
```

```dockerfile
# Dockerfile
FROM node:22-alpine

WORKDIR /app

# Copy dependency files first so this layer is cached between builds
COPY package*.json ./
RUN npm ci --omit=dev

# Then copy the rest of the source code
COPY . .

ENV PORT=3000
EXPOSE 3000

# Do not run as root inside the container
USER node

CMD ["node", "index.js"]
```

Add a `.dockerignore` so you do not copy junk into the image:

```text
node_modules
.git
*.log
.env
```

Build and run it:

```bash
docker build -t hello-app:1.0 .
docker run -d --name hello -p 3000:3000 hello-app:1.0
curl http://localhost:3000
```

**How builds stay fast:** every instruction in a Dockerfile creates a cached **layer**. Docker reuses a layer until something it depends on changes. That is why we copy `package*.json` and install dependencies _before_ copying the source code: editing your code does not force a full reinstall of every package.

## Minute 9-11: Data, configuration and networking

Containers lose their writable data when they are removed. Use **volumes** for anything that must survive:

```bash
docker volume create appdata
docker run -d --name db \
  -e POSTGRES_PASSWORD=change-me \
  -v appdata:/var/lib/postgresql/data \
  postgres:17
```

- **Named volumes** (`-v appdata:/path`) are managed by Docker and are ideal for databases.
- **Bind mounts** (`-v "$(pwd)":/app`) map a folder from your machine into the container, which is perfect for live-editing code during development.
- **Environment variables** (`-e KEY=value` or `--env-file .env`) keep configuration out of the image. Never bake secrets into an image.

Containers on the same user-defined **network** can reach each other by name:

```bash
docker network create appnet
docker run -d --name db --network appnet -e POSTGRES_PASSWORD=change-me postgres:17
docker run -d --name api --network appnet -p 3000:3000 hello-app:1.0
# inside "api", the database is reachable at host "db", port 5432
```

## Minute 11-13: Docker Compose for multi-service apps

Typing long `docker run` commands gets old fast. **Docker Compose** describes your whole stack in one file:

```yaml
# compose.yaml
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgres://app:change-me@db:5432/app
    depends_on:
      - db

  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: change-me
      POSTGRES_DB: app
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

```bash
docker compose up -d        # build and start everything
docker compose logs -f web  # follow one service's logs
docker compose ps           # see what is running
docker compose down         # stop and remove containers (volumes are kept)
docker compose down -v      # ...and remove volumes too
```

Compose creates a private network automatically, so `web` reaches the database simply at the host name `db`. For real projects, move passwords into an `.env` file that is not committed to git.

## Minute 13-14: Smaller, safer images

A few habits make a big difference in production:

- **Use slim base images** such as `-alpine` or `-slim` variants, and pin versions (`node:22-alpine`, not `node:latest`).
- **Run as a non-root user**, as we did with `USER node`.
- **Use multi-stage builds** to keep build tools out of the final image:

```dockerfile
# Stage 1: build
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: run (only the compiled output and production dependencies)
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
USER node
CMD ["node", "dist/index.js"]
```

- **One process per container.** Let Compose or your orchestrator connect them.
- **Scan and update regularly.** Rebuild images to pick up security patches in the base image.

## Minute 14-15: Clean up and what to learn next

Docker can quietly eat disk space. Reclaim it with:

```bash
docker system df          # see what is using space
docker system prune       # remove stopped containers, unused networks and dangling images
docker image prune -a     # remove all images not used by a container
```

**Next steps:**

1. Containerize one real project you work on, and add a `compose.yaml` with its database.
2. Push an image to a registry with `docker tag` and `docker push`.
3. Run your image in a CI pipeline so every build is tested in the same environment it ships in.
4. When you outgrow a single machine, look at managed container services or Kubernetes.

That is Docker. Fifteen minutes to learn the basics, and no more "it works on my machine".
