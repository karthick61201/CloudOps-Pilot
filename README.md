# CloudOps IT Service Desk

A responsive, white-theme frontend demonstration project for S3 static website hosting.

## Project structure

- `index.html` - application markup
- `css/style.css` - white theme and responsive layout
- `js/app.js` - navigation, demo tickets, search, filters, and local browser storage

## Run locally

Open `index.html` in a modern browser. No build tools or dependencies are required.

## Deploy to Amazon S3

1. Open your general purpose S3 bucket.
2. Upload `index.html` to the bucket root.
3. Upload the `css/` and `js/` folders, preserving their folder structure.
4. In Properties > Static website hosting, enable hosting and set the index document to `index.html`.
5. Configure the bucket policy and public access settings required by your assignment.
6. Open the S3 website endpoint.
                                     Thanks Note for my contribution

## Important notes

- This is a frontend-only demo. Ticket data is stored in the visitor's browser using `localStorage`.
- There is no backend, authentication, real ticket API, or live infrastructure monitoring.
- Do not use this demo as a production helpdesk without adding a secure backend and access controls.
- Public S3 website hosting makes website content publicly readable. Never upload secrets, credentials, or private data.
