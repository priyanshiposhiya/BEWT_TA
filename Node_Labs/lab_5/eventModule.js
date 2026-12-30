const EventEmitter = require('events')

console.log(typeof(EventEmitter));
console.log(EventEmitter);

const emitter = new EventEmitter()

console.log(typeof(emitter));
console.log(emitter);

emitter.on("greet",()=>{
    console.log("Hello! This is the greet event.")
})

emitter.emit("greet")

setInterval(()=>{
    emitter.emit("tick")
},2000)

emitter.on("tick",()=>{
    console.log("Tick event occured.")
})
