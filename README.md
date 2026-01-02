# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/9ab32a8f-723b-48f0-8e38-f8982f93e10d

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/9ab32a8f-723b-48f0-8e38-f8982f93e10d) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## Backend Setup (Optional)

The backend API server for the Amazon affiliate automation engine is located in the `/backend` directory.

### Prerequisites
- PostgreSQL 14+ installed and running
- Node.js 18+

### Quick Start

```sh
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your configuration

# Create PostgreSQL database
sudo -u postgres psql -c "CREATE DATABASE cod_cart_affiliate;"
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"

# Run migrations
npm run migrate

# Start backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

**Available endpoints:**
- `GET /health` - Health check
- `GET /api/status` - Server status

For detailed backend documentation, see `/backend/README.md`

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

### Frontend
This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

### Backend
The backend infrastructure for the Amazon affiliate automation engine:

- Node.js + Express
- TypeScript
- PostgreSQL + Sequelize ORM
- Winston (logging)
- See `/backend/README.md` for detailed documentation

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/9ab32a8f-723b-48f0-8e38-f8982f93e10d) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
