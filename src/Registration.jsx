import { useState } from "react";

function Registration() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        age: "",
        gender: "",
        terms: false,
        submitted: false,
    });

    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        setForm({
            ...form,
            submitted: true,
        });
    }

    return (
        <div>
            <h2>Registration Form</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={form.age}
                    onChange={handleChange}
                />
                <br /><br />

                <p>Select Gender:</p>
                <input
                    type="radio"
                    name="gender"
                    value="Male"
                    onChange={handleChange}
                />
                <label>Male</label>

                <input
                    type="radio"
                    name="gender"
                    value="Female"
                    onChange={handleChange}
                />
                <label>Female</label>

                <br /><br />

                <input
                    type="checkbox"
                    name="terms"
                    checked={form.terms}
                    onChange={handleChange}
                />
                <label>I agree to Terms & Conditions</label>

                <br /><br />

                <button type="submit">Submit</button>
            </form>

            {form.submitted && (
                <div>
                    <h3>Submitted Data:</h3>
                    <p>Name: {form.name}</p>
                    <p>Email: {form.email}</p>
                    <p>Age: {form.age}</p>
                    <p>Gender: {form.gender}</p>
                    <p>
                        Terms: {form.terms ? "Accepted" : "Not Accepted"}
                    </p>
                </div>
            )}
        </div>
    );
}

export default Registration;