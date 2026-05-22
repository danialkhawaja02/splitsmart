


export default function ResultsPanel ({totalTip, tipPerPerson, totalPerPerson, grandTotal, reset}) {
    return (
        <>
        <div className="flex justify-between items-center gap-4">
            <div>
                <p className="text-[#b6ebfe] text-lg font-semibold">Total Tip</p>
                <p className="text-[#c0c8cb] text-sm">overall</p>
            </div>
            <p className="text-[#b6ebfe] text-lg font-bold">${Number(totalTip || 0).toFixed(2)}</p>
        </div>
        <div className="flex justify-between items-center">
            <div>
                <p className="text-[#b6ebfe] text-lg font-semibold">Grand Total</p>
                <p className="text-[#c0c8cb] text-sm">overall</p>
            </div>
            <p className="text-[#b6ebfe] text-lg font-bold">${Number(grandTotal || 0).toFixed(2)}</p>
        </div>
        <div className="flex justify-between items-center gap-4">
            <div>
                <p className="text-[#b6ebfe] text-lg font-semibold">Tip Amount</p>
                <p className="text-[#c0c8cb] text-sm">/ person</p>
            </div>
            <p className="text-[#b6ebfe] text-lg font-bold">${Number(tipPerPerson || 0).toFixed(2)}</p>
        </div>
        <div className="flex justify-between items-center">
            <div>
                <p className="text-[#b6ebfe] text-lg font-semibold">Bill Total</p>
                <p className="text-[#c0c8cb] text-sm">/ person</p>
            </div>
            <p className="text-[#b6ebfe] text-lg font-bold">${Number(totalPerPerson || 0).toFixed(2)}</p>
        </div>
        <div>
            <button className="w-full p-2 bg-[#00A896] rounded-md text-white font-bold text-lg" onClick={() => reset()}>Reset</button>
        </div>
        </>
    )
}