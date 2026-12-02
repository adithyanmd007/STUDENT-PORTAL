"use client";

import { useState, type FormEvent } from "react";

type Course = {
  code: string;
  title: string;
  tag: string;
  duration: string;
  progress: number;
  desc: string;
};

const courses: Course[] = [
  { code: "26BCA1AEC02", title: "Software Development Life Cycle", tag: "ENGINEERING", duration: "12 weeks", progress: 85, desc: "Master SDLC models, SRS documentation, Agile, Jira, and UML design." },
  { code: "26BCA1AEC01", title: "Applied Programming with Python & Git", tag: "PROGRAMMING", duration: "12 weeks", progress: 78, desc: "Build Python applications, manage Git branches, and collaborate on GitHub." },
  { code: "MFCS-101", title: "Mathematics Foundations for CS", tag: "MATHEMATICS", duration: "12 weeks", progress: 90, desc: "Explore permutations, combinations, matrices, and discrete structures." }
];

export default function Home() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setMessage("Please enter your name and email.");
      return;
    }
    setMessage("");
    setLoggedIn(true);
  }

  function logout() {
    setLoggedIn(false);
    setName("");
    setEmail("");
  }

  function handleCourseClick() {
    document.getElementById("login")?.scrollIntoView({ behavior: "smooth" });
    if (!loggedIn) setMessage("Please sign in to view this course.");
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">SP</span>Student Portal</a>
        <nav>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          {loggedIn ? (
            <button className="nav-button" onClick={logout}>Log out</button>
          ) : (
            <a className="nav-cta" href="#login">Student Login</a>
          )}
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">JAIN UNIVERSITY · SCHOOL OF CS & IT</span>
<<<<<<< HEAD
          <h1>Jain University (JGI).<br /><span>BCA Student Portal.</span></h1>
=======
          <h1>Jain University BCA.<br /><span>Official Student Portal.</span></h1>
>>>>>>> origin/main
          <p>Access your Semester 1 courses, track lab progress, and manage your academic workflow.</p>
          <a className="primary-link" href="#courses">Explore courses <span>→</span></a>
          <div className="hero-stats">
            <div><strong>03</strong><small>Core subjects</small></div>
            <div><strong>100%</strong><small>Practical focus</small></div>
            <div><strong>24/7</strong><small>Portal access</small></div>
          </div>
        </div>

        <section className="login-card" id="login">
          <div className="login-icon">✦</div>
          {loggedIn ? (
            <div className="welcome-state">
              <span className="status-pill">● SIGNED IN</span>
              <h2>Welcome, {name}!</h2>
              <p>You are viewing the BCA Semester 1 Student Portal.</p>
              <div className="student-summary">
                <span className="avatar">{name.charAt(0).toUpperCase()}</span>
                <div><strong>{name}</strong><small>{email}</small></div>
              </div>
              <a className="submit-button" href="#courses">View my courses <span>→</span></a>
              <button className="text-button" onClick={logout}>Sign out</button>
            </div>
          ) : (
            <>
              <span className="card-kicker">STUDENT ACCESS</span>
              <h2>Welcome back</h2>
              <p className="card-description">Enter your details to explore the BCA portal.</p>
              <form onSubmit={login}>
                <label htmlFor="studentName">Student name</label>
                <input id="studentName" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Adithyan M D" />
                <label htmlFor="studentEmail">Email address</label>
                <input id="studentEmail" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="student@jainuniversity.ac.in" />
                {message && <p className="form-message">{message}</p>}
                <button className="submit-button" type="submit">Login to portal <span>→</span></button>
              </form>
              <p className="demo-note">Demo only · No password or real account required</p>
            </>
          )}
        </section>
      </section>

      <section className="courses-section" id="courses">
        <div className="section-heading">
          <div>
            <span className="eyebrow">SEMESTER 1 CURRICULUM</span>
            <h2>Explore your BCA courses</h2>
            <p>Track your Semester 1 coursework, SDLC lab records, and GitHub milestones.</p>
          </div>
          <span className="course-count">03 COURSES</span>
        </div>
        <div className="course-grid">
          {courses.map((course, index) => (
            <article className="course-card" key={course.code}>
              <div className={`course-art art-${index + 1}`}>
                <span>{course.tag}</span><strong>0{index + 1}</strong>
              </div>
              <div className="course-content">
                <div className="course-meta"><span>{course.code}</span><span>{course.duration}</span></div>
                <h3>{course.title}</h3>
                <p>{course.desc}</p>
                <div className="progress-label"><span>Course progress</span><strong>{course.progress}%</strong></div>
                <div className="progress-track"><span style={{ width: `${course.progress}%` }} /></div>
                <button className="course-button" onClick={handleCourseClick}>View course <span>↗</span></button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-strip" id="about">
        <div>
          <span className="eyebrow">LEARN BY DOING</span>
          <h2>Small steps. Real progress.</h2>
          <p>Built for SDLC Experiments 7 & 8 using Next.js, Git, GitHub, and Vercel.</p>
        </div>
        <div className="about-badge">BUILD<br />LEARN<br />GROW</div>
      </section>

      <footer><span>© 2026 Jain University Student Portal</span><span>Built for SDLC Lab · Next.js</span></footer>
    </main>
  );
}
