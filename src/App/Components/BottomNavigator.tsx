import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faShare, faGear } from "@fortawesome/free-solid-svg-icons";

function BottomNavigator():React.JSX.Element{
    return(
        <>
        <svg className="absolute -z-10">
            <filter id={"glass"}>
                <feTurbulence
                    type={"fractalNoise"}
                    baseFrequency={"0.0000 0.0102"}
                    numOctaves={"2"}
                    result={"noise"}
                />
                <feDisplacementMap
                    in={"SourceGraphic"}
                    in2={"noise"}
                    scale={"25"}
                />
            </filter>
        </svg>
        <section className="sticky bottom-0.5 w-full h-auto flex justify-center items-center p-2.5 gap-2">
            <div className="flex justify-around items-center gap-6 p-4 bg-glass-transparent backdrop-blur-lg [backdrop-filter:url(#glass)] rounded-full text-lg inset-0.5 shadow-inner shadow-text-secondary">
                <button className="text-glass hover:text-text-primary hover:bg-surface-tertiary hover:-translate-y-1 hover:cursor-pointer transition-all bg-text-primary p-2 rounded-full"><FontAwesomeIcon icon={faBell}/></button>
                <button className="text-glass hover:text-text-primary hover:bg-surface-tertiary hover:-translate-y-1 hover:cursor-pointer transition-all bg-text-primary p-2 rounded-full"><FontAwesomeIcon icon={faShare}/></button>
                <button className="text-glass hover:text-text-primary hover:bg-surface-tertiary hover:-translate-y-1 hover:cursor-pointer transition-all bg-text-primary p-2 rounded-full"><FontAwesomeIcon icon={faGear}/></button>
            </div>
            <div className="flex justify-around items-center p-4 bg-glass-transparent backdrop-blur-lg [backdrop-filter:url(#glass)] rounded-full text-lg inset-0.5 shadow-inner shadow-text-secondary">
                <button className="text-glass hover:text-text-primary hover:bg-surface-tertiary hover:-translate-y-0.5 hover:cursor-pointer transition-all bg-text-primary p-2 rounded-full"><FontAwesomeIcon icon={faBell}/></button>
            </div>
        </section>
        </>
    )
}

export default BottomNavigator