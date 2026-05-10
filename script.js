  


let  marks = {

       neeraj : 68,
       ravi : 34,
       abhi :75,
       ajay : 98

}
for(a in marks)
{
     console.log(a);
}


let i = 11;
do{
       console.log(i);
       i++;
}
while(i<=12 );

function sum(a,b)
{
       return a+b;
}
let c = sum(3,8);
console.log(c);  

const sum=(a,b)=>{
       return a+b;
}
let c = sum(4,4);
console.log(c);
 
 
const name =()=>{
       console.log("Neeraj ");

}
name()


let marks ={
       ayush : 95,
       Hemant: 92,
       Dev: 33
}
for(a in marks)
{
       console.log(marks[a]);
}


let n = 7 ;
for(let i = 1 ; i<=10;i++)
{
       console.log(n*i);
}

const avgfun = (a,b,c,d)=>{
       return (a+b+c+d)/4;

       
}
let avg = avgfun(2,4,5,6 );
console.log(avg); 


let name = "ayush"
// let sentance = `${name} is a good boy`
let sentance = 'nobita\'s girlfriend is sizuka'  
console.log(sentance); 


let name ="ayush"
console.log(name.slice(2)); 


let name ="         ayush          "
 
// console.log(name.replace("ayush","dev"));
console.log(name.trim()); 


let arr = [88,0,4,78,6,222];
let new_arr = arr.sort()
console.log(new_arr);
const compare = (a,b)=>{
       return a-b; 
}
   

let arr =[1,2,3,4,5,6,7,8,9];


arr.forEach((value,index)=>{
       console.log(value,index)
});    

const lp =(value,index)=>{
       console.log(value,index)
}
arr.forEach(lp); 

arr.forEach((value)=>{
       console.log(value*value);
}); 



for(a of arr)
{
       console.log(a);
}


let new_arr =   arr.map((x)=>{
       return x*x;
}); 
console.log(new_arr);


let new_arr = arr.filter((x)=>{
       return x>5;
})
console.log(new_arr); 

  
console.log(Array.from("ayush"));

arr.unshift(27);
console.log(arr);

let arr = [1,2,3,4,5,6,7]; 
let even_number = arr.filter((x)=>{
       return x%2==0
})
console.log(even_number)


let arr = [1,2,3,4,5,6,7]
let number = arr.map((x)=>{
       return x**3
})
console.log(number)

let number = arr.reduce((x,y)=>{
       return x*y;
})
console.log(number)

document.title="ayush"