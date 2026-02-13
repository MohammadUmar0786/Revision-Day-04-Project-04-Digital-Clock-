<!-- Their are 2 ways to make time in 24 hr format -->

1. Way 01: Very easy:-

=> new Date().toLocaleTimeString('en-GB', { hour12: false })

 => en-GB:- UK format by default 24-hour hota hai.

 => hour12: false => Ye line force karta hai 24-hour format.

 => {hour12: false} line k bina bhi 24 hr format toh milega but yhe line likhna jaruri isliye h ki baad m kbhi aapke system k time ki setting yha browser behaviour change hota h toh bhi 12 hr format m na change ho paaye.

 2. Way 02: Lengthy thoda sa:-

 ✅ Method 2: Manual Way (Pure JS Logic):-

=> const now = new Date();

=> const hours = String(now.getHours()).padStart(2, '0');

OR

const hours = now.getHours().toString().padStart(2, '0');

=> const minutes = String(now.getMinutes()).padStart(2, '0');

=>const seconds = String(now.getSeconds()).padStart(2, '0');

const time = `${hours}:${minutes}:${seconds}`;

console.log(time);

<!--padStart -->
=> Starting m "0" add krne k liye time mein.

1. sirf string pe kaam karta hai
2. Number pe kaam nahi karta
3. Agar time hai: 9:5:3
Toh without padding milega final time: 9:5:3

With padding:09:05:03 => extra 0 starting mein aajata h padStart se.
Professional format ✅

