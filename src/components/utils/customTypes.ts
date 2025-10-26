// customTypes.ts
import type { ComponentType } from "react";
export interface InputNLableProps {
    id: string;
    lblId: string;
    lblClass?: string;
    inpClass?: string;
    name: string;
    lbl?: string;
    required?: boolean
    type: 'text' | 'number' | 'email' | 'date' | 'password';
    autocomplete?: "name" | "given-name" | "family-name" | "email" | "username" | "current-password" | "new-password" | "street-address" | "postal-code" | "country" | "off"
}
export type AllowedMethods = "GET" | "POST"
export interface fetcherArgs<T> {
    body?: T | null,
    methodParam: AllowedMethods,
    api: string
}

export interface ICards {
    imgUrl: string;
    title?: string,
    userName: string,
    authUser: () => void
}
interface IOutlet {
    name: string,
    component: ComponentType
}

export interface IRoutes {
    link: string,
    component: ComponentType,
    outlet?: IOutlet,
    protected?: boolean,
    children?: IRoutes[]
}