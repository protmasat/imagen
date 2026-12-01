# Imagen

Imagen is my own self-hosted object storage service, starting with images. You upload a file with a name and description, and Imagen stores it on disk, keeps its metadata in MongoDB, and serves it back over a simple REST API.

It is one building block of **Digita City**, a larger set of services I'm building under [protmasat](https://github.com/protmasat).

> **Status:** early development. Upload, update and read endpoints work, delete and auth are not built yet.

## How it works

```
client ──► POST /api/v1/images/upload ──► file saved to uploads/
                                      └─► metadata saved to MongoDB
client ◄── GET  /uploads/<filename>   ◄── file served statically
```

- Files are stored on disk in `uploads/` under a unique name (`timestamp-uuid.ext`).
- Metadata (name, description, file path, timestamps) is stored in MongoDB.
- Image names are unique.

## Tech stack

Node.js, Express 5, MongoDB (Mongoose), Multer, Docker.

## Getting started

### Requirements

- Node.js 20+
- A running MongoDB instance

### Run locally

```bash
cd logic
npm install
```

Create `logic/.env`:

```env
PORT=3400
MONGO_URI=mongodb://localhost:27017/imagen
```

Start the server:

```bash
npm run dev     # with auto-reload
npm start       # plain
```

The API is now at `http://localhost:3400`.

### Run with Docker

```bash
cd logic
docker build -t imagen -f dockerfile .
docker run -p 3400:3400 -e MONGO_URI=<your-mongo-uri> -v imagen-uploads:/app/uploads imagen
```

The volume keeps uploaded files when the container is replaced.

## API

Base path: `/api/v1`

| Method | Endpoint          | Description                      |
| ------ | ----------------- | -------------------------------- |
| POST   | `/images/upload`  | Upload an image with metadata    |
| GET    | `/images`         | List all images (newest first)   |
| GET    | `/images/:id`     | Get one image by id              |
| GET    | `/healthy`        | Health check                     |
| GET    | `/uploads/<file>` | Download the stored file itself  |
| GET    | `/images:id` | Update image  |

### Upload example

```bash
curl -X POST http://localhost:3400/api/v1/images/upload \
  -F "file=@./photo.jpg" \
  -F "metadata[name]=sunset" \
  -F "metadata[description]=Sunset over the city"
```

The full OpenAPI spec is in [logic/docs/openapi.yaml](logic/docs/openapi.yaml).

## Project structure

```
logic/
├── server.js        # app entry point
├── routes/          # API routes (images)
├── models/          # Mongoose models
├── middleware/      # error handling, health check, 404
├── config/          # database and OpenAPI setup
├── docs/            # OpenAPI spec
└── dockerfile
```

## Roadmap

- [ ] Get image by name
- [ ] Update and delete images
- [ ] File type and size limits
- [ ] Authentication
- [ ] Support for non-image files (full object storage)

## References

- [Multer middleware](https://expressjs.com/en/resources/middleware/multer/)
