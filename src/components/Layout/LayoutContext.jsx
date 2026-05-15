import { createContext } from "react";

export const LayoutContext = createContext({
    isLogin: false,
    userBalance: "",
    supportWhatsApp: "",
    supportTelegram: "",
    supportEmail: "",
    supportParent: "",
    handleLoginClick: () => { },
    handleLogoutClick: () => { },
    handleChangePasswordClick: () => { },
    setShowFullDivLoading: () => { },
    isSidebarExpanded: true,
    toggleSidebar: () => { },
});
