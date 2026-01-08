import React, { useRef } from "react";
// Input forms by uncontrolled component
function Ques2() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Name:", nameRef.current.value);
    console.log("Email:", emailRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Name"
        ref={nameRef}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        ref={emailRef}
      />
      <br /><br />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Ques2;
