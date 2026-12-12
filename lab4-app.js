// Import express.js
const express = require("express");

// Create express app
var app = express();

// Add static files location
app.use(express.static("static"));

// Get the functions in the db.js file to use
const db = require('./services/db');

// Create a route for root - /
app.get("/", function(req, res) {
    res.send("Rakesh Kumar Das");
});

app.get("/roehampton", function(req, res) {
    console.log(req.url);
    res.send("hello roehampton student");
});

// Create a route for testing the db
app.get("/db_test", function(req, res) {
    sql = 'select * from test_table';
    db.query(sql).then(results => {
        console.log(results);
        res.send(results)
    });
});

app.get("/db_test/:id", function(req, res) {
    var id = req.params.id;
    var sql = 'select * from test_table where id = ?';
    db.query(sql, [id]).then(results => {
        res.send("<b>" + results[0].name + "</b>");
    });
});

app.get("/goodbye", function(req, res) {
    res.send("Goodbye world!");
});

app.get("/hello/:name", function(req, res) {
    console.log(req.params);
    res.send("Hello " + req.params.name);
});

app.get("/user/:name", function(req, res) {
    res.send("Hello " + req.params.name);
});

app.get("/student/:name/:id", function(req, res) {
    res.send("Name: " + req.params.name + ", ID: " + req.params.id);
})
app.listen(3000,function(){
    console.log(`Server running at http://127.0.0.1:3000/`);
});