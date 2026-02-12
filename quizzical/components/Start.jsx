function Start(props) { 
    return (
        <header className="main-container">
            <h1>Quizzical</h1>
            <p>Some description if needed</p>
            <button onClick={props.start}>Start quiz</button>
        </header>
    )
 }

export default Start