// Nav.tsx
import { ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import CheckroomIcon from '@mui/icons-material/Checkroom';
import DiamondIcon from '@mui/icons-material/Diamond';
import RollerSkatingIcon from '@mui/icons-material/RollerSkating';
import { useNavigate } from "react-router";

export function Nav() {
    const navigate = useNavigate();
    const navList = [
        {
            navLink: "Cloths",
            displayName: "Cloths",
            IconComponent: CheckroomIcon
        },
        {
            navLink: "Jewels",
            displayName: "Jewels",
            IconComponent: DiamondIcon
        },
        {
            navLink: "Foot-ware",
            displayName: "Foot ware",
            IconComponent: RollerSkatingIcon // Or a simple shoe icon if available
        }
    ]
    return (
        <section className="flex h-full  " >
            <ul className="w-full">
                {navList.map((item) => (
                    <ListItem key={item.navLink} disablePadding
                        className="p-0  rounded-lg text-white">
                        <ListItemButton component="a" onClick={() => navigate(item.navLink)} className="flex flex-col items-center justify-center w-fit h-full p-2">
                            <ListItemIcon className=" text-white min-w-0  w-fit flex justify-center items-center">
                                {/* This is where you use the imported component */}
                                <item.IconComponent className="text-white w-fit flex justify-center items-center" />
                            </ListItemIcon>
                            <ListItemText primary={item.displayName} className="w-full text-nowrap text-center text-xs font-semibold" />
                        </ListItemButton>
                    </ListItem>
                ))}
            </ul>
        </section>
    )
}