import type { ICards } from "../utils/customTypes";

// Card.tsx
export function Card({ userName, imgUrl, title = "Admin",authUser }: ICards) {
    return (
        <section className="h-24 w-fit flex justify-center items-center bg-zinc-50 p-5 gap-5 border-2 border-gray-200 rounded-md cursor-default" onClick={authUser}>
            <section className=" flex justify-center items-center 2 h-14 w-14 ">
                <picture>
                    <source src={imgUrl} />
                    <img src={imgUrl} alt={title === "Admin" && "🕴" || "👨‍🎓 "} />
                </picture>
            </section>
            <section className="user-Detail-wrapper flex justify-between flex-col items-start flex-1  ">
                <section className="w-full border-b-2 border-gray-500">
                    <h1 className="font-bold text-start"> {title}</h1>
                    <hr />
                </section>
                <p className="text-start">
                    Name : {userName}
                </p>
            </section>

        </section>
    )
}