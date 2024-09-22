import { createContext, useEffect, useState } from "react";
export const VendorSidebarContext = createContext()  

export const VendorSidebarContextProvider = ({children}) => {

    const [isSidebar, toggleSidebar] = useState(JSON.parse(localStorage.getItem('isSidebar')) || false)

    const toggle = () => {
        toggleSidebar(!isSidebar)
    }

    useEffect(()=>{
        localStorage.setItem('isSidebar', isSidebar)
        // console.log(JSON.parse(localStorage.getItem('isSidebar')) || true)
    },[isSidebar])

    return (

        <VendorSidebarContext.Provider value={{isSidebar, toggle}}>
            {children}
        </VendorSidebarContext.Provider>

    )

}