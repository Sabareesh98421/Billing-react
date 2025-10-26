
// InputNLable.tsx
import { useState } from "react";
import { type InputNLableProps } from "../utils/customTypes";
export function InputNLable({ id, lblClass, lbl, name, type, inpClass, required, autocomplete = "off" }: InputNLableProps) {
    const [showPass, setPass] = useState<boolean>(false);
    const inpType = type === "password" && showPass ? "text" : type;
    const isPassword = type === "password";
    const conditionalStyle = isPassword && "pr-10";
    // Determine base classes for the span
    const baseSpanClasses = `
        absolute right-2 top-1/2 transform -translate-y-1/2 
        cursor-pointer select-none text-xl
        transition-transform duration-300 ease-in-out
    `;
    function handleClick() {
        setPass(!showPass)
    }
    return (
        <div className="flex w-full flex-col md:flex-row justify-evenly items-center gap-0.5 md:gap-3 p-2">
            <label htmlFor={id} className={"w-full h-12 flex justify-start items-center md:w-1/2 p-4 text-nowrap" + lblClass}>{lbl}</label>
            <div className={`w-full ${isPassword ? 'relative' : ''} md:w-1/2`}>

                <input
                    type={inpType}
                    id={id}
                    // Make the input take the full width of its new parent container
                    className={"w-full p-1 " + inpClass + " " + conditionalStyle}
                    name={name}
                    autoComplete={autocomplete}
                    required={required}
                />

                {
                    isPassword &&
                    <span
                        onClick={handleClick}
                        // Use absolute positioning to place the span on top of the input
                        className={baseSpanClasses} // bg-white h-6 w-6 
                        title={showPass ? "Hide Password" : "Show Password"}
                    >
                        {showPass ? "🙈 " : "🐵 "}
                    </span>
                }
            </div>

        </div>
    )
}


// eslint-disable-next-line react-refresh/only-export-components
export function setErrorMessage(required: boolean, value: string, msg: string) {

    if ((required && value.length !== 0)) {
        return ErrorMessages(msg);
    }

}
function ErrorMessages(errMessage: string) {
    return (
        <>
            <span>
                {errMessage}
            </span>
        </>
    )
}
