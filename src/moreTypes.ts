let response: any = "42";

let numbricLength: number = (response as string).length;

type Book = {
    name: string
}

let bookString = '{"name":"who moved my cheese"}';
let bookObject = JSON.parse(bookString) as Book;

console.log(bookObject.name);

const inputElement = document.getElementById('username') as HTMLInputElement;

let value: any

value = "chai"
value = [1, 2, 3]
value = 2.5
value.toUpperCase()

let newValue: unknown

newValue = "chai"
newValue = [1, 2, 3]
newValue = 2.5

if (typeof newValue === "string") {
    newValue.toUpperCase()
}

try{

} catch (error: any){
    if(error instanceof Error){
        console.log(error.message)
    }
    console.log("Error",error)
}

const data: unknown = "Hello World";
const str: string = data as string;

type Role = "admin"|"user"|"guest";
function redirectBasedOnRole(role: Role): void {
    if (role === "admin"){
        console.log("Redirecting to admin dashboard");
        return;
    }
    else if (role === "user"){
        console.log("Redirecting to user dashboard");
        return;
    }
    
    role;
}

function neverReturns(): never{
    while(true){}
}