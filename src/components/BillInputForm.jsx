import BillAmountInput from "./BillAmountInput";
import PeopleInput from "./PeopleInput";
import TipSelector from "./TipSelector";


export default function BillInputForm ({bill, setBill, tipPercent, setTipPercent, customTip, setCustomTip, people, setPeople, billError, peopleError}) {
    return (
        <>
        <div className="flex flex-col gap-4 md:gap-10">
            <BillAmountInput bill={bill} setBill={setBill} billError={billError}/>
            <TipSelector tipPercent={tipPercent} setTipPercent={setTipPercent} customTip={customTip} setCustomTip={setCustomTip}/>
            <PeopleInput people={people} setPeople={setPeople} peopleError={peopleError}/>
        </div>
        </>
    )
}