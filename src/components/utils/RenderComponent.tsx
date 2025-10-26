import { type ComponentType } from "react";

interface RenderComponentsArg<T> {
    Component: ComponentType<T>,
    props: Array<T>
}
export function RenderComponent<T>(arg: RenderComponentsArg<T>) {
    const Component = arg.Component;
    console.warn(arg)
    return (
        <>
            {arg.props.map((prop, index) => 
                <Component key={index} {...prop} />
            )}
        </>
    )
}