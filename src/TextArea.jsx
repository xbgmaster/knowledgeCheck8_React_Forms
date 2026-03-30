import { useState } from "react";

function TextArea() {
    const [bio, setBio] = useState("");

    function handleChange(e) {
        setBio(e.target.value);
    }

    return (
        <div>
            <h2>Short Bio</h2>

            <textarea
                name="bio"
                placeholder="Write your bio..."
                value={bio}
                onChange={handleChange}
                rows="5"
                cols="30"
            />

            <br /><br />

            <p>Character Count: {bio.length}</p>
        </div>
    );
}

export default TextArea;