import { useState } from "react";

function DropDown() {
    const [language, setLanguage] = useState("");

    function handleChange(e) {
        setLanguage(e.target.value);
    }

    return (
        <div>
            <h2>Favorite Programming Language</h2>

            <select value={language} onChange={handleChange}>
                <option value="">-- Select a language --</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="C++">C++</option>
            </select>

            <br /><br />

            {language && (
                <p>Your favorite language is: {language}</p>
            )}
        </div>
    );
}

export default DropDown;