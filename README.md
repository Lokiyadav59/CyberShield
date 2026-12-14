# CyberShield – Professional Cyber Security Awareness Training

**Prepared by:** MANAMASI VEERA RAGHAVULU  
**Institution:** Sri Venkatesa Perumal College of Engineering and Technology  
**Submission date:** 16 December 2026

## Project summary
CyberShield is a responsive, gamified, browser-based cyber security awareness learning application for beginners. It teaches social engineering, password hygiene and phishing recognition through structured lessons, knowledge checks and assessments.

## Main features
- Premium responsive dashboard and learning path
- Three structured beginner learning modules
- Immediate quiz feedback and completion points
- Five-question pre-training and post-training assessments
- Knowledge-gain calculation in percentage points
- Progress saved in browser local storage
- Privacy notice and no collection of real credentials

## Technology stack
- HTML5 – semantic structure and accessible controls
- CSS3 – responsive layout and visual design
- JavaScript – lesson logic, quiz scoring, assessment workflow and local storage

## Run the project
1. Extract the ZIP package.
2. Open the `CyberShield_Professional_Project` folder in Visual Studio Code.
3. Open `index.html` in a modern browser. Alternatively, use the VS Code Live Server extension.
4. Take the pre-test, complete the three learning modules, and take the post-test.
5. Review points, completion and knowledge gain on the dashboard.

No package installation or backend server is required. An internet connection is only needed for the optional Google Fonts import; system fonts are used if it is unavailable.

## Project structure
```text
CyberShield_Professional_Project/
  index.html
  css/
    style.css
  js/
    app.js
  README.md
```

## Evaluation methodology
- **Knowledge gain:** post-test percentage minus pre-test percentage.
- **Scenario accuracy:** proportion of safe choices in scenario-based exercises.
- **Engagement:** module completion and quiz participation.
- **Retention:** repeat a short knowledge assessment after a delay.

For formal evaluation, use equivalent pre/post questions, report group averages and participant count, and avoid collecting passwords, one-time passwords or unnecessary personal information.

## Limitations and future work
This is a front-end educational prototype. Progress is stored only in the current browser and is not synchronized to an instructor or server. A production version could add a secure backend, database, randomized question bank, role-based instructor dashboard, accessibility audit and multilingual content.

## Safety
This project is for defensive awareness education. Do not enter real credentials into training activities or use the prototype to conduct unauthorized phishing simulations.
