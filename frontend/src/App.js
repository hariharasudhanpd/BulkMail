import { useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx"

function App(){

  const [msg, setmsg] = useState("")
  const [status, setstatus] = useState(false)
  const [emailList, setemailList] = useState([])

  function handlemsg(evt){
    setmsg(evt.target.value)
  }

  function handlefile(event){
    const file = event.target.files[0]

    const reader = new FileReader()

    reader.onload = function(event){
        const data = event.target.result
        const workbook = XLSX.read(data, {type:"binary"})
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const emailList = XLSX.utils.sheet_to_json(worksheet, {header:'A'})
        const totalemail = emailList.map(function(item){return item.A})
        setemailList(totalemail)
    }

    reader.readAsBinaryString(file)
  }

  function send(){
    setstatus(true)
    axios.post("https://bulkmail-ps34.onrender.com/sendemail", {
  msg: msg,
  emailList: emailList,
})
    .then(function(data){
      if(data.data === true){
        alert("Email sent Successfully")
        setstatus(false)
      }
      else{
        alert("Failed")
        setstatus(false)
      }
    })
    .catch(function(){
      alert("Failed")
      setstatus(false)
    })
  }

  return(
    <div>
      <div className="bg-blue-950 text-white text-center">
        <h1 className="text-2xl font-medium px-5 py-3">BulkMail</h1>
      </div>

       <div className="bg-blue-800 text-white text-center">
        <h1 className="text-2xl font-medium py-1.5">We can help your bussiness by sending multiple emails at once.</h1>
      </div>

      <div className="bg-blue-600 text-white text-center">
        <h1 className="text-2xl font-medium py-1.5">Drag and Drop.</h1>
      </div>

      <div className="bg-blue-400 flex flex-col items-center text-black px-3 py-12">
        <textarea onChange={handlemsg} value={msg} className="w-[88%] h-32 px-3 py-2 outline-none border border-black rounded-md" placeholder="Enter the email Texts...." ></textarea>
        <div className="py-5">
        <input onChange={handlefile} type="file" className="border-2 border-dashed bg-teal-400 px-1.5 py-2" />
        
      </div>
      <p className="py-2 font-medium">Total emails in the files : {emailList.length}</p>
      <button onClick={send} className="bg-blue-950 py-2 px-2 font-medium rounded-md w-fit text-white">{status?"Sending...":"Send"}</button>
      </div>

      <div className="bg-blue-400 flex flex-col items-center text-black px-5 py-3"></div>

      <div className="bg-blue-600 flex flex-col items-center text-black px-5 py-24"></div>

      <div className="bg-blue-400 flex flex-col items-center text-black px-3 py-10"></div>

      <div className="bg-blue-200 flex flex-col items-center text-black px-3 py-4"></div>


      
    </div>
  )
}

export default App;