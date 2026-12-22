//! class 

class person {
    name;
    email;
    #password;

    //* initialize oblect properties 
    constructor(name,email,password){
        this.name = name;
        this.email = email;
        this.#password=password;

    }

    get Password (){
        return this.#password
    }
    set Password(password){
        this.#password=password
    }
}

//* creting object

const john = new person("John Doe", "john@gmail.com",'p1234');

console.log(john);
console.log(john.getPassword)
// john.#passwor = '7857'

const alice = new person("Alice Doe", "alice@gmail.com",'123456');

console.log(alice);
console.log(alice.Password);


// class student {
//     Name;
//     _id;
//     #Address;
//     #Number;
//     Enail;
//     #Password;
//     constructor(name,id,adress,number,email,password){
//         this.Name = name;
//         this._id = id;
//         this.#Address= adress;
//         this.#Number= number;
//         this.Enail=email;
//         this.#Password=password;
//     };
//     getPassword(){
//       return this.#Password;
//     };
//     setPassword(){
//         return this.#Password=password;
//     };
// };

// const std1=new student("Ram " , '01' , 'KTM' , '9845378543' , 'ram@gmail.com' , '09ty09rt');

// console.log(std1);
// console.log(std1.password);
// // console.log(std1.#password)

//! inheritannce 
class student extends person{
constructor(name,id,adress,number,email,password){
    super(name,email,password);
    this.id=id;
    this.adress=adress;
    this.number=number;
}
}
const std1=new student("Ram " , '01' , 'KTM' , '9845378543' , 'ram@gmail.com' , '09ty09rt');
console.log(std1)
console.log(student.password)



//! this keyword

let user = {
    name: "Alice",
    getName(){
        console.log(this);
    },
};

user.getName();

let user1 = {
    name: "Ram",
    getName(){
        const child = ()=>{
            console.log(this);
        };
        child()
    },
};
user1.getName();

let user2 = {
    name: "Alice",
    getName(){
        console.log(this.name);
    },

};
const fn = user2.getName;
fn();

