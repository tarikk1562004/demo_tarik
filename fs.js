

// import fs from "fs";
// const fs = require("fs");
// fs.writeFile("Node.js/text1.txt","hello",(err)=>{
// if (err) {
//     console.log(err);
// } else {
//    console.log("File Created"); 
// }
// });




// fs.readFile("Node.js/text1.txt",(err,data)=>{
// if (err) {
//     console.log(err);
// } else {
//     console.log(data.toString());
// }
// });


// fs.appendFile("Node.js/text1.txt","\nThis is new Content",(err)=>{
//     if (err) {
//         console.log(err);
//     } else {
//       console.log("Append Succefull");  
//     }
// });

// fs.unlink("Node.js/text1.txt",(err)=>{
//     if (err) {
//         console.log(err);
//     } else {
//        console.log("File Deleted"); 
//     }
// });

// ====================Folder==================================


fs.mkdir("demo1",(err)=>{
    if (err) {
        console.log(err);
    } else {
       console.log("Folder Created"); 
    }
});
// fs.rmdir("./demo1",(err)=>{
//     if (err) {
//         console.log(err);
//     } else {
//         console.log("Folder Deleted");
//     }
// });
fs.emdir("./demo1",(err)=>{
if (err) {
    console.log(err);
} else {
    console.log("Folder Deleted");
}
});

