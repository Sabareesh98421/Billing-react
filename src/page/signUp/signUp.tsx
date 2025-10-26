// signUp.tsx

import { InputNLable } from "../../components/InputNLable/InputNLable";
import type { InputNLableProps } from "../../components/utils/customTypes";
import { RenderComponent } from "../../components/utils/RenderComponent";


export function Signup() {

    const inpClassG = "w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent";
    const lblClassG = " text-gray-700 mb-1 text-balance text-xl font-bold md:text-sm md:font-semiBold "
    const signupFormData: InputNLableProps[] = [
        {
            lbl: "User Name",
            lblClass: lblClassG,
            lblId: "userName-label",
            type: "text",
            id: "userName-input",
            inpClass: inpClassG,
            name: "User Name",
            required: true
        },
        {
            lbl: "Email Address",
            lblClass: lblClassG,
            lblId: "email-label",
            type: "email",
            id: "email-input",
            inpClass: inpClassG,
            name: "email",
            required: true
        },
        {
            lbl: "Password",
            lblClass: lblClassG,
            lblId: "password-label",
            type: "password",
            id: "password-input",
            inpClass: inpClassG,
            name: "password",
            required: true
        },
        {
            lbl: "Confirm Password",
            lblClass: lblClassG,
            lblId: "ConfirmPassword-label",
            type: "password",
            id: "ConfirmPassword-input",
            inpClass: inpClassG,
            name: "password",
            required: true
        }
    ];
    return (
        <>
            <section className='w-xl h-lvh  flex justify-center items-center flex-col md:justify-center md:items-center p-5'>
                <form className=" shadow-md rounded-bl-4xl rounded-tr-4xl p-5 flex justify-center items-center flex-col md:justify-center border-2 border-gray-100 md:items-center gap-3">
                    <h1 className="text-2xl font-bold border-b-2 w-full p-1">Sign Up</h1>
                    {
                        RenderComponent<InputNLableProps>({
                            Component: InputNLable,
                            props: signupFormData
                        })
                    }
                    <section className="w-full flex justify-end  px-5 text-sm text-blue-700">
                        {/* <a href="">forget Password</a> */}
                        <a href="">already registered? Login</a>
                    </section>

                    <button type="submit" className="bg-blue-600 w-full h-12 rounded-2xl shadow-md shadow-blue-900 border-2 border-blue-500 text-white">Register </button>
                </form>
            </section>
        </>
    )
}