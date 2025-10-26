import { Outlet } from "react-router";
import { Nav } from '../components/Nav/Nav';

// layOut.tsx
export function AppLayout() {
    return (
        <>
            <nav className="flex h-dvh justify-center w-fit bg-red-600 overflow-hidden ">
                <Nav />
            </nav>
            <aside className="flex w-2xs h-dvh bg-amber-600 overflow-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-gray-800  dark:scrollbar-thumb-gray-200 scrollbar-track-transparent">

                <Outlet context="aside"></Outlet>

            </aside>
            <main className="flex w-full bg-green-700 h-dvh">
            </main>
        </>
    )
}