import { useState } from 'react'

function App() {

  const [height,setHeight] =  useState("")
  const [weight,setWeight] = useState("")
  const [bmi,setbmi] = useState(null)

  function calculateBMI(){
    const h = height / 100
    const result =  (weight / (h*h)).toFixed(2)
    setbmi(result)
  }

  return (
    <>
      <div>
        <h1>Welcome to BMI Calulator</h1>
        <input type="number" value={height} onChange={(e)=>setHeight(e.target.value)} placeholder='Please Enter height(kg)' /> <br /> <br />
        <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder='Please Enter Weight(cm)' /> <br /> <br />
        <button onClick={calculateBMI}>CalculateBMI</button><br /><br />
        {bmi && <h3>Your BMI: {bmi} </h3> }
        
      </div>
    </>
  )
}

export default App
