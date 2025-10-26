
import { Route, Routes } from "react-router";
import type { IRoutes } from "../components/utils/customTypes";
import { Login } from "../page/login/login";
import { ProductList } from "../page/private/ClothProductsList/ClothProductList";
import { AppLayout } from "../layout/layOut";
// router.tsx
const routes: IRoutes[] = [
    {
        link: "/login",
        component: Login,
    },
    {
        link: "",
        component: AppLayout,
        children: [
            {
                link: "cloths",
                component: ProductList,
            },
        ]
    }
]
export function AppRoutes() {
    return (
        <Routes>
            {renderRoutes(routes)}
        </Routes>
    )
}
function renderRoutes(routes: IRoutes[]) {
    return routes.map(({ link, component: Component, children }: IRoutes) =>
        <Route path={link} element={<Component />} >
            {children && renderRoutes(children)}
        </Route>

    )

}