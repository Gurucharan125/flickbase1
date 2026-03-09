import { Container } from "react-bootstrap";

import { ToastContainer, toast } from "react-toastify";
import { useSelector } from "react-redux";

const MainLayout = (props) => {
    const site = useSelector((state) => state.site);
    return (
        <Container className={`app_container ${site.layout} mb-5`}>
            {props.children}
            <ToastContainer />
        </Container>
    );
};

export default MainLayout;