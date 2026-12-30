const child_process=require('child_process')

// console.log(child_process)

//1
child_process.exec('node -v',(err,stdout)=>{
    if(err){
        console.log("Error Occured : ",err.message)
    }
    else{
        console.log("Current Node.js version : ",stdout)
    }
})

// 2
const cmd = child_process.spawn("cmd",["/c","dir"])

cmd.stdout.on("data",(data)=>{
    console.log(`Output : ${data}`)
})

cmd.stderr.on("data",(data)=>{
    console.log(`Error : ${data}`)
})

// 3
console.log("Current Working Directory : ",process.cwd())

