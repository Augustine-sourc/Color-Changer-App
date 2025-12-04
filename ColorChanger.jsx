import { useState } from "react"
export const ColorChanger = () => {
  const [color, setColor] = useState("")

  function handleColor(event){
    setColor(event.target.value)
  }

  return(
    <div className="mainContainer">
      <h1>Color Changer App</h1>
      <p style={{height:"200px", width:"100%", backgroundColor: color? color : "white"}}>
      </p>

      <input type="text" placeholder="Enter Color" value={color} onChange={handleColor} style={{fontSize:"30px", height:"40px", width:"300px", textAlign:"center",marginLeft:"100px", borderRadius:"10px", border:"2px solid gray"}}/>
    </div>
  )
}