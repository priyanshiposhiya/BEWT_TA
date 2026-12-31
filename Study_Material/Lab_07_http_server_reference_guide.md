# Lab 07 -- HTTP Server Using Node.js Core Modules

## 1. Learning objectives

After this lab, students should be able to:

-   Create a basic HTTP server using Node.js.
-   Understand the request (`req`) and response (`res`) objects.
-   Check the requested URL and return different responses.
-   Read file contents and send them to the browser.
-   Understand the difference between synchronous and asynchronous file
    reading.
-   Explain the HTTP request--response cycle.

------------------------------------------------------------------------

## 2. What is an HTTP server?

HTTP stands for **HyperText Transfer Protocol**. It is a protocol used
by a client and a server to communicate.

-   **Client:** Usually a web browser that sends a request.
-   **Server:** A program that receives the request, processes it, and
    sends a response.
-   **Request:** A message sent by the client asking for a resource or
    action.
-   **Response:** The message sent back by the server.

In this lab, Node.js creates the server using its built-in `http`
module. Since `http` is a core module, it does not need to be installed
separately using npm.

``` javascript
const http = require('http');
```

------------------------------------------------------------------------

## 3. The HTTP request--response cycle

The request--response cycle is the sequence of steps that takes place
when a client communicates with a server.

### Flow

1.  The user enters a URL in the browser, such as
    `http://localhost:3000/about`.
2.  The browser sends an HTTP request to the server.
3.  The Node.js HTTP server receives the request.
4.  Node.js provides two objects to the request-handler callback:
    -   `req` -- contains information about the incoming request.
    -   `res` -- is used to build and send the response.
5.  The server checks the request information, such as `req.url`.
6.  The server performs the required work, such as selecting a page or
    reading a file.
7.  The server sends the response using methods such as `res.end()`.
8.  The browser receives the response and displays or handles it.

### Simple diagram

``` text
User / Browser
      |
      |  HTTP request (e.g. GET /about)
      v
Node.js HTTP Server
      |
      |  Request handler receives req and res
      v
Check req.url / perform required work
      |
      |  Prepare response
      v
res.end(response data)
      |
      |  HTTP response
      v
User / Browser displays the result
```

### What are `req` and `res`?

  -----------------------------------------------------------------------
  Object                  Meaning                 Used for
  ----------------------- ----------------------- -----------------------
  `req`                   Request object          Reading information
                                                  about the incoming
                                                  request

  `res`                   Response object         Sending a response back
                                                  to the client
  -----------------------------------------------------------------------

Examples of request information:

``` javascript
req.url       // Requested URL path, such as /about
req.method    // HTTP method, such as GET
```

Examples of response operations:

``` javascript
res.statusCode = 200;
res.setHeader('Content-Type', 'text/html');
res.end('Hello');
```

**Important:** `req` and `res` are supplied by Node.js when a request
arrives. We do not create these objects ourselves.

------------------------------------------------------------------------

## 4. Program 1 -- Create a basic HTTP server (`a1.js`)

### Code

``` javascript
const http = require('http');

const server = http.createServer((req, res) => {

    if (req.url === "/favicon.ico") {
        res.end();
        return;
    }

    console.log("Request URL:", req.url);
    res.end("Hello world in HTTP server");
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});
```

### Short explanation

1.  `require('http')` imports Node.js's built-in HTTP module.
2.  `http.createServer((req, res) => { ... })` creates an HTTP server
    and registers a callback to handle incoming requests.
3.  `req.url` tells us the URL path requested by the browser.
4.  The `/favicon.ico` condition handles a browser request for the tab
    icon. `res.end()` finishes that response without sending a body.
    `return` prevents the callback from continuing.
5.  `console.log()` prints the requested URL in the terminal.
6.  `res.end('Hello world in HTTP server')` sends the text response and
    finishes the response.
7.  `server.listen(3000, ...)` starts listening for requests on port
    3000.

### Run the program

