import React, { useState } from "react";

function Form() {


    const [weight, setweight] = useState("");
    const [height, setheight] = useState("");
    const [BMI, setBMI] = useState("")
    const [enableForm, setenableForm] = useState(true)
    console.log(weight);
    console.log(height);

    const handleCalculate = (e) => {

        e.preventDefault();
        if (weight === "" || height === "") {
            alert("Please fill in both weight and height fields.");
            return;
        }

        const heightInMeters = height / 100;
        const calculatedBMI = weight / (heightInMeters * heightInMeters);
        setBMI(calculatedBMI.toFixed(2));
        setenableForm(false);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
            {
                enableForm ? (<form className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/20">

                    <h2 className="text-2xl font-semibold text-center text-white mb-6">
                        BMI Calculator
                    </h2>

                    <div className="mb-5">
                        <label className="block text-white font-medium mb-1">
                            Weight (Kg)
                        </label>
                        <input
                            type="text"
                            value={weight}
                            onChange={(e) => setweight(e.target.value)}
                            placeholder="Enter weight in kg"
                            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300
                       outline-none border border-white/30 focus:border-blue-400 transition"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-white font-medium mb-1">
                            Height (cm)
                        </label>
                        <input
                            type="text"
                            value={height}
                            onChange={(e) => setheight(e.target.value)}
                            placeholder="Enter height in cm"
                            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300
                       outline-none border border-white/30 focus:border-blue-400 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        onClick={handleCalculate}
                        className="w-full py-3 mt-2 bg-blue-500 hover:bg-blue-600 
                     text-white font-semibold rounded-lg transition shadow-lg"
                    >
                        Calculate BMI
                    </button>
                </form>) : (
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-semibold text-white tracking-wide">
                            Your BMI Result {BMI}
                        </h2>

                        <div className="mt-2 mx-auto h-1 w-20 bg-gradient-to-r from-green-400 to-yellow-300 rounded-full"></div>

                        <p className="text-slate-300 text-sm mt-3">
                            A quick look at your health index
                        </p>
                    </div>

                )
            }
        </div>
    );
}

export default Form;
