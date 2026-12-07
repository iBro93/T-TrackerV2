# Task Tracker (T-TrackerV2)

**Mobile task-management application | Two-person academic team project | University of Agder, spring 2024**

Task Tracker is a React Native mobile application developed by a team of two students in the course IKT205 Application Development at the University of Agder. The project covers user authentication, task organization, mobile UI development and cloud-based data storage.

> **Project status:** Academic prototype. Some screens and workflows are incomplete, and the application has not been verified as production-ready.

<!-- Screenshots: add 2–4 images of the app here, e.g. login, home screen and new task.
![Home screen](docs/home.png) -->

## Tech Stack

- **Mobile:** React Native, Expo, JavaScript
- **Authentication:** Firebase Authentication (email/password and Google sign-in)
- **Data storage:** Cloud Firestore
- **Navigation:** React Navigation
- **Build and distribution:** EAS Build (Expo), Android internal testing on Google Play
- **Collaboration and design:** Git (the original team repository was on Bitbucket), Jira (Scrum, weekly sprints), Figma (prototype)

## Functionality represented in the code

- Account registration and sign-in with email/password or a Google account (Firebase Authentication)
- Task creation with a title, description, category, priority and due date
- Subtasks, and deletion of tasks
- Fields for reminders and repeat preferences
- Task retrieval from Cloud Firestore for the signed-in user
- Home, task-details, profile and navigation screens

Tasks created through the new-task screen are stored in Firestore under:

```text
users/{userId}/tasks/{taskId}
```

The repository includes UI for additional workflows; their presence does not mean every workflow is fully implemented or tested.

## Testing

Testing was manual. The team wrote 22 test cases, executed 17, and 16 passed. Account deletion failed in the final build, and the remaining 5 test cases were not executed. The app was built with EAS Build and distributed to three testers through Google Play internal testing.

There are no automated tests.

## Project Structure

```text
.
├── App.js                   # Application entry point and navigation switch
├── src/
│   ├── components/          # Reusable UI components
│   ├── firebase/            # Firebase initialization and helpers
│   ├── navigation/          # Authentication and app navigation
│   ├── screens/             # Application screens
│   └── user.js              # User context
├── assets/                  # App images and icons
├── app.json                 # Expo application settings
└── package.json             # Dependencies and development scripts
```

## Getting Started

### Prerequisites

- Node.js and npm
- A React Native / Expo development environment
- A suitable native development build for dependencies that require native modules
- An appropriately configured Firebase project, including Authentication and Firestore permissions

### Local setup

```bash
git clone https://github.com/iBro93/T-TrackerV2.git
cd T-TrackerV2
npm install
npm start
```

The project uses Expo development-client and React Native Firebase dependencies. **Expo Go alone may not support the required native modules.** A compatible development build and Firebase configuration may be needed.

**Note:** These setup steps are based on the repository's scripts and dependencies; installation and runtime have not yet been independently verified from a clean environment.

## Current Limitations

This repository documents an academic development project, not a released product.

- Editing of tasks and subtasks was not completed. The task-editing code uses a different Firebase access pattern and storage path from the task-creation flow.
- Notifications: a reminder time can be set, but delivery of scheduled reminders was not completed or verified. The notification screen contains sample notification cards.
- Search, offline support and password reset were not implemented.
- Account deletion failed in testing of the final build.
- The project does not define automated test or lint scripts in `package.json`.
- The dependency versions and Firebase configuration should be reviewed before further development or a public release.

## Team Project and My Role

This application was developed by a team of two students as part of university coursework. This repository represents the **team's work**, not an application developed solely by me.

Both team members worked on frontend and backend. My participation included planning, early sketches and UI prototyping in Figma, implementation and testing. I was the team's **Scrum Master** and followed up tasks and sprints in Jira.

## What I Learned

- Planning and prioritizing requirements when the workload was larger than expected
- Working with Firebase Authentication and Cloud Firestore, including storing data per user
- Differences between running an app in development and in a production build
- Team collaboration with Git and Jira

## Before Public Deployment or Reuse

Before publishing or deploying a runnable version, review Firebase access rules, authentication configuration, repository history, and any project-specific credentials or environment settings. Do not use real user data during demonstrations.

## Future Improvements

- Validate the app on a fresh development environment
- Fix the task-editing workflow
- Complete and verify reminder and notification behavior
- Add automated tests and basic linting
- Add real screenshots of the application

---

**Context:** University of Agder, IKT205 Application Development, spring 2024.
