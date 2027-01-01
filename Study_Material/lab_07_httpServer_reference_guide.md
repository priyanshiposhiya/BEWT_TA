# Lab 07: Creating an HTTP Server Using Node.js

## 1. Aim

To create an HTTP server using Node.js built-in `http` module, handle different URLs, and display content from text files using the `fs` module.

## 2. Learning objectives

After completing this lab, students should be able to:

- Create an HTTP server using `http.createServer()`.
- Start a server using `server.listen()`.
- Understand the request (`req`) and response (`res`) objects.
- Display different content based on the requested URL using `req.url`.
- Send status codes and set the content type.
- Read files using both synchronous and asynchronous file-reading methods.

## 3. Basic idea: How does a web server work?

A browser is called a **client**. When a user enters a URL, the browser sends a request to the server.

The Node.js server receives that request, checks what the user wants, and sends a response back to the browser.

Example:

1. Open `http://localhost:3000/Home` in the browser.
2. The browser sends a request to the Node.js server.
3. The server checks `req.url`.
4. The server sends the requested content.
5. The browser displays the response.

### Important terms

| Term | Simple meaning |
|---|---|
| `localhost` | The computer on which the server is running. |
| `3000` | The port number on which the server listens. |
| `req` | Contains information about the incoming request. |
| `res` | Used to prepare and send a response to the browser. |
| `req.url` | Tells us which URL path the browser requested. |

## 4. Important HTTP methods used in this lab

### `http.createServer()`

Creates an HTTP server. It accepts a callback function with two parameters: `req` and `res`.

```js
const server = http.createServer((req, res) => {
    // Handle the request and send a response here
});
```

- `req`: information received from the browser.
- `res`: used to send information back to the browser.

### `server.listen()`

Starts the server and makes it listen on a particular port.

```js
server.listen(3000, () => {
    console.log('Server started @3000');
});
```

Here, the server listens on port `3000`.

### `res.setHeader()`

Sets a response header. In our programs, we use it to tell the browser what type of content is being sent.

```js
res.setHeader('Content-Type', 'text/plain');
```

- `text/plain`: the browser receives ordinary text.
- `text/html`: the browser interprets the response as HTML.

### `res.statusCode`

Sets the HTTP status code of the response.

```js
res.statusCode = 200;
```

| Status code | Meaning | Use |
|---|---|---|
| `200` | OK | Request handled successfully. |
| `404` | Not Found | Requested page or route does not exist. |
| `500` | Internal Server Error | Server could not complete the request, for example because a file could not be read. |

### `res.write()`

Adds content to the response body.

```js
res.write('Hello from Node.js');
```

### `res.end()`

Finishes the response and sends it to the browser. Once the response is ended, we should not write more data to it.

```js
res.end();
```

**Remember:** `res.write()` writes content, while `res.end()` finishes the response.

## 5. Program 1: Create a simple HTTP server

### Code: `p1.js`

```js
const http = require('http');

const server = http.createServer((req, res) => {

    res.setHeader('Content-Type', 'text/plain');
    res.write('hello world from DU');
    res.end();

});

server.listen(3000, () => {
    console.log('server started @3000');
});
```

### Explanation

1. `require('http')` imports Node.js's built-in HTTP module.
2. `http.createServer()` creates the server.
3. The callback receives `req` and `res`.
4. `res.setHeader()` tells the browser that the response contains plain text.
5. `res.write()` adds the message `hello world from DU`.
6. `res.end()` completes the response.
7. `server.listen(3000)` starts the server on port 3000.

### Output

Terminal:

```text
server started @3000
```

Browser URL:

```text
http://localhost:3000
```

Browser output:

```text
hello world from DU
```

### What to explain to students

At this stage, our server sends the same message for every request. It does not check which page the user wants.

## 6. Program 2: Create a server with multiple pages

In Program 1, every URL receives the same response. Now we will use `req.url` to identify the requested page.

### Code: `p2.js`

