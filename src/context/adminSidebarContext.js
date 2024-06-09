import { createContext, useEffect, useState } from "react";
export const AdminSidebarContext = createContext()  

export const AdminSidebarContextProvider = ({children}) => {

    const [isSidebar, toggleSidebar] = useState(true)

    const toggle = () => {
        toggleSidebar(!isSidebar)
    }

    useEffect(()=>{
        localStorage.setItem('isSidebar', isSidebar)
        console.log(isSidebar)
    },[isSidebar])

    return (

        <AdminSidebarContext.Provider value={{isSidebar, toggle}}>
            {children}
        </AdminSidebarContext.Provider>

    )

}