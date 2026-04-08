interface User{
    name:string,
    age:number,
    isStudent:boolean
}

let student1:User={
    name:"Kamoliddin",
    age:19,
    isStudent:true
}
let student2:User={
    name:"Asilbek",
    age:19,
    isStudent:false
}


let add=(a:number,b:number):number=>{
    return a+b
}

let func=():void=>{
    console.log("Salomat")
}

interface User1{
   readonly id:number,
   name:string
}

type color="yeollow"|"red"|"green"

let Color:color="green"
let Color2:color="brown"