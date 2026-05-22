
import UserIcon from "../assets/user-regular-full.svg";

export default function PeopleInput ({people, setPeople, peopleError}) {
    return (
        <>
        <div>
            <div className="flex justify-between">
                <label className="text-[#0F4C5C] text-lg font-semibold mb-2 block">Number of People</label>
                <span className="text-red-500 text-lg">{peopleError}</span>
            </div>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <img src={UserIcon} alt="User Icon" className="w-5 h-5 opacity-40" />
                </div>
                <input type="number" 
                className={`w-full pl-10 pr-3 py-2 border-2 ${peopleError ? "border-red-500 focus:ring-red-500" : "border-[#00A896] focus:ring-[#00A896]"} rounded-md focus:outline-none focus:ring-2`} 
                value={people || ""}
                onChange={(e) => setPeople(Number(e.target.value))}
                placeholder="Enter number of people" />

            </div>
        </div>
        </>
    )
}