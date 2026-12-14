# NITC Inventory Tracking System

NIT Calicut students and staff can use this portal to find lab equipment, report problems and review equipment requests. The dashboard shows total equipment and breaks down working, faulty and under-repair items by lab.

The frontend uses React, Vite and Tailwind CSS. The Express API uses Mongoose to store data in MongoDB.

## Run locally

Use Node.js 22.12 or a later 22.x release, or Node.js 24.x, with npm. You also need a running MongoDB instance. Run the commands below from the repository root.

### 1. Install dependencies

The client and server have separate lockfiles. Install both sets of dependencies.

```sh
npm ci --prefix server
npm ci --prefix client
```

### 2. Configure the API

The API loads `server/.env` regardless of which directory you launch it from. **Git currently tracks this file.** Keep private values in your shell environment and avoid committing secrets. Existing environment variables take precedence over the file.

| Variable | Purpose | Local example |
| --- | --- | --- |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/nitc_inventory` |
| `JWT_SECRET` | Private key used to sign login tokens | Generate a unique random value |
| `PORT` | API port | `5000` |
| `FRONTEND_URL` | Browser origin allowed by the API | `http://localhost:5173` |
| `ADMIN_EMAILS` | Optional comma-separated list of emails eligible for admin registration | Leave empty for ordinary users |

For a local PowerShell session, run the following in the terminal where you will start the API. This generates a temporary signing secret. Generating a new one invalidates existing login tokens.

```powershell
$env:MONGO_URI = "mongodb://127.0.0.1:27017/nitc_inventory"
$env:JWT_SECRET = node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
$env:PORT = "5000"
$env:FRONTEND_URL = "http://localhost:5173"
```

### 3. Start MongoDB

If you installed MongoDB as a Windows service, check its status in PowerShell.

```powershell
Get-Service MongoDB
```

If the status is `Stopped`, open PowerShell as Administrator and run `Start-Service MongoDB`. Skip this step when using a running remote database.

### 4. Start the API and frontend

In the terminal you configured in step 2, start the API.

```sh
npm start
```

Wait for the MongoDB connection message. The API starts listening only after the database connects. Open [the API root](http://localhost:5000/) to check that it responds.

In a second terminal, start Vite.

```sh
npm run dev --prefix client
```

Open [the inventory portal](http://localhost:5173/). If the API runs elsewhere, set `VITE_API_URL` in `client/.env` to the full API base URL, including `/api`, then restart Vite. The default is `http://localhost:5000/api`.

## First sign-in

1. Select **Create an account** and enter your name, email, a password of at least six characters and your lab.
2. Sign in with the new account. The dashboard opens after authentication.
3. Open **Equipment** to browse records or **Complaints** to report an issue. A new database may have no equipment yet.

## Roles and approvals

| Role | Available actions |
| --- | --- |
| User | View the dashboard, browse equipment, submit complaints and view a profile |
| Lab in-charge | Also submit new equipment for admin review |
| Admin | Add equipment directly, approve or reject pending submissions and manage users |

The registration form creates a standard user. Adding an email to `ADMIN_EMAILS` alone does not promote an account. Equipment submitted by a lab in-charge starts as **Pending Approval**. Equipment added by an admin is automatically approved.

## Development

| Command from the repository root | Result |
| --- | --- |
| `npm run dev --prefix server` | Run the API with automatic restarts through nodemon |
| `npm run dev --prefix client` | Start the Vite development server |
| `npm run build --prefix client` | Build the frontend into `client/dist` |
| `npm run preview --prefix client` | Serve the built frontend locally |

For preview, set `FRONTEND_URL` to the origin printed by Vite and restart the API. The root `npm test` script is a placeholder. To check a change manually, build the client, sign in, open the equipment list and verify the affected workflow with the appropriate role.

### Code map

- [Client routes](client/src/main.jsx) connect URLs to [pages](client/src/pages/).
- [Shared components](client/src/components/) and [styles](client/src/styles/) define the layout and appearance.
- [Axios configuration](client/src/api/axios.js) sets the API base URL and attaches the login token.
- [Server entry point](server/server.js) loads configuration, connects to MongoDB and mounts the [API routes](server/src/routes/).
- [Controllers](server/src/controllers/) handle requests using [Mongoose models](server/src/models/).

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| `ECONNREFUSED 127.0.0.1:27017` | Check that MongoDB is running and listening on the host and port in `MONGO_URI`. Restart the API after restoring the connection. |
| `users.findOne()` buffering timeout | Check the API terminal for a database connection error. Confirm the URI and restart the API before retrying registration. |
| The login screen loads but the service is unavailable | Open the API root. If it responds, compare `VITE_API_URL` with the API address and `FRONTEND_URL` with the browser origin. |
| The browser uses a different port | Vite may select another port if 5173 is busy. Use the URL it prints and update `FRONTEND_URL` accordingly. |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch and pull request workflow.

This project began as an MTech SSL Lab project at NIT Calicut in the Monsoon 2025 semester. Rohit completed the initial setup on September 22, 2025.

