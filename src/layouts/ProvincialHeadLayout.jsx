
import { Outlet } from "react-router-dom";
import { ProvincialTopBar, ProvincialHeadSideBar, BottomBox } from "../components";
import { useState, useRef, useEffect } from "react";
const ProvincialHeadLayout = () => {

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
        <>
            <div className="w-full flex">
                <div ref={sidebarRef}>
                    <ProvincialHeadSideBar setIsOpen={setIsOpen} isOpen={isOpen} />
                </div>
                <div className="w-full  flex flex-col min-h-screen">
                    <div className="w-full">
                        <ProvincialTopBar setIsOpen={setIsOpen} />
                    </div>
                    <div className="flex-grow pb-10">
                        <Outlet />
                    </div>
                    <BottomBox mode={true} getFromCookie={true} />
                </div>
            </div>
        </>
    )
}

export default ProvincialHeadLayout;