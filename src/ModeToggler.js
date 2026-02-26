
function ModeToggler() {
    let modeTogglerOn = true;
    const darkMode = <h1>Dark mode is on</h1>;
    const lightMode = <h1>Light mode is on</h1>;
    const handlerClick = () => {
        modeTogglerOn = !modeTogglerOn;
        console.log(modeTogglerOn);
    }

    return (
        <>
            {modeTogglerOn ? darkMode : lightMode}
            <button id="toggleMode" onClick={handlerClick}>Toggle Mode</button>
        </>
    );
}

export default ModeToggler;