import React from "react";

import { FaMoon, FaSun } from "react-icons/fa";
import getIcon from "../../utilities/IconProvider.jsx";
import {useDarkMode} from "../../contexts/DarkModeProvider.jsx";
import StandardToggle from "../UI/StandardToggle.jsx";

export const DarkModeWrapper = ({type = "box"}) => {
    const { darkMode, toggleDarkMode } = useDarkMode();

    return (

        <>


            {/* <div onClick={toggleTheme}>test </div> */}
            <StandardToggle
                type={type}
                checked={darkMode}
                callback={() => toggleDarkMode}
                firsticon={getIcon("moon")}
                secondicon={getIcon("sun")}
            />


        </>
    );
};