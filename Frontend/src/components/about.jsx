import React from "react";
import { HiOutlineArrowNarrowRight } from 'react-icons/hi'
import { Link } from "react-router-dom";
const About = () => {
  return (
   <section className="about" id="about">
    <div className="container">
        <div className="banner">
            <div className="top">
               <h1 className="heading">ABOUT US</h1>
               <p> The only thing we're serious about is food. Welcome to taste of India, where every meal is a celebration and every guest feels like family.</p>
            </div>
            <p className="mid">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Harum pariatur dolorum ad quibusdam? Aperiam dignissimos reprehenderit, necessitatibus nemo repellat veritatis dicta impedit maiores inventore temporibus sint id harum accusamus, excepturi odit numquam sequi, iste earum quibusdam voluptatibus officiis vero similique. Velit voluptatem reiciendis quasi nostrum iure sequi dicta, modi consequuntur!

            </p>
            <Link to={"/"}>
              Explore Menu
              <span>
                <HiOutlineArrowNarrowRight />
              </span>
            </Link>
        </div>
      <div className="banner">
        <img src="/about.png" alt="about" />
      </div>
    </div>

   </section>
  );
};

export default About;