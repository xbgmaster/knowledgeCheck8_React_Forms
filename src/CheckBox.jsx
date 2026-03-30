import { useState } from "react";

function App() {
    const [isChecked, setIsChecked] = useState(false);

    function handleChange(e) {
        setIsChecked(e.target.checked);
    }

    function handleSubmit(e) {
        e.preventDefault();
        alert("Form submitted!");
    }

    return (
        <div>
            <h2>Verification Form</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="checkbox"
                    id="robot"
                    checked={isChecked}
                    onChange={handleChange}
                />
                <label htmlFor="robot">I am not a robot</label>

                <br /><br />

                <button type="submit" disabled={!isChecked}>
                    Submit
                </button>
            </form>
        </div>
    );
}

export default App;