const path = require('path')

// 1
console.log("Current Working Directory name : ",__dirname)
console.log("Current Working File name : ",__filename)
console.log("Directory name : ",path.dirname(__filename))
console.log("Base name : ",path.basename(__filename))
console.log("Extention name : ",path.extname(__filename))

// 2
const answer= path.join("users","arjun","documents","project")
console.log("Path is : ",answer)

// 3
const wrongpath="//folder//subfolder////file.txt"
const cleanpath= path.normalize(wrongpath)
console.log("Clear path is : ",cleanpath)

// 4
//const givenpath = "E:\\TA\\BEWT\\lab_4\\folder\\subfolder\\app.js";
const givenpath = "../folder/app.js";
const checkpath= path.isAbsolute(givenpath)
if(checkpath){
    console.log("Given path is Absolute.")
}
else{
    console.log("Given path is Relative.")
}

// 5
const Resolvedpath= path.resolve("folder","subfolder","app.js")
console.log("Resolved path is : ",Resolvedpath)

// Relative
const Relativepath=  path.relative('/user1/home/collage/path.js','/user2/home/collage/path.js')
console.log("Relative path is : ",Relativepath)