Save the code as `a1.js`, then run:

``` bash
node a1.js
```

Open this address in a browser:

``` text
http://localhost:3000
```

Expected browser output:

``` text
Hello world in HTTP server
```

Expected terminal message:

``` text
Server is running on port 3000
```

The terminal also logs the request URL. The browser may make an
additional request for `/favicon.ico`.

### What is `localhost:3000`?

-   `localhost` refers to the same computer on which the server is
    running.
-   `3000` is the port number on which the server listens.

### HTTPS note from the code

The bottom of `a1.js` contains a commented example of creating an HTTPS
server. HTTPS is HTTP protected by TLS. The example refers to a private
key (`key.pem`) and a certificate (`cert.pem`). It is only a commented
illustration; the active program creates an ordinary HTTP server.

A valid JavaScript options object uses commas between properties:

``` javascript
const options = {
    key: fs.readFileSync("key.pem"),
    cert: fs.readFileSync("cert.pem")
};
```

The key and certificate files must exist before this HTTPS example can
run.

------------------------------------------------------------------------

## 5. Program 2 -- URL-based routing (`b2.js`)

### Code

``` javascript
const http = require('http');

const server = http.createServer((req, res) => {

    if (req.url === '/') {
        res.end("welcome to the home page");
    }
    else if (req.url === '/about') {
        res.end("This is the about page");
    }
    else if (req.url === '/contact') {
        res.end("This is the contact page");
    }
    else if (req.url === '/cart') {
        res.end("This is the cart page");
    }
    else if (req.url === '/payment') {
        res.end("This is the payment page");
    }
    else {
        res.end('Sorry, that page does not exist.');
    }
});

server.listen(3000, () => {
    console.log("Server started on port 3000");
});
```

### Short explanation

This program creates one HTTP server and uses `req.url` to decide which
response to send.

  Requested path   Response
  ---------------- ----------------------------------
  `/`              Welcome to the home page
  `/about`         This is the about page
  `/contact`       This is the contact page
  `/cart`          This is the cart page
  `/payment`       This is the payment page
  Any other path   Sorry, that page does not exist.

For example, when the browser requests:

``` text
http://localhost:3000/about
```

`req.url` is `/about`. The matching `else if` block runs, and the server
sends `This is the about page`.

### What is routing?

**Routing** means deciding what response or action should be used for a
particular requested URL.

This program demonstrates basic routing using `if`, `else if`, and
`else`. It does not use Express.

### Try these URLs

``` text
http://localhost:3000/
http://localhost:3000/about
http://localhost:3000/contact
http://localhost:3000/cart
http://localhost:3000/payment
http://localhost:3000/unknown
```

**Note:** This program calls `res.end()` for each route but does not
explicitly set status codes or Content-Type headers. Node.js uses the
default response status of 200 unless changed. For a production-style
404 response, set `res.statusCode = 404` before ending the response in
the fallback branch.

------------------------------------------------------------------------

## 6. Program 3 -- Read external files and send their content (`c3.js`)

This program demonstrates three Node.js core modules:

-   `http` -- creates the HTTP server and sends responses.
-   `fs` -- works with files.
-   `path` is not used in the uploaded `c3.js` code.

### Code

``` javascript
const fs = require('fs');
const http = require('http');

fs.writeFileSync('home.txt', 'This is home Page File');
fs.writeFileSync('about.txt', 'This is about Page File');
fs.writeFileSync('contact.txt', 'This is contact Page File');

http.createServer((req, res) => {

    if (req.url === '/') {
        res.end(fs.readFileSync('home.txt'));
    }
    else if (req.url === '/about') {
        res.end(fs.readFileSync('about.txt'));
    }
    else if (req.url === '/contact') {
        res.end(fs.readFileSync('contact.txt'));
    }

    // want to print data of html file
    else if (req.url === '/demo') {
        fs.readFile('demo.html', 'utf-8', (err, data) => {
            if (err) {
                res.end(err.message);
            }
            else {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html');
                res.end(data);
            }
        });
    }
    else {
        res.end('404 Page Not Found');
    }

}).listen(3000, () => {
    console.log('Server is running on port 3000');
});
```

