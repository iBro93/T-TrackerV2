# Task Tracker (T-TrackerV2)

**Mobile task-management application | Academic team project**

Task Tracker is a React Native mobile application developed as a group project at the University of Agder. The project explores user authentication, task organization, mobile UI development, and cloud-based data storage.

> **Project status:** Academic prototype. Some screens and workflows are incomplete, and the application has not been verified as production-ready.

## Tech Stack

- **Mobile:** React Native, Expo, JavaScript
- **Authentication:** Firebase Authentication
- **Data storage:** Cloud Firestore
- **Navigation:** React Navigation
- **Collaboration and design:** GitHub, Jira, Figma (used during the group project)

## Functionality represented in the code

- Account registration and email/password sign-in using Firebase Authentication
- Task creation with a title, description, category, priority, and due date
- Fields for subtasks, reminders, and repeat preferences
- Task retrieval from Cloud Firestore for the signed-in user
- Home, task-details, profile, and navigation screens

Tasks created through the new-task screen are stored in Firestore under:

```text
users/{userId}/tasks/{taskId}
```

The repository includes UI for additional workflows; their presence does not mean every workflow is fully implemented or tested.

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

- The notification screen currently contains sample notification cards; delivery of scheduled reminders has not been verified.
- The task-editing code uses a different Firebase access pattern and storage path from the task-creation flow and needs review.
- The project does not currently define automated test or lint scripts in `package.json`.
- The dependency versions and Firebase configuration should be reviewed before further development or a public release.

## Team Project and Contributions

This application was developed collaboratively as part of university coursework.

My participation included work across planning, early UI design and prototyping, implementation, and testing. This repository represents the **team's work**, not an application developed solely by me. Individual code ownership should be established from the project's contribution history rather than assumed.

## Before Public Deployment or Reuse

Before publishing or deploying a runnable version, review Firebase access rules, authentication configuration, repository history, and any project-specific credentials or environment settings. Do not use real user data during demonstrations.

## Future Improvements

- Validate the app on a fresh development environment
- Review and fix the task-editing workflow
- Complete and verify reminder and notification behavior
- Add automated tests and basic linting
- Add real screenshots of the application

---

**Context:** University of Agder — Software Development coursework.
