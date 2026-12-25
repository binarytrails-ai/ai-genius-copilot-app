# Run Zava Brew with Aspire (Optional)

> [!NOTE]
> Using Aspire is optional for this workshop. Aspire provides an alternative way to run and monitor the application locally.

## What Is Aspire?

Running an application with multiple services locally can be challenging. You may need to start each service separately, configure ports and connection strings, manage dependencies, and check logs across multiple terminals

Aspire simplifies this by letting you define, run, and monitor your application's services in one place. It's free, open source, and works with applications built using different languages and frameworks.

Aspire has two main components:

- **AppHost**: Defines your application's services, resources, and dependencies in code. It can be written in C# or TypeScript and can orchestrate applications built with JavaScript, Python, Go, Java, and other languages.
- **Aspire Dashboard**: Provides a web interface to monitor your services, check their health, view logs, and start, stop, or restart individual services.

To learn more, see [What is Aspire?](https://aspire.dev/get-started/what-is-aspire/).

## How Zava Brew Uses Aspire

Zava Brew includes a React frontend, a Hono API, and a SQLite database. Aspire brings these components together so you can start them with a single command and monitor them through the Aspire Dashboard.

The AppHost for Zava Brew is written in TypeScript, in `aspire-apphost/apphost.mts`. It defines these resources:

- **`sqlite`**: The SQLite database used by the application. It shares the same database file as npm run dev and includes a web viewer (sqlite-sqliteweb) for exploring the data
- **`api`**: The Hono API. Aspire configures its port and database connection and monitors its health.
- **`web`**: The React kiosk and barista board.

## Before You Start

- Finish the [Setup Instructions](./01-setup.md), including `npm install`.
- If Zava Brew is already running with `npm run dev`, press `Ctrl+C` in that terminal to stop it before continuing with Aspire.

## Install the Aspire CLI

1. Install the CLI:

   ```bash
   npm install -g @microsoft/aspire-cli
   ```

2. Verify the installation:

   ```bash
   aspire --version
   ```

## Start Zava Brew with Aspire

1. Open a terminal in your repository and run:

   ```bash
   npm run aspire:start
   ```

2. Once the application starts, the terminal displays a **Dashboard** URL. Open the full URL in your browser to access the Aspire Dashboard.

   **Note:** The Dashboard URL contains an authentication token. Keep this URL private.

3. In the Aspire Dashboard, check that both the API (`api`) and kiosk (`web`) show a **Running** status.

   ![The Aspire dashboard listing the Zava Brew resources, with api and web running and their URLs shown](assets/aspire/01-dashboard-resources.png)

4. Select the URL next to `web` to open the Zava Brew kiosk in your browser. The port numbers may differ from those shown in the screenshot.

5. When you're finished, return to the terminal and press `Ctrl+C` to stop the application.

> [!NOTE]
> Docker is not required to run Zava Brew with Aspire. Only the optional SQLite web viewer (`sqlite-sqliteweb`) requires Docker because it runs in a container. The API and kiosk can run without it.