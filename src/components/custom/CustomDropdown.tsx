import React from "react";
import { DropdownMenu, DropdownMenuTrigger } from "../ui/dropdown-menu";
import {
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuGroup,
} from "../ui/dropdown-menu";

interface MenuItemType {
    onClickAction: () => void;
    Component?: React.ReactNode;
}

interface CustomDropDownType {
    TriggerComponent: React.ReactNode;
    menuItems: MenuItemType[];
}

const CustomDropdown = ({
    TriggerComponent,
    menuItems,
}: CustomDropDownType) => {
    return (
        <DropdownMenu>

            <DropdownMenuTrigger asChild>
                {TriggerComponent}
            </DropdownMenuTrigger>

            <DropdownMenuContent>
                <DropdownMenuGroup>
                    {menuItems.map((item, index) => (
                        <DropdownMenuItem
                            onClick={() => item.onClickAction()}
                            key={index}
                        >
                            {item.Component}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuGroup>
            </DropdownMenuContent>

        </DropdownMenu>
    );
};

export default CustomDropdown;
