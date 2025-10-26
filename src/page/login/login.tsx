import type { ICards } from "../../components/utils/customTypes"
import { RenderComponent } from '../../components/utils/RenderComponent';
import { Card } from '../../components/profle-login/Card';
import reactSvgUrl from "../../assets/react.svg";
import { useFetchProfile } from "../../hooks/useFetchProfile";
import type { JSX } from "react";


// login.tsx
export function Login():JSX.Element {
    const defaultUsersList: Array<ICards> = [
        {
            imgUrl: reactSvgUrl,
            title: "Owner",
            userName: "Muthu Vel",
            authUser: () => { }
        },
        {
            imgUrl: "",
            title: "Employee",
            userName: "Muthu Vel",
            authUser: () => { }
        },
        {
            imgUrl: "",
            userName: "Muthu Vel",
            authUser: () => { }
        }
    ]

    const { data: usersList, isLoading, error, handleRefetch } = useFetchProfile(defaultUsersList);
    // 3. Conditional Rendering for user experience (essential part of hook usage)
    if (isLoading) {
        return (
            <section className="w-full flex justify-center items-center h-dvh">
                <div className="text-2xl font-semibold text-blue-600 animate-pulse">
                    Loading profiles...
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="w-full flex justify-center items-center h-dvh flex-col gap-4">
                <div className="text-2xl font-semibold text-red-600">
                    Error: {error}
                </div>
                <button
                    onClick={handleRefetch}
                    className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Retry Fetch
                </button>
            </section>
        );
    }

    // 4. Render the component using the data returned by the hook (usersList)
    return (
        <>
            <section className=" w-full flex justify-center items-center h-dvh flex-col gap-5">
                {RenderComponent<ICards>({
                    Component: Card,
                    props: usersList!
                })}
            </section>
        </>
    )
}
