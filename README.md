# Taplink

Taplink is a full-stack link-in-bio web application with a React + Vite frontend and an Express/MongoDB backend. It includes user authentication, profile and link management, image uploads, and AI-powered bio/link suggestions.

## Repository structure

- `client/` - React frontend built with Vite
- `server/` - Express backend with MongoDB, authentication, and AI integration

## Quick start

1. Install server dependencies:
   ```bash
   cd server
   npm install
   ```
2. Create a `.env` file in `server/` with at least the following variables:
   ```env
   MONGO_URI=mongodb://localhost:27017/taplink
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_gemini_api_key
   PORT=5000
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. Open a second terminal and install client dependencies:
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

## Local development

- Server default port: `5000`
- Client default port: `5173`

## Notes

- The backend serves image uploads from the `/uploads` directory.
- Do not commit sensitive values like `JWT_SECRET` or `GEMINI_API_KEY` to source control.
- For API documentation and frontend details, see `server/README.md` and `client/README.md`.