### Short explanation

#### A. Import the modules

``` javascript
const fs = require('fs');
const http = require('http');
```

`fs` is the File System module. `http` is used to create the server.

#### B. Create the text files

``` javascript
fs.writeFileSync('home.txt', 'This is home Page File');
fs.writeFileSync('about.txt', 'This is about Page File');
fs.writeFileSync('contact.txt', 'This is contact Page File');
```

`fs.writeFileSync()` writes the given text into each file. If the file
does not exist, it creates it. If it already exists, its content is
replaced.

These are synchronous operations, so Node.js completes each write before
moving to the next statement.

#### C. Read files synchronously

``` javascript
res.end(fs.readFileSync('home.txt'));
```

`fs.readFileSync()` reads the file and returns its content. That content
is passed to `res.end()` and sent to the browser.

The same approach is used for `about.txt` and `contact.txt`.

**Important:** Synchronous file reading blocks the Node.js event loop
while the read is in progress. This is simple for demonstration, but it
can delay other work in a server.

#### D. Read an HTML file asynchronously

``` javascript
fs.readFile('demo.html', 'utf-8', (err, data) => {
    if (err) {
        res.end(err.message);
    }
    else {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        res.end(data);
    }
});
```

-   `fs.readFile()` starts an asynchronous file-reading operation.
-   `'demo.html'` is the file to read.
-   `'utf-8'` asks Node.js to return the content as a string.
-   `err` contains an error if the operation fails.
-   `data` contains the file content if the operation succeeds.
-   `res.statusCode = 200` sets the success status.
-   `res.setHeader('Content-Type', 'text/html')` tells the browser that
    the response contains HTML.
-   `res.end(data)` sends the HTML content and finishes the response.

The response is sent inside the callback because the file content is
available after the asynchronous read completes.

If reading fails, `res.end(err.message)` sends the error message as the
response body. For a more complete error-handling implementation, an
appropriate error status and content type should also be set.

### Files used by this program

Keep these files in the same working directory when running the program:

``` text
Lab07/
│
├── c3.js
├── home.txt
├── about.txt
├── contact.txt
└── demo.html
```

The program itself creates or overwrites the three text files when it
starts. The `demo.html` file must already exist.

The uploaded `demo.html` contains:

``` html
Document
This is demo html file.
Hello world
```

### Try these URLs

``` text
http://localhost:3000/
http://localhost:3000/about
http://localhost:3000/contact
http://localhost:3000/demo
http://localhost:3000/unknown
```

The `/demo` route sends the content of `demo.html` with the `text/html`
Content-Type.

------------------------------------------------------------------------

## 7. Synchronous and asynchronous file reading

  -----------------------------------------------------------------------
  Synchronous: `fs.readFileSync()`    Asynchronous: `fs.readFile()`
  ----------------------------------- -----------------------------------
  Blocks execution while reading      Does not block the event loop while
                                      waiting for the read

  Returns file content directly       Delivers the result to a callback

  Commonly handled with `try...catch` Uses an error-first callback

  In this code, used for `.txt` files In this code, used for `demo.html`
  -----------------------------------------------------------------------

### Why is `res.end(data)` inside the asynchronous callback?

File reading takes time. `fs.readFile()` starts the operation and
Node.js can continue other work. When the read finishes, its callback
runs with `err` and `data`.

Therefore, the server must send the file content from inside that
callback. If `res.end(data)` were placed immediately after the
`fs.readFile()` call, it would run before the callback supplies the file
content.

------------------------------------------------------------------------

