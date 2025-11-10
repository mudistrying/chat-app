# Simple WebSocket Chat Application

This project is a foundational "Hello, World!" for real-time web communication using WebSockets. It consists of a simple Node.js backend server and an HTML/JavaScript frontend client. The application allows multiple users to connect and exchange messages in real-time, which are broadcast to all other connected users.

This repository serves as a practical, hands-on guide for understanding the core concepts of the WebSocket protocol.

## 🎯 Learning Objectives

By building this project, you will learn how to:
-   Set up a Node.js project and manage its dependencies.
-   Instantiate a WebSocket server (`ws`) and handle client connections.
-   Establish a WebSocket connection from a browser client.
-   Manage the state of multiple connected clients on a server.
-   Implement a broadcast mechanism to relay messages to all clients.
-   Handle the fundamental WebSocket events: `open`, `message`, and `close`.
-   Dynamically manipulate the DOM to display received messages.

## 🛠️ Technologies Used

*   **Backend**:
    *   [Node.js](https://nodejs.org/) - A JavaScript runtime environment.
    *   [ws](https://github.com/websockets/ws) - A popular, fast, and easy-to-use WebSocket library for Node.js.
*   **Frontend**:
    *   HTML
    *   CSS (minimal)
    *   Vanilla JavaScript (ES6)

## ✅ Prerequisites

Before you begin, ensure you have the following installed on your machine:
*   [Node.js](https://nodejs.org/en/download/) (which includes `npm`, the Node Package Manager)

## 🚀 Setup and Installation

Follow these steps to get the project up and running on your local machine.

1.  **Create a project directory:**
    ```bash
    mkdir websocket-chat
    cd websocket-chat
    ```

2.  **Initialize the Node.js project:**
    This command creates a `package.json` file to manage project dependencies.
    ```bash
    npm init -y
    ```

3.  **Install the WebSocket library:**
    ```bash
    npm install ws
    ```

4.  **Create the necessary files:**
    Create two files in your project directory:
    *   `server.js` (for the backend server code)
    *   `index.html` (for the frontend client code)

Your file structure should look like this:

websocket-chat/
├── node_modules/
├── index.html
├── package.json
├── package-lock.json
└── server.js

## ▶️ Running the Application

You need to run the server first, then open the client in your browser.

1.  **Start the WebSocket Server:**
    Open your terminal, navigate to the project directory, and run the following command:
    ```bash
    node server.js
    ```
    If successful, you should see a message in your terminal, such as `WebSocket server is running on ws://localhost:8080`.

2.  **Open the Client:**
    Open the `index.html` file in your web browser. You can usually do this by right-clicking the file and selecting "Open with..." or by dragging it into a browser window.

3.  **Test the Chat:**
    To see the real-time functionality, open `index.html` in **two or more separate browser windows or tabs**. Type a message in one window and hit "Send." You should see the message appear instantly in all other windows.

---

## 🔬 How It Works: Core Concepts

### The Server (`server.js`)
-   **Initialization**: Creates a standard Node.js HTTP server and then attaches a `WebSocketServer` instance from the `ws` library to it.
-   **Connection Handling**: The server listens for a `connection` event. When a new client connects, it adds the client's connection object to a central list (e.g., a `Set`) of all active clients.
-   **Message Handling**: For each connected client, the server listens for a `message` event. When a message is received from one client, the server iterates through its list of *all* connected clients and sends (broadcasts) that message to each one.
-   **Disconnection Handling**: The server listens for a `close` event on each client's connection. When a client disconnects, it is removed from the central list to prevent the server from trying to send messages to a closed connection.

### The Client (`index.html`)
-   **HTML Structure**: A simple interface with an input field for typing messages, a "Send" button, and a list element (`<ul>`) to display the chat history.
-   **JavaScript Logic**:
    1.  **Connection**: When the page loads, the script creates a new `WebSocket` object, pointing to the server's address (`ws://localhost:8080`).
    2.  **Sending Messages**: An event listener on the "Send" button captures the text from the input field and uses the `websocket.send()` method to transmit it to the server.
    3.  **Receiving Messages**: An `onmessage` event handler is defined for the WebSocket object. When a message arrives from the server, this function is triggered. It creates a new list item (`<li>`) element, sets its content to the message data, and appends it to the chat history list, making it visible to the user.

---

## 📝 Step-by-Step Assignment Guide

This project was built following a detailed, step-by-step guide designed for learning. You can find the complete instructional prompt below.

<details>
<summary><strong>Click to expand the full assignment prompt</strong></summary>

### **Module 1: Setting Up the WebSocket Server**

**Step 1.1: Project Initialization**
*   **Leading Question:** How do you use `npm` from your terminal to create a `package.json` file?
*   **Resource:** [npm-init documentation](https://docs.npmjs.com/cli/v8/commands/npm-init)

**Step 1.2: Installing Dependencies**
*   **Leading Question:** What `npm` command do you use to install the `ws` library?
*   **Resource:** [npm-install documentation](https://docs.npmjs.com/cli/v8/commands/npm-install)

**Step 1.3: Creating the Server File & Basic HTTP Server**
*   **Leading Questions:** Inside `server.js`, how do you import Node's `http` module and create a basic server that listens on port `8080`?
*   **Resource:** [Node.js `http.createServer()` documentation](https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener)

**Step 1.4: Initializing the WebSocket Server**
*   **Leading Questions:** How do you import the `ws` library and attach a `WebSocket.Server` to the HTTP server you just created?
*   **Resource:** [The `ws` library's "Simple Server" example](https://github.com/websockets/ws#simple-server)

**Step 1.5: Handling New Connections**
*   **Leading Questions:** What event on the `WebSocket.Server` fires when a new client connects? How do you listen for it?
*   **Resource:** [The `ws` Server `connection` event](https://github.com/websockets/ws/blob/master/doc/ws.md#event-connection)

### **Module 2: Building the Client-Side Interface**

**Step 2.1: The HTML Structure**
*   **Leading Question:** In `index.html`, what are the essential tags for a message list, a text input, and a send button?
*   **Resources:** [`<ul>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul), [`<input type="text">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/text), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button)

**Step 2.2: Establishing a WebSocket Connection from the Client**
*   **Leading Questions:** In your JavaScript, how do you create a new `WebSocket` object? What URL should it connect to?
*   **Resource:** [The `WebSocket()` constructor (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/WebSocket)

**Step 2.3: Verifying the Connection**
*   **Leading Question:** Which event handler property (`onopen`, `onmessage`, etc.) is executed when the connection is successfully established?
*   **Resource:** [`WebSocket.onopen` event handler (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/onopen)

### **Module 3: Implementing Full Communication**

**Step 3.1: Sending a Message from the Client**
*   **Leading Questions:** How do you get the input's value and send it to the server using the `websocket.send()` method when the button is clicked?
*   **Resources:** [`document.getElementById()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById), [`WebSocket.send()`](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send)

**Step 3.2: Receiving and Broadcasting on the Server**
*   **Leading Questions:** In `server.js`, what event on an individual client connection is for receiving messages? How do you loop through all connected clients to broadcast the message to everyone?
*   **Resources:** [The `ws` Client `message` event](https://github.com/websockets/ws/blob/master/doc/ws.md#event-message), [JavaScript `Set` object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)

**Step 3.3: Receiving and Displaying on the Client**
*   **Leading Questions:** Back in `index.html`, which event handler is for receiving messages? How do you create a new `<li>` element and add it to the DOM?
*   **Resources:** [`WebSocket.onmessage`](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/onmessage), [`document.createElement()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement), [`Node.appendChild()`](https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild)

### **Module 4: Graceful Disconnections**

**Step 4.1: Handling Client Disconnections**
*   **Leading Questions:** On the server, what event fires when a client disconnects? How do you use this event to remove the client from your list of active connections?
*   **Resources:** [The `ws` Client `close` event](https://github.com/websockets/ws/blob/master/doc/ws.md#event-close)

</details>