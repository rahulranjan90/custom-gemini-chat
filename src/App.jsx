import { useState } from 'react';
import './App.css'
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

function App() {

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {

    if (!input.trim()) return;

    setLoading(true);
    setOutput("Thinking.....");

    try {

      const res = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: input,
      });

      setOutput(res.text || "Model Returned Empty Response");

    } catch (err) {

      console.log(err);
      setOutput("Something Went Wrong...");

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <h1>React + Gemini App</h1>

      <textarea
        rows="3"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "100%",
          padding: 10,
          margin: 10,
          fontSize: 16
        }}
      />

      <button
        onClick={generate}
        disabled={loading}
        style={{
          padding: "10px 10px",
          fontSize: 16,
          borderRadius: 6,
          color: "#fff",
          cursor: "pointer",
          background: "#000"
        }}
      >
        {loading ? "Generating..." : "Ask Rahul to generate"}
      </button>

      <h2>Response</h2>

      <div style={{
        padding: 15,
        borderRadius: 6,
        whiteSpace: 'pre-wrap'
      }}>
        {output}
      </div>
    </>
  );
}

export default App;





// import { useState } from 'react';
// import './App.css'
// import { GoogleGenAI } from "@google/genai";

//   const ai = new GoogleGenAI({
//     apiKey:import.meta.env.VITE_GEMINI_API_KEY,
//   });



// function App() {
//  const [input, setInput]=useState();
//  const [output, setOutput]=useState();
//   const [loading, setLoading]=useState();

// const res = await ai.models.generateContent({
// if(!input.trim()) return;
// setLoading(true);
// setOutput("Thinking.....");
// try{
// const res=ai.modal.generateContent({
//   model:"gemini-2.50flash",
//   contents:input,
// });
// let text;
// const parts= res.candidate?.[0].content?.parts;
// if(parts?.length){
//   text=parts.map((p)=>p.text ?? "")
//   .join("")
//   .trim();
// }
// setOutput(text || "Model Returned Empty Responce");
// //console.log(res);
// }catch(err){
//   console.log(err);
//   setOutput("Something Went Wrong...")
// }
// })
//   return (
//     <>
    
//       <h1>React + Gemini App</h1>
//       <textarea rows="3" value={input}
//       onChange={(e)=>setInput(e.target.value)}
//        style={{width:"100%",padding:10, 
//        margin:10,
//        fontSize:16}}>

//       </textarea>
//       <button onClick={generate} disabled="true" 
//       style={{padddding:"10px, 10px",fontSize:16, borderRadius:6, 
//         color:"#fff",cursor:"pointer",
//       background:"#000" }}
//       >
//         {loading ? "Generating": "Ask Rahul to generatl"}
//       </button>
  
//         <h2>Response</h2>
//         <div style={{padding:15,borderRadius:6,
//           whiteSpace:'pre-wrap'
//         }}>{output}</div>
     
//     </>
//   )
// }

// export default App
