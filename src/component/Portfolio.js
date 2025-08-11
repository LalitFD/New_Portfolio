import "./Portfolio.css"
import photo from "./your-photo.png"

function Portfolio() {
    return <>
        <div className="bg-light text-primary">

            {/* <!-- Navigation Bar --> */}
            <nav className="bg-primary text-white shadow-lg fixed w-full z-10 top-0">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex justify-between">
                        <div className="flex space-x-4">
                            <div>
                                <a href="#home" className="flex items-center py-5 px-2 text-white hover:text-secondary">
                                    <span className="font-bold">Lalit Doriya</span>
                                </a>
                            </div>
                        </div>

                        {/* <!-- Mobile Menu Button --> */}
                        <div className="md:hidden flex items-center">
                            <button className="mobile-menu-button">
                                <i className="fas fa-bars text-white"></i>
                            </button>
                        </div>

                        <div className="hidden md:flex items-center space-x-1">
                            <a href="#about" className="py-5 px-3 text-white hover:text-secondary">About</a>
                            <a href="#skills" className="py-5 px-3 text-white hover:text-secondary">Technical Skills</a>
                            <a href="#core-skills" className="py-5 px-3 text-white hover:text-secondary">Core Skills</a>
                            <a href="#experience" className="py-5 px-3 text-white hover:text-secondary">Experience</a>
                            <a href="#projects" className="py-5 px-3 text-white hover:text-secondary">Projects</a>
                            <a href="#certifications" className="py-5 px-3 text-white hover:text-secondary">Certifications</a>
                            <a href="#education" className="py-5 px-3 text-white hover:text-secondary">Education</a>
                            <a href="#contact" className="py-5 px-3 text-white hover:text-secondary">Contact</a>
                        </div>
                        <div className="hidden md:flex items-center">
                            <a href="https://drive.google.com/file/d/1FVUVC82d7KE0LcUvtxvT2adv2NTLx1BQ/view?usp=drive_link"
                                download className="py-2 px-4 bg-secondary text-white rounded hover:bg-tertiary">Download Resume</a>
                        </div>
                    </div>
                </div>
                {/* <!-- Mobile Menu --> */}
                <div className="mobile-menu hidden md:hidden">
                    <a href="#about" className="block py-2 px-4 text-white hover:text-secondary">About</a>
                    <a href="#skills" className="block py-2 px-4 text-white hover:text-secondary">Technical Skills</a>
                    <a href="#core-skills" className="block py-2 px-4 text-white hover:text-secondary">Core Skills</a>
                    <a href="#experience" className="block py-2 px-4 text-white hover:text-secondary">Experience</a>
                    <a href="#projects" className="block py-2 px-4 text-white hover:text-secondary">Projects</a>
                    <a href="#certifications" className="block py-2 px-4 text-white hover:text-secondary">Certifications</a>
                    <a href="#education" className="block py-2 px-4 text-white hover:text-secondary">Education</a>
                    <a href="#contact" className="block py-2 px-4 text-white hover:text-secondary">Contact</a>
                </div>
            </nav>

            {/* <!-- Home Section --> */}
            <section id="home" className="section flex items-center justify-center h-screen bg-light">
                <div className="text-center">
                    <img src={photo} alt="Your Photo" className="rounded-full w-32 h-32 mx-auto mb-4" />
                    <h1 className="text-4xl font-bold mb-2">Hello, I'm Lalit Doriya</h1>
                    <p className="text-xl mb-4">A Fresher Full Stack Developer</p>
                    <div className="flex justify-center space-x-4">
                        <a href="https://www.linkedin.com/in/lalit-doriya-7b998a279/" target="_blank"
                            className="py-2 px-4 bg-secondary text-white rounded hover:bg-tertiary">
                            <i className="fab fa-linkedin"></i> LinkedIn
                        </a>
                        <a href="https://github.com/LalitFD" target="_blank"
                            className="py-2 px-4 bg-secondary text-white rounded hover:bg-tertiary">
                            <i className="fab fa-github"></i> GitHub
                        </a>
                        <a href="https://www.instagram.com/being_lalit_0007?igsh=M2Yyb3JwbjI3eG5p" target="_blank"
                            className="py-2 px-4 bg-secondary text-white rounded hover:bg-tertiary">
                            <i className="fab fa-instagram"></i> Instagram
                        </a>
                    </div>
                </div>
            </section>

            {/* <!-- About Section --> */}
            <section id="about" className="section py-16 bg-secondary">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-white">About Me</h2>
                    <p className="text-lg text-center text-white">
                        I am a dedicated MERN stack developer with a solid grasp of both front-end and back-end technologies. My
                        skills include MongoDB, Express.js, React.js, Node.js, along with core Java, SQL, JDBC, HTML, CSS, and
                        JavaScript. I’ve built several full-stack applications that demonstrate my ability to create responsive,
                        scalable, and efficient web solutions. I enjoy learning new tools and writing clean, maintainable code
                        to solve real-world problems. </p>
                </div>
            </section>

            {/* <!-- Technical Skills Section --> */}
            <section id="skills" className="section py-16 bg-light">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8">Technical Skills</h2>
                    <div className="flex justify-center space-x-4 flex-wrap">

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fab fa-java"></i>
                            <span>Java</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fas fa-layer-group"></i>
                            <span>React.js</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fas fa-database"></i>
                            <span>MySQL</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fas fa-database"></i>
                            <span>MongoDB</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fab fa-html5"></i>
                            <span>HTML5</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fab fa-css3-alt"></i>
                            <span>CSS3</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fab fa-js"></i>
                            <span>JavaScript</span>
                        </div>



                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fab fa-bootstrap"></i>
                            <span>Bootstrap</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fab fa-react"></i>
                            <span>Node js</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fab fa-react"></i>
                            <span>Express js</span>
                        </div>

                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fab fa-react"></i>
                            <span>Postman</span>
                        </div>





                    </div>
                </div>
            </section>

            {/* <!-- Core Skills Section --> */}
            <section id="core-skills" className="section py-16 bg-secondary">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-white">Core Skills</h2>
                    <div className="flex justify-center space-x-4 flex-wrap">
                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fas fa-cogs"></i>
                            <span>Team Work & Collaboration</span>
                        </div>
                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fas fa-project-diagram"></i>
                            <span>Database Design & Management.</span>
                        </div>
                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fas fa-comments"></i>
                            <span>Communication</span>
                        </div>
                        <div className="text-xl bg-primary text-white py-2 px-4 rounded shadow-md flex items-center space-x-2">
                            <i className="fas fa-users"></i>
                            <span>Responsive Web Design.</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* <!-- Experience, Projects, Certifications, Education, Contact sections would go here --> */}

            {/* <!-- Experience Section --> */}
            <section id="experience" className="section py-16 bg-secondary">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-white">Experience</h2>
                    <div className="space-y-8">

                        {/* <!-- Work Experience --> */}
                        <div className="bg-primary p-6 rounded shadow-md text-white">
                            <h3 className="text-2xl font-bold mb-2">Trainee - Full Stack Developer</h3>
                            <p>• Skilled in JavaScript, HTML, CSS, Bootstrap.</p>
                            <p>• Practical experience with MERN Stack – MongoDB, Express.js, React, Node.js.</p>
                            <p>• Competent with REST APIs, Git, responsive design, and basic deployment.</p>
                            <p>• Strong team collaboration, problem-solving, and time management skills.</p>
                        </div>

                    </div>
                </div>
            </section>


            {/* <!-- Projects Section --> */}
            <section id="projects" class="section py-16 bg-light">
                <div class="max-w-7xl mx-auto px-4">
                    <h2 class="text-3xl font-bold text-center mb-8">Projects</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* <!-- NoteItDown --> */}
                        <div class="bg-primary p-6 rounded shadow-md text-white">
                            <h3 class="text-2xl font-bold mb-2">NoteItDown</h3>
                            <p>A responsive full-stack web app to store, view, edit, and delete personal documents, built with Node.js, Express.js, EJS, and MongoDB.</p>
                            <a href="https://noteitdown.onrender.com" target="_blank" class="text-yellow-300 underline">View Project</a>
                        </div>

                        {/* <!-- Frutiable --> */}
                        <div class="bg-primary p-6 rounded shadow-md text-white">
                            <h3 class="text-2xl font-bold mb-2">Frutiable</h3>
                            <p>Responsive web application built using React.js, Node.js, Express, and MongoDB for managing a fruit-selling platform. Features include user authentication (JWT, bcrypt), product upload (Multer), secure data handling, email notifications (Nodemailer), and form validation (express-validator).</p>
                            <a href="https://frutiable.onrender.com" target="_blank" class="text-yellow-300 underline">View Project</a>
                        </div>

                        {/* <!-- Social Media --> */}
                        <div class="bg-primary p-6 rounded shadow-md text-white">
                            <h3 class="text-2xl font-bold mb-2">Social Media</h3>
                            <p>A full-stack social media web app where users can register, log in, create posts, like, comment, and follow others. Built with MERN Stack (MongoDB, Express.js, React, Node.js) and features JWT authentication, real-time updates, and a responsive UI.</p>
                            <a href="https://socialmediaapp.onrender.com" target="_blank" class="text-yellow-300 underline">View Project</a>
                        </div>

                    </div>
                </div>
            </section>


            {/* // < !--Certifications Section-- > */}
            <section id="certifications" className="section py-16 bg-secondary">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-white">Certifications</h2>
                    <ul className="list-disc list-inside text-center text-white">
                        <li className="text-lg">3 Star in Hacker Rank – Java.</li>
                        <li className="text-lg">Core Java - Infoviaan Technology. </li>
                        <li className="text-lg">Advanced java - Infoviaan Technology.</li>
                        <li className="text-lg">Web Development - Infoviaan Technology.</li>

                    </ul>
                </div>
            </section>

            {/* <!--Education Section-- > */}
            <section id="education" className="section py-16 bg-light">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8">Education</h2>
                    <div className="space-y-8">
                        <div className="bg-primary p-6 rounded shadow-md text-white">
                            <h3 className="text-2xl font-bold mb-2">Bachelor of Technology</h3>
                            <p>Sushila Devi Bansal College in Technology Indore, 2021-2025</p>
                        </div>
                        <div className="bg-primary p-6 rounded shadow-md text-white">
                            <h3 className="text-2xl font-bold mb-2">Higher Secondary School</h3>
                            <p>Government Higher Secondary School Vijayanagar Indore, 2020-2021</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* <!--Have a Question Section-- > */}
            <section id="question" className="section py-16 bg-secondary">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8 text-white">Have a Question?</h2>
                    <p className="text-lg text-center text-white mb-8">If you have any questions, feel free to reach out to me via
                        the contact form below.</p>
                </div>
            </section>

            {/* <!--Contact Section-- > */}
            <section id="contact" className="section py-16 bg-light">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-8">Contact Me</h2>
                    <form action="#" method="POST" className="max-w-lg mx-auto">
                        <div className="mb-4">
                            <label for="name" className="block text-primary">Name</label>
                            <input type="text" id="name" name="name"
                                className="w-full px-3 py-2 border rounded bg-quaternary text-primary" required />
                        </div>
                        <div className="mb-4">
                            <label for="email" className="block text-primary">Email</label>
                            <input type="email" id="email" name="email"
                                className="w-full px-3 py-2 border rounded bg-quaternary text-primary" required />
                        </div>
                        <div className="mb-4">
                            <label for="message" className="block text-primary">Message</label>
                            <textarea id="message" name="message"
                                className="w-full px-3 py-2 border rounded bg-quaternary text-primary" rows="4" required></textarea>
                        </div>
                        <button type="submit" className="w-full py-3 bg-primary text-white rounded hover:bg-secondary">Send
                            Message</button>
                    </form>
                </div>
            </section>

            {/* <!--Footer Section-- > */}
            <footer className="bg-primary text-center py-4 text-white">
                <p>&copy; 2025 Lalit Doriya. All Rights Reserved.</p>
                <p>Address: Vijayanagar, Indore, MP, 452010</p>
                <p>Email: doriyalalit8@gmail.com</p>
                <p>Phone: 7610712047</p>
            </footer>

        </div>

    </>
}
export default Portfolio;