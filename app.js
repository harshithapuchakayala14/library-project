const http = require("http");

const server = http.createServer((req, res) => {

    res.writeHead(200, { "Content-Type": "text/html" });

    res.write(`
    <html>

    <head>
        <title>Library Management System</title>
    </head>

    <body style="font-family:Arial; background:#f2f2f2;">

        <center>

        <h1> Library Management System</h1>

        <hr width="40%">

        <h2>Book ID : 101</h2>

        <h2>Book Name : lifestyle</h2>

        <h2>Author : harshitha</h2>

        <h2>Category : Finance</h2>

        <h2>Price : 450</h2>

        <h2>Status : Available</h2>

        </center>

    </body>

    </html>
    `);

    res.end();

});

server.listen(3000, () => {

    console.log("Server is running...");
    console.log("Open http://localhost:3000");

});