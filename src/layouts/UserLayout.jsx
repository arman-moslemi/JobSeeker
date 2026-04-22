import { Outlet } from "react-router-dom";
import { UserSideBar, UserTopBar } from "../components";
import { useState, useRef, useEffect } from "react";

const UserLayout = () => {
    const [isOpen, setIsOpen] = useState(false);
    const sidebarRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                isOpen &&
                sidebarRef.current &&
                !sidebarRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen]);

    return (
        <div className="w-full flex">
            <div ref={sidebarRef}>
                <UserSideBar setIsOpen={setIsOpen} isOpen={isOpen} />
            </div>

            <div className="w-full pb-28">
                <UserTopBar setIsOpen={setIsOpen} />
                <Outlet />
            </div>
        </div>
    );
};

export default UserLayout;
