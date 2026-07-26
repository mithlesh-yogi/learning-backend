import express from 'express';
import cors from "cors";

const app = express()
app.use(
  cors({
    origin: "http://127.0.0.1:5500"
  })
);
const port = process.env.PORT ||4000;

// app.get('/',(req,res)=>{
//     res.send('server is ready')
// })
app.get('/jokes',(req,res)=>{
    const jokes = [
  {
    id: 1,
    title: "Programmer's Diet",
    content: "Why do programmers prefer dark mode? Because light attracts bugs!"
  },
  {
    id: 2,
    title: "JavaScript Joke",
    content: "Why was the JavaScript developer sad? Because he didn't know how to 'null' his feelings."
  },
  {
    id: 3,
    title: "Debugging",
    content: "Debugging is like being the detective in a crime movie where you are also the criminal."
  },
  {
    id: 4,
    title: "Coffee Break",
    content: "A programmer's favorite place is the coffee machine because that's where the Java beans are."
  },
  {
    id: 5,
    title: "404 Humor",
    content: "Why did the web developer leave the restaurant? Because the menu returned a 404 error!"
  },
  {
    id: 6,
    title: "Programmer Joke",
    content: "Why do programmers prefer dark mode? Because light attracts bugs!"
  },
  {
    id: 7,
    title: "Coffee Joke",
    content: "Why do Java developers drink so much coffee? Because they don't like C#."
  },
  {
    id: 8,
    title: "Math Joke",
    content: "Why was the equal sign so humble? Because it knew it wasn't less than or greater than anyone else."
  },
  {
    id: 9,
    title: "School Joke",
    content: "Why did the student eat his homework? Because the teacher said it was a piece of cake."
  },
  {
    id: 10,
    title: "Computer Joke",
    content: "Why did the computer go to the doctor? Because it caught a virus!"
  },
  {
    id: 11,
    title: "Wi-Fi Joke",
    content: "Why did the Wi-Fi break up with the router? There was no connection anymore."
  },
  {
    id: 12,
    title: "Bug Joke",
    content: "A programmer's wife told him, 'Go to the store and buy a loaf of bread. If they have eggs, buy a dozen.' He came home with 12 loaves of bread."
  },
  {
    id: 13,
    title: "Keyboard Joke",
    content: "Why did the keyboard get promoted? Because it had all the right keys to success."
  },
  {
    id: 14,
    title: "Robot Joke",
    content: "Why was the robot so bad at football? Because it kept kicking up bytes instead of balls."
  },
  {
    id: 15,
    title: "Internet Joke",
    content: "I told my internet it was too slow. It still hasn't responded."
  }
];
res.json(jokes) 
})

app.listen(port,()=>{
    console.log(`listening at the port ${port}`);
})