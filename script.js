const heading = document.querySelector('h1');

setInterval(()=>{

    const date = new Date();
    //console.log(date); => Date:Time
    const time = date.toLocaleTimeString('en-GB',{ hour12: false });
    //console.log(time); => Time

    heading.innerText = time;

});

// Let do one thing: 24 hr format me chaiye time:-

/* Way 01: Simple:- new Date().toLocaleTimeString('en-GB', { hour12: false })
 en-GB:- UK format by default 24-hour hota hai.
 hour12: false => Ye line force karta hai 24-hour format.
*/
 

