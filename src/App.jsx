import "./index.css";
import Logo from "./assets/images/logo.svg";
import Light from "./assets/images/icon-moon.svg";
import Dark from "./assets/images/icon-sun.svg";
import LightLogo from "./assets/images/logo-light.svg";
import Search from "./assets/images/logo-devlens.svg";
import { useState } from "react";
import Data from "./data.json";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [data, setDate] = useState(Data);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    console.log("working");
  };
  return (
    <div >
      <div
        className={`h-full w-screen ${isDarkMode ? "bg-[linear-gradient(180deg,_#EBF2FC_0%,_#EEF8F9_100%)]" : "bg-[linear-gradient(180deg,_#040918_0%,_#091540_100%)]"}`}
      >
        <div className="w-[90%] flex flex-col justify-center align-center m-auto">
          <div
            className={`flex flex-row justify-between mt-5 py-4 px-3 rounded-xl border-none ${isDarkMode ? " bg-[#fcfdff]" : " bg-[#1f2535]"} `}
          >
            <div>
              {isDarkMode ? <img src={Logo} /> : <img src={LightLogo} />}
            </div>
            <div
              className={` py-2 px-3 flex align-center  rounded-xl ${isDarkMode ? "bg-[#eeeeee]" : "bg-[#30364c]"} `}
            >
              <button className="cursor-pointer" onClick={toggleDarkMode}>
                {isDarkMode ? (
                  <img src={Light} alt="Sun" />
                ) : (
                  <img src={Dark} />
                )}
              </button>
            </div>
          </div>
          <div className="flex flex-row justify-between px-3 mt-10">
            <div>
              <h1
                class={`text-2xl font-bold ${isDarkMode ? "text-[#020833]" : "text-white"}`}
              >
                Extensions List
              </h1>
            </div>
            <div className="flex flex-row gap-3">
              <button className="text-white hover:bg-[#f45a53] active:bg-[#f45a53] hover:text-white cursor-pointer bg-[#2e344a] px-4 py-2 rounded-full">
                All
              </button>
              <button className="text-white hover:bg-[#f45a53] active:bg-[#f45a53] hover:text-white cursor-pointer bg-[#2e344a] px-4 py-2 rounded-full">
                Active
              </button>
              <button className="text-white hover:bg-[#f45a53] active:bg-[#f45a53] hover:text-white cursor-pointer bg-[#2e344a] px-4 py-2 rounded-full">
                Inactive
              </button>
            </div>
          </div>
          <div>
            {data.map((d, index) => {
              return (
                <div className="" id={index}>
                  <div
                  class="rounded-xl border-none mt-5 py-4 px-3 bg-[#1f2535] w-sm"
                  
                >
                  <div className="flex flex-row gap-5">
                    <div>
                      <img src={d.logo} alt="Search" />
                    </div>
                    <div className="overflow-hidden">
                      <h3 className="text-white font-bold">{d.name}</h3>
                      <p className="text-gray-400">
                        {d.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-7">
                    <div className="flex justify-between align-center">
                      <button className="cursor-pointer py-1 px-3 rounded-2xl text-white border border-gray-500">
                        Remove
                      </button>{" "}
                      <label class="switch">
                        <input type="checkbox" />
                        <span class="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
