import React from "react";
import LazyImage from "../LazyImage";

function About() {
  return (
    <div className="container text-center mt-5">
      <h1>About Me</h1>
      <LazyImage src="https://img.freepik.com/premium-vector/boy-character-white-background_995281-5601.jpg?semt=ais_hybrid&w=740&q=80" alt="Profile" className="rounded-circle mt-3"/>
      <p className="mt-4">Hi, I'm Smit Kadam, an IT learner who loves exploring new concepts that could lead me to my true field of passion</p>
    </div>
  );
}

export default About;