```js
const http = require('http');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');

    if (req.url == '/Home') {
        res.statusCode = 200;
        res.write('<h1> hello from home page</h1>');

    } else if (req.url == '/contact') {
        res.statusCode = 200;
        res.write('<h1> hello from Contact page</h1>');

    } else if (req.url == '/student') {
        res.statusCode = 200;
        res.write('<h1> hello from Student page</h1>');

    } else if (req.url == '/main') {
        res.statusCode = 200;
        res.write('<h1> hello from Main page</h1>');

    } else if (req.url == '/about') {
        res.statusCode = 200;
        res.write('<h1> hello from About page</h1>');

    } else {
        res.statusCode = 404;
        res.write('Page not found');
    }

    res.end();
});

server.listen(3000, () => {
    console.log('server started @3000');
});
```

### Explanation

The important new concept is `req.url`.

For example, when the user opens:

```text
http://localhost:3000/contact
```

The value of `req.url` is:

```js
'/contact'
```

The `if-else if` conditions check the requested URL one by one.

- If the URL is `/Home`, the home page message is sent.
- If the URL is `/contact`, the contact page message is sent.
- If the URL is `/student`, the student page message is sent.
- If the URL is `/main`, the main page message is sent.
- If the URL is `/about`, the about page message is sent.
- If none of the conditions match, the server sends `404 Page not found`.

### Test these URLs

| URL | Expected browser output |
|---|---|
| `http://localhost:3000/Home` | hello from home page |
| `http://localhost:3000/contact` | hello from Contact page |
| `http://localhost:3000/student` | hello from Student page |
| `http://localhost:3000/main` | hello from Main page |
| `http://localhost:3000/about` | hello from About page |
| `http://localhost:3000/xyz` | Page not found |

### What to explain to students

A single server can handle multiple pages. We do not need to create a separate server for every page. We check the requested URL and send the appropriate response.

## 7. Program 3: Read text files and display their content

In Program 2, the page content is written directly inside the JavaScript file.

For larger content, keeping everything inside the JavaScript file is not convenient. We can store content in separate `.txt` files and read those files when a user visits a particular URL.

### Create these files

Keep the following files in the same folder:

```text
Lab-07/
|
|-- p3.js
|-- contact.txt
|-- about.txt
```

Example `contact.txt`:

```text
Welcome to the Contact Page.
You can contact us for more information.
```

Example `about.txt`:

```text
Welcome to the About Page.
This page contains information about us.
```

### Code: `p3.js`

The following version contains both synchronous and asynchronous file-reading examples.

```js
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/plain');

    if (req.url == '/Home') {
        res.statusCode = 200;
        res.write('Hello from home page');
        res.end();

    } else if (req.url == '/contact') {
        // Synchronous file reading
        res.statusCode = 200;

        try {
            const data = fs.readFileSync('contact.txt', 'utf8');
            res.write(data);
        } catch (err) {
            res.statusCode = 500;
            res.write('Error occurred while reading contact.txt');
            console.log(`Error is: ${err}`);
        }

        res.end();

    } else if (req.url == '/about') {
        // Synchronous file reading
        res.statusCode = 200;

        try {
            const data = fs.readFileSync('about.txt', 'utf8');
            res.write(data);
        } catch (err) {
            res.statusCode = 500;
            res.write('Error occurred while reading about.txt');
            console.log(`Error is: ${err}`);
        }

        res.end();

    } else if (req.url == '/contact-async') {
        // Asynchronous file reading
        fs.readFile('contact.txt', 'utf8', (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.write('Error occurred while reading contact.txt');
                console.log(`Error is: ${err}`);
            } else {
                res.statusCode = 200;
                res.write(data);
            }

            res.end();
        });

    } else {
        res.statusCode = 404;
        res.write('Page not found');
        res.end();
    }
});

server.listen(3000, () => {
    console.log('Server started @3000');
});
```

### Explanation of synchronous reading: `fs.readFileSync()`

```js
const data = fs.readFileSync('contact.txt', 'utf8');
res.write(data);
```

- `fs` is the built-in Node.js File System module.
- `readFileSync()` reads the file synchronously.
- `'contact.txt'` is the name of the file.
- `'utf8'` tells Node.js to return the file content as a readable string.
- `data` stores the content read from the file.
- `res.write(data)` sends that content to the browser.

**What does synchronous mean?**

