import { Outlet } from "react-router-dom";
import { BottomBox, UserSideBar, UserTopBar } from "../components";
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

            <div className="w-full  flex flex-col min-h-screen">
                <UserTopBar setIsOpen={setIsOpen} />
                <div className="flex-grow pb-10">
                    <Outlet />
                </div>

                <BottomBox mode={true} />

            </div>
        </div>
    );
};

export default UserLayout;
