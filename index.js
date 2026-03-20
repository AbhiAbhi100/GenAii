// ye file basic chat - LLM call karne ke liye hai

require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

// function to chat
async function chatWithAI(userInput) {

    // system prompt (behavior control)
    const systemPrompt = "You are a helpful AI teacher. Explain in simple Hinglish.";

    // combine system + user input
    const prompt = `${systemPrompt}\nUser: ${userInput}`;

    // send to model
    const result = await model.generateContent(prompt);

    // extract response
    const response = result.response.text();

    return response;
}

// test
(async () => {
  const reply = await chatWithAI("What is LRU Cache?");
  console.log("AI:", reply);
})();


//CLI ChatApp (Interactive)

//readline module use kar rhe hain terminal input/output ke lie

const readline = require("readline");

//interface create karte hain(ye terminal se input lega)
const rl = readline.createInterface({
  input:process.stdin,//keyboard input
  output:process.stdout,//terminal output
});


//ye function user se baar baar input lega

async function startChat() {
  //user se input lena (You : promt dikhanaana)
  rl.question("You",async(input)=>{
    //user ka input ai ko bhej rahe hain
    const reply = await chatWithAI(input);
    //ai ka answer print karna
    console.log("AI:",reply);
    //phir se input lena (loop)
    startChat();
  })
}

//startChat
startChat();


//step 5 : Memory rakhenge abHumlog

//history array
const history = [];