Synchronous means Node.js waits for the file-reading operation to finish before moving to the next statement.

We use `try-catch` to handle errors, such as when the file does not exist.

### Explanation of asynchronous reading: `fs.readFile()`

The additional route `/contact-async` demonstrates asynchronous file reading.

```js
fs.readFile('contact.txt', 'utf8', (err, data) => {
    if (err) {
        res.statusCode = 500;
        res.write('Error occurred while reading contact.txt');
    } else {
        res.statusCode = 200;
        res.write(data);
    }

    res.end();
});
```

- `fs.readFile()` starts reading the file without blocking the server while the operation is in progress.
- `err` contains error information if the file cannot be read.
- `data` contains the file content when reading is successful.
- The callback function runs after the file-reading operation completes.
- `res.end()` is called inside the callback because the file content must be available before the response is completed.

**Important difference:**

| `readFileSync()` | `readFile()` |
|---|---|
| Synchronous | Asynchronous |
| Waits for the file operation to finish. | Does not block while waiting for the file operation. |
| Returns file content directly. | Provides file content through a callback. |
| Can block other work on the Node.js event loop. | Allows Node.js to continue handling other work while the file is being read. |

### Why is `res.end()` inside the asynchronous callback?

Consider this:

```js
fs.readFile('contact.txt', 'utf8', (err, data) => {
    res.write(data);
});

res.end();
```

This is incorrect because `res.end()` may execute before the file-reading operation finishes.

The correct approach is:

```js
fs.readFile('contact.txt', 'utf8', (err, data) => {
    res.write(data);
    res.end();
});
```

Now the response is completed only after the file-reading operation has finished.

### Test these URLs

| URL | What happens |
|---|---|
| `http://localhost:3000/Home` | Displays the home message. |
| `http://localhost:3000/contact` | Reads `contact.txt` synchronously. |
| `http://localhost:3000/about` | Reads `about.txt` synchronously. |
| `http://localhost:3000/contact-async` | Reads `contact.txt` asynchronously. |
| `http://localhost:3000/xyz` | Displays Page not found. |

## 8. How to run the programs

Open the terminal in the folder containing the JavaScript file.

Run Program 1:

```bash
node p1.js
```

Run Program 2:

```bash
node p2.js
```

Run Program 3:

```bash
node p3.js
```

After starting a program, open the corresponding URL in your browser.

**Note:** Stop the currently running server using `Ctrl + C` before starting another program on the same port.

## 9. Quick revision

| Concept | Purpose |
|---|---|
| `require('http')` | Imports the HTTP module. |
| `http.createServer()` | Creates an HTTP server. |
| `req.url` | Identifies the requested URL path. |
| `res.setHeader()` | Sets response information such as content type. |
| `res.statusCode` | Sets the HTTP response status. |
| `res.write()` | Writes content to the response. |
| `res.end()` | Finishes the response. |
| `server.listen()` | Starts listening on a port. |
| `require('fs')` | Imports the File System module. |
| `fs.readFileSync()` | Reads a file synchronously. |
| `fs.readFile()` | Reads a file asynchronously. |
| `try-catch` | Handles errors in synchronous code. |
| `err` | Contains error information in the asynchronous callback. |

## 10. Viva questions

1. What is the purpose of the Node.js `http` module?
2. What is the difference between `req` and `res`?
3. What is the purpose of `http.createServer()`?
4. What does `server.listen(3000)` do?
5. What is the purpose of `req.url`?
6. What is the difference between status codes `200` and `404`?
7. What is the purpose of `res.setHeader()`?
8. What is the difference between `res.write()` and `res.end()`?
9. Why do we use the `fs` module?
10. What is the difference between `readFileSync()` and `readFile()`?
11. What is synchronous file reading?
12. What is asynchronous file reading?
13. Why is `res.end()` placed inside the callback of `fs.readFile()`?
14. What happens if the requested text file does not exist?

## 11. Final understanding

- **Program 1:** Create a basic server and send a simple response.
- **Program 2:** Handle multiple URLs using `if-else` conditions.
- **Program 3:** Read external text files and send their content to the browser.
- **Additional example:** Understand the difference between synchronous and asynchronous file reading.
