import React, { useState } from 'react'


function Water() {
    const [weight, setWeight] = useState<number>(0)
    const [TBW, setTBW] = useState<number>(0)

    const handleweightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setWeight(parseFloat(e.target.value) || 0)
    }
    const handleweightSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const TBW = weight * 0.033814
        setTBW(TBW)
    }


  return (
      <form onSubmit={handleweightSubmit}> 
      <h1 style={{ color: 'gray', fontSize: '50px', padding: '30px'}}>{TBW.toFixed(2)} L</h1>
    <input onChange={handleweightChange} type="text" placeholder='weight' />
    <button type='submit'>Calculate</button>
    </form>
    
        
    )
}

export default Water