import "./index.css";
import Logo from "./assets/images/logo.svg";
import Light from "./assets/images/icon-moon.svg";
import Dark from "./assets/images/icon-sun.svg";
import LightLogo from "./assets/images/logo-light.svg";
import { useState } from "react";
import Data from "./data.json";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true); 
  const [extensions, setExtensions] = useState(Data); 
  const [filter, setFilter] = useState("all"); 

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleToggle = (name)=>{
    setExtensions((prev)=>{
      return prev.map((d)=>(d.name===name ? {...d , isActive : !d.isActive} : d))
    })
  }

  const removeExtension = (name) => {
    setExtensions((prev) => prev.filter((d) => d.name !== name));
  };

  const filteredExtensions = extensions.filter((d) => {
    if (filter === "active") return d.isActive;
    if (filter === "inactive") return !d.isActive;
    return true;
  });

  return (
    <div className="m-0 p-0 box-border overflow-hidden">
      <div
        className={`h-full min-h-screen w-screen ${
          isDarkMode
            ? "bg-[linear-gradient(180deg,_#040918_0%,_#091540_100%)]"
            : "bg-[linear-gradient(180deg,_#EBF2FC_0%,_#EEF8F9_100%)]"
        }`}
      >
        <div className="w-[90%] flex flex-col justify-center items-center m-auto">
          {/* Header */}
          <div
            className={`w-full flex flex-row justify-between mt-5 py-4 px-3 rounded-xl border-none ${
              isDarkMode ? "bg-[#1f2535]" : "bg-[#fcfdff]"
            }`}
          >
            <div>
              <img src={isDarkMode ? Logo : LightLogo} alt="DevLens logo" />
            </div>
            <div
              className={`py-2 px-3 flex items-center rounded-xl ${
                isDarkMode ? "bg-[#30364c]" : "bg-[#eeeeee]"
              }`}
            >
              <button className="cursor-pointer" onClick={toggleDarkMode}>
                {isDarkMode ? (
                  <img src={Dark} alt="Switch to light mode" />
                ) : (
                  <img src={Light} alt="Switch to dark mode" />
                )}
              </button>
            </div>
          </div>

          {/* Title + Filters */}
          <div className="w-full flex flex-row justify-between px-3 mt-10">
            <div>
              <h1
                className={`text-2xl font-bold ${
                  isDarkMode ? "text-white" : "text-[#020833]"
                }`}
              >
                Extensions List
              </h1>
            </div>
            <div className="flex flex-row gap-3">
              <button
                className={`cursor-pointer px-4 py-2 rounded-full text-white hover:bg-[#f45a53] active:bg-[#f45a53] ${
                  filter === "all" ? "bg-[#f45a53]" : "bg-[#2e344a]"
                }`}
                onClick={() => setFilter("all")}
              >
                All
              </button>
              <button
                className={`cursor-pointer px-4 py-2 rounded-full text-white hover:bg-[#f45a53] active:bg-[#f45a53] ${
                  filter === "active" ? "bg-[#f45a53]" : "bg-[#2e344a]"
                }`}
                onClick={() => setFilter("active")}
              >
                Active
              </button>
              <button
                className={`cursor-pointer px-4 py-2 rounded-full text-white hover:bg-[#f45a53] active:bg-[#f45a53] ${
                  filter === "inactive" ? "bg-[#f45a53]" : "bg-[#2e344a]"
                }`}
                onClick={() => setFilter("inactive")}
              >
                Inactive
              </button>
            </div>
          </div>

          {/* Extensions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center my-6">
            {filteredExtensions.map((d) => (
              <div key={d.name}>
                <div className="rounded-xl border-none mt-5 py-4 px-3 bg-[#1f2535] w-sm">
                  <div className="flex flex-row gap-5">
                    <div>
                      <img src={d.logo} alt={`${d.name} logo`} />
                    </div>
                    <div className="overflow-hidden">
                      <h3 className="text-white font-bold">{d.name}</h3>
                      <p className="text-gray-400">{d.description}</p>
                    </div>
                  </div>
                  <div className="mt-7">
                    <div className="flex justify-between items-center">
                      <button
                        className="cursor-pointer py-1 px-3 rounded-2xl text-white border border-gray-500"
                        onClick={() => removeExtension(d.name)}
                      >
                        Remove
                      </button>
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={d.isActive}
                          onChange={() => handleToggle(d.name)}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
