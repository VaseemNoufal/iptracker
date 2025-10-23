import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Iptaking(){
    const [ip, setip] = useState("");
    const [fullinfo, setFullinfo] = useState()

    useEffect(() =>{
        axios
      .get("https://api.ipify.org?format=json")
      .then((res) => {
        const ipa = res.data.ip;
        setip(ipa);

        return axios.get(`https://ipapi.co/${ipa}/json/`);
      })
      .then((res) => {
        setFullinfo(res.data);
        console.log(res.data);
      })
      .catch((err) => {
        console.error("Error:", err);
      });
    }, [])
    return(
       <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-6 py-10">
            {fullinfo ? (
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-10 max-w-3xl text-center">
                <h1 className="text-5xl md:text-6xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300 drop-shadow-lg animate-pulse">
                    IP Tracker By Vaseem
                </h1>

                <h1 className="text-2xl md:text-3xl font-semibold mb-4">
                    Your IP Address is <span className="text-cyan-300">{ip}</span>
                </h1>

                <h1 className="text-lg md:text-xl font-light my-4 leading-relaxed">
                    You are coming from{" "}
                    <span className="font-medium text-teal-300">
                    {fullinfo.city}, {fullinfo.region}, {fullinfo.country_name}
                    </span>{" "}
                    with latitude{" "}
                    <span className="text-cyan-300">{fullinfo.latitude}</span> and longitude{" "}
                    <span className="text-cyan-300">{fullinfo.longitude}</span>.
                </h1>

                <h1 className="text-lg md:text-xl font-light my-4 leading-relaxed">
                    Your Time Zone is{" "}
                    <span className="font-medium text-teal-300">{fullinfo.timezone}</span> with network
                    provider <span className="font-medium text-teal-300">{fullinfo.org}</span>.
                </h1>
                <h1 className="text-blue-500">Made By Vaseem For Educational Purposes, dont trust links like this ever!!</h1>
                </div>
            ) : (
                <p className="text-xl animate-pulse text-gray-300">Loading, Please Wait...</p>
            )}
        </div>

    )
}