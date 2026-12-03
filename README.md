Before you start

[ ] Install Node.js (LTS), Git and VS Code.
[ ] Check them in a terminal: node -v, npm -v, git --version.
[ ] Make a free MongoDB Atlas account. Each person needs their own database, so don't share connection strings.

1. Clone the project

bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO

2. Create your own database

[ ] In Atlas, create a free cluster.
[ ] Create a database user with a username and password. Keep the password simple, with letters and numbers only.
[ ] In the network access settings, allow your computer's IP address.
[ ] Copy the connection string and put your username and password in it. Add a database name before the ?, like /taskdemo.

3. Set up the server (Terminal 1)

bash
cd server
npm install
[ ] Copy .env.example to a new file named .env (copy .env.example .env on Windows, cp .env.example .env on Mac or Linux).
[ ] Open .env and replace the placeholder with your own connection string:
PORT=5000
MONGO_URI=your-own-atlas-connection-string
[ ] Start the server: node server.js (or npm run dev).
[ ] You should see "Connected to MongoDB" and "Server running on port 5000". Open http://localhost:5000/api/tasks and you should see [].

4. Set up the client (open a second terminal)

bash
cd client
npm install
[ ] Create a file client/.env with:
VITE_API_URL=http://localhost:5000
[ ] Start it: npm run dev.
[ ] Open http://localhost:5173.

5. Test it

[ ] Add a task, tick it done, then delete it.
[ ] Open Atlas and confirm the task appears in the tasks collection.

Keep both terminals running. If you edit a .env file, stop that program with Ctrl+C and start it again.

If something breaks

Problem	Likely fix
ERR_CONNECTION_REFUSED in the browser	The server isn't running. Start Terminal 1
"Database connection failed"	Wrong connection string or password, or your IP isn't allowed in Atlas
Cannot find module	You forgot npm install in that folder
App shows "Could not load tasks"	Check that the server is running and client/.env is correct
Port 5000 already in use (common on Mac)	Change PORT to 5001 in server/.env and VITE_API_URL in client/.env, then restart both
