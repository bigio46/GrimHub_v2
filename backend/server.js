import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

function buildPrompt(input){
  return `Sei un esperto di Magic the Gathering.
Rispondi in modo PREMIUM e strutturato:

[Nome Mazzo]
[Strategia]
[Carte Chiave]
[Combo]
[Consigli]

Richiesta: ${input}`;
}

app.post("/ai", async (req,res)=>{
  try{
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_KEY}`,
      {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          contents:[{parts:[{text: buildPrompt(req.body.prompt)}]}]
        })
      }
    );
    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Errore AI";
    res.json({reply});
  }catch{
    res.status(500).json({error:"server error"});
  }
});

app.listen(process.env.PORT, ()=>console.log("running"));
