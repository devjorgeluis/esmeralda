import { useNavigate } from "react-router-dom";
import Img18 from "/src/assets/svg/18.svg";
import ImgLogo from "/src/assets/img/gt-logo.png";

const Footer = ({ isSlotsOnly }) => {
    const navigate = useNavigate();
    const isSlotsOnlyMode = isSlotsOnly === "true" || isSlotsOnly === true;

    const menuItems = !isSlotsOnlyMode ? [
        {
            id: 'home',
            name: 'Home',
            href: '/'
        },
        {
            id: 'casino',
            name: 'Casino',
            href: '/casino'
        },
        {
            id: 'live-casino',
            name: 'Casino En Vivo',
            href: '/live-casino',
        },
        {
            id: 'sports',
            name: 'Deportes',
            href: '/sports'
        },
        {
            id: 'live-sports',
            name: 'Deportes En Vivo',
            href: '/live-sports'
        }
    ] : [
        {
            id: 'casino',
            name: 'Casino',
            href: '/casino'
        }
    ];
    return (
        <footer className="page-footer unique-color-dark">
            <div className="container text-center pt-4">
                <div className="d-flex p-2">
                    <div className="col-6 col-md-3 col-lg-2 col-xl-2 mx-auto mb-4 desktop">
                        <h6 className="text-uppercase font-weight-bold">Productos</h6>
                        <br />

                        {menuItems.map((menu, index) => (
                            <p key={index}>
                                <span
                                    className="side-menu-nav-link"
                                    onClick={() => navigate(menu.href)}
                                >
                                    {menu.name}
                                </span>
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