## 8. `res.end()` vs `res.send()`

  -----------------------------------------------------------------------
  `res.end()`                         `res.send()`
  ----------------------------------- -----------------------------------
  Provided by Node.js HTTP response   Provided by Express.js response

  Ends the response and can send      Sends a response and ends it
  final data                          

  Does not automatically choose a     Express generally sets an
  Content-Type based on the body in   appropriate Content-Type
  the same way Express does           

  Used in this lab's                  Used in Express applications
  `http.createServer()` examples      
  -----------------------------------------------------------------------

Example using Node.js HTTP:

``` javascript
const http = require('http');

http.createServer((req, res) => {
    res.end('Hello');
}).listen(3000);
```

Example using Express:

``` javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello');
});

app.listen(3000);
```

`res.send()` is not a method provided by the plain Node.js HTTP response
object. In Express, `res.end()` is also available because Express builds
on Node.js HTTP.

------------------------------------------------------------------------

## 9. Important terms

  -----------------------------------------------------------------------
  Term                                Meaning
  ----------------------------------- -----------------------------------
  HTTP                                Protocol for client--server
                                      communication

  Server                              Program that receives requests and
                                      sends responses

  Client                              Program, commonly a browser, that
                                      sends requests

  `http`                              Node.js core module for HTTP
                                      servers and related functionality

  `createServer()`                    Creates an HTTP server and
                                      registers a request handler

  `req`                               Incoming request object

  `res`                               Outgoing response object

  `req.url`                           Requested URL path

  `req.method`                        HTTP request method, such as GET or
                                      POST

  `res.end()`                         Ends the response, optionally
                                      sending final data

  `server.listen()`                   Starts listening on a port

  `fs`                                Node.js File System module

  `writeFileSync()`                   Writes a file synchronously

  `readFileSync()`                    Reads a file synchronously

  `readFile()`                        Reads a file asynchronously

  `Content-Type`                      Header describing the response
                                      body's media type

  `200`                               OK -- request succeeded

  `404`                               Not Found -- requested resource was
                                      not found

  `500`                               Internal Server Error -- unexpected
                                      server-side failure
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 10. Short classroom explanation

You can explain the three programs to students like this:

**Program 1:** We import the HTTP module and create a server using
`http.createServer()`. When a browser sends a request, Node.js provides
the `req` and `res` objects. We inspect the URL, print it in the
terminal, and send `Hello world in HTTP server` using `res.end()`.
Finally, `server.listen(3000)` starts the server.

**Program 2:** We use one server to handle multiple URLs. The `req.url`
property tells us which path the browser requested. Using `if-else if`,
we send a different response for the home, about, contact, cart, and
payment routes. The final `else` handles other paths.

**Program 3:** We use the File System module to read external files and
send their contents to the browser. The `.txt` files are read
synchronously using `fs.readFileSync()`. The HTML file is read
asynchronously using `fs.readFile()`. We set the Content-Type to
`text/html` before sending the HTML content.

------------------------------------------------------------------------

## 11. Quick viva questions

1.  What is HTTP?
2.  What is the purpose of the Node.js `http` module?
3.  What does `http.createServer()` do?
4.  What are `req` and `res`?
5.  What is the difference between `req.url` and `req.method`?
6.  What does `server.listen(3000)` do?
7.  What is routing?
8.  What is the purpose of `res.end()`?
9.  What is the difference between `res.end()` and Express's
    `res.send()`?
10. What is the difference between `fs.readFileSync()` and
    `fs.readFile()`?
11. Why is the response sent inside the `fs.readFile()` callback?
12. What does the `Content-Type` header indicate?
13. Why does the program check for `/favicon.ico`?
14. What is the purpose of the fallback `else` block?
15. What is the difference between HTTP and HTTPS?

------------------------------------------------------------------------

## 12. Key takeaway

The main idea of this lab is:

**The browser sends a request → Node.js receives it → the server checks
the request → the server prepares a response → `res.end()` sends the
response and completes the request--response cycle.**

The three programs demonstrate this progressively:

1.  Create a basic HTTP server.
2.  Handle multiple URLs using routing.
3.  Read external files and return their contents.
