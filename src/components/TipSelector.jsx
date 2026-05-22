


export default function TipSelector({tipPercent, setTipPercent, customTip, setCustomTip}) {
    const presets = [10, 15, 20, 25, 50];

    return (
        <>
        <div>
        <label className="text-[#0F4C5C] text-lg font-semibold mb-2 block">Select Tip %</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {presets.map((preset) => {
                const isActive = tipPercent === preset && !customTip;
                return (
                    <div 
                        key={preset}
                        className={`border rounded-md px-4 py-2 cursor-pointer text-center font-semibold transition-all duration-150 ${
                            isActive 
                            ? "bg-[#00A896] text-white border-transparent shadow-sm" 
                            : "bg-white border-gray-300 hover:border-[#00A896] text-[#0F4C5C]"
                        }`}
                        onClick={() => { 
                            setTipPercent(preset); 
                            setCustomTip(''); 
                        }}
                    >
                        {preset}%
                    </div>
                );
            })}
            <input type="number" 
                className={`w-full p-2 border rounded-md text-center focus:outline-none transition-all duration-150 ${
                    customTip 
                    ? "border-[#00A896] bg-[#eefaf8] text-[#0F4C5C] font-semibold" 
                    : "border-gray-300 focus:border-[#00A896] text-gray-700"
                }`}
                value={customTip || ""}
                onChange={(e) => {
                    setCustomTip(e.target.value);
                    setTipPercent(Number(e.target.value) || 0);
                }}
                placeholder="Custom" />
        </div>
        </div>
        </>
    )
}