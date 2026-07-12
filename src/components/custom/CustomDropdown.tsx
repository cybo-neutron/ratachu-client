import React from "react";
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuGroup,
    DropdownMenuSeparator,
    DropdownMenuLabel,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuPortal,
    DropdownMenuSubContent,
} from "../ui/dropdown-menu";

export interface MenuItemType {
    type?: 'item' | 'separator' | 'label' | 'submenu';
    onClickAction?: () => void;
    Component?: React.ReactNode;
    subItems?: MenuItemType[];
    className?: string;
    variant?: 'default' | 'destructive';
}

interface CustomDropDownType {
    TriggerComponent: React.ReactNode;
    menuItems: MenuItemType[];
    align?: "start" | "end" | "center";
    contentClassName?: string;
}

const renderMenuItem = (item: MenuItemType, index: number) => {
    const type = item.type || 'item';

    if (type === 'separator') {
        return <DropdownMenuSeparator key={`sep-${index}`} />;
    }

    if (type === 'label') {
        return (
            <DropdownMenuLabel key={`label-${index}`} className={item.className}>
                {item.Component}
            </DropdownMenuLabel>
        );
    }

    if (type === 'submenu') {
        return (
            <DropdownMenuSub key={`sub-${index}`}>
                <DropdownMenuSubTrigger className={item.className}>
                    {item.Component}
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                        {item.subItems?.map((subItem, subIndex) =>
                            renderMenuItem(subItem, subIndex)
                        )}
                    </DropdownMenuSubContent>
                </DropdownMenuPortal>
            </DropdownMenuSub>
        );
    }

    // Default: 'item'
    return (
        <DropdownMenuItem
            key={`item-${index}`}
            onClick={() => item.onClickAction?.()}
            className={item.className}
            variant={item.variant}
        >
            {item.Component}
        </DropdownMenuItem>
    );
};

const CustomDropdown = ({
    TriggerComponent,
    menuItems,
    align = "start",
    contentClassName = ""
}: CustomDropDownType) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                {TriggerComponent}
            </DropdownMenuTrigger>

            <DropdownMenuContent align={align} className={contentClassName}>
                <DropdownMenuGroup>
                    {menuItems.map((item, index) => renderMenuItem(item, index))}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default CustomDropdown;
export { CustomDropdown };
