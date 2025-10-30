const fs = require("fs");
const http = require("http");
const { parse } = require("path");
const url = require("url");
const replaceTemplate = require('./Modules/replaceTemplates')
// FILES
// // blocking, synchronous way
// // const hello = "hello world";
// // console.log(hello);
// // const data = fs.readFileSync("./txt/input.txt", "utf-8");
// // console.log(data);

// // const textOut = " Hey I'm deep here ";
// // fs.writeFileSync("./txt/output.txt", textOut);

// // non blocking
// // fs.readFile("./txt/start.txt", "utf-8", (err, data) => {
// //   console.log(data);
// // });
// // // first it will log this file
// // console.log("File is getting read");

// fs.readFile("./txt/start.txt", "utf-8", (err, data) => {
//   if (err) return console.log("Hey file is noy here");
//   fs.readFile(`./txt/${data}.txt`, "utf-8", (err, data2) => {
//     console.log(data2);
//     fs.readFile("./txt/append.txt", "utf-8", (err, data3) => {
//       console.log(data3);
//       fs.writeFile("./txt/final.txt", `${data2}\n ${data3}`, "utf-8", (err) => {
//         console.log("Your file is now getting written");
//       });
//     });
//   });
// });

//SERVER

// before start


const files = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
const productData = JSON.parse(files);

const tempOverview = fs.readFileSync(`${__dirname}/templates/overview.html`,"utf-8");
const tempCard = fs.readFileSync(`${__dirname}/templates/template-overview.html`,"utf-8");
const tempProduct = fs.readFileSync(`${__dirname}/templates/product.html`,"utf-8");

// // 1. create the server
const server = http.createServer((req, res) => {
  const {query, pathname} = url.parse(req.url, true)

  console.log(query)
  //overview
  if (pathname === "/" || pathname === "/overview") {
    const cardHtml = productData.map((el) => replaceTemplate(tempCard, el)).join("");
    const output = tempOverview.replace("{%PRODUCT_CARDS%}", cardHtml);
    res.writeHead(200, { "Content-Type": "text/html" });



    res.end(output);  
  } else if (pathname === "/product") {

    const p = productData[query.id];
    const output = replaceTemplate(tempProduct, p);
    

    res.end(output);
  } else if (pathname === "/api") {
    // const __dirname = "starter";

    // here file is getting read every time so we have to put it outside so it will read onyl once when app started

    // fs.readFile(`${__dirname}/dev-data/data.json`, "utf-8", (err, data) => {
    //   const productData = JSON.parse(data);
    //   console.log(productData);
    //   res.end("Here API");
    // });

    // console.log(productData);
   // res.end(res.end);
  } else {
    res.writeHead(404, {
      "content-type": "text/html",
      // you can gice sime of maradata for the error
      "my-iwn-header": "def matadat",
    });
    res.end("<h1>I am globle fallback</h1>");
  }

  // res.end("Hello from the server");
});

// 2. start the server
server.listen(8000, "127.0.0.1", () => {
  console.log("Server starts at port 8000");
});
