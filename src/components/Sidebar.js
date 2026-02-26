
function Sidebar(props) {
    const asideStyle = {
        background: "azure",
        width: "calc(30% - 10px)",
        marginLeft: "10px"
    }

    return (
    <aside side={asideStyle} className="sidebar-component">
        <h1>Sidebar content here</h1>
    </aside>
//        <nav className="main-nav">
//            <ul>
//                <li>Home</li>
//                <li>Articles</li>
//                <li>About</li>
//                <li>Contact</li>
//            </ul>
//        </nav>
        );
}

export default Sidebar;