import { useState } from "react"
import BillInputForm from "./components/BillInputForm"
import Navbar from "./components/Navbar"
import ResultsPanel from "./components/ResultsPanel"


function App() {
  const [bill, setBill] = useState()
  const [tipPercent, setTipPercent] = useState(0)
  const [customTip, setCustomTip] = useState('')
  const [people, setPeople] = useState()

  const billError = bill !== "" && bill <=0 ? "Must be greater than 0" : "";
  const peopleError = people !== "" && people <=0 ? "Must be greater than 0" : "";

  let totalTip = (Number(bill) || 0) * (Number(tipPercent) / 100);
  let tipPerPerson = (Number(people) > 0) ? (totalTip / Number(people)) : 0;
  let totalPerPerson = (Number(people) > 0) ? ((Number(bill) || 0) / Number(people) + tipPerPerson) : 0;
  let grandTotal = (Number(bill) || 0) + totalTip;

  const reset = () => {
    setBill('');
    setTipPercent('');
    setCustomTip('');
    setPeople('');
  }
  
  return (
    <>
      <Navbar/>
      <div className="flex w-[calc(100%-2rem)] md:w-2/3 mx-auto mt-4 p-4 gap-4 max-w-[1000px] bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-outline-variant overflow-hidden flex-col md:flex-row min-h-[600px]">
        {/* Left Side - Input Fields */}
        <div className="w-full md:w-1/2 p-4">
          <BillInputForm bill={bill} setBill={setBill} billError={billError} tipPercent={tipPercent} setTipPercent={setTipPercent} customTip={customTip} setCustomTip={setCustomTip} people={people} setPeople={setPeople} peopleError={peopleError}/>
        </div>
        
        {/* Right Side - Output Fields */}
        <div className="w-full md:w-1/2 px-10 py-4 bg-[#003441] rounded-lg flex flex-col gap-4 md:gap-10">
          <ResultsPanel totalTip={totalTip} tipPerPerson={tipPerPerson} totalPerPerson={totalPerPerson} grandTotal={grandTotal} reset={reset}/>
        </div>
      </div>
    </>
  )
}

export default App
