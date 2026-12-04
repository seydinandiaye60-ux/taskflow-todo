# Project Specification — Taskflow

## 1. Overview
**Product name:** Taskflow  
**Product type:** Mini task-management web application  
**Goal:** Give an individual user a simple interface to create, organize and complete daily tasks.

## 2. Target user
Anyone who wants a lightweight personal task list without creating an account or using a complex project-management tool.

## 3. Core user stories
- As a user, I can add a task so I can remember work I need to do.
- As a user, I can assign a priority so important work is easier to notice.
- As a user, I can mark a task complete so I can track progress.
- As a user, I can filter tasks so I can focus on active or completed work.
- As a user, I can delete tasks I no longer need.
- As a user, I can return later and still see my tasks in the same browser.

## 4. Functional requirements
1. The app accepts a non-empty task title up to 100 characters.
2. Each task stores an ID, title, priority, completion status and creation date.
3. New tasks appear at the top of the list.
4. The user can toggle completion status.
5. The user can filter tasks by All, Active or Completed.
6. The user can delete one task or clear all completed tasks.
7. The dashboard updates total, active, completed and progress values immediately.
8. The app saves and loads tasks using browser `localStorage`.

## 5. Non-functional requirements
- Responsive on common desktop and mobile screen sizes.
- Clear visual hierarchy and readable typography.
- No external backend or account registration.
- Use semantic HTML and accessible labels for form controls.
- Avoid unsafe HTML insertion for user-provided task titles.

## 6. Technology
- HTML5
- CSS3
- Vanilla JavaScript
- Browser localStorage
- GitHub for source control and GitHub Pages for static hosting

## 7. Out of scope
- User accounts and cloud synchronization.
- Shared task lists and collaboration.
- Notifications, recurring tasks and due-date reminders.
- Server-side database.

## 8. Acceptance criteria
- A user can add, complete, filter and delete tasks.
- Task counts and progress update after every change.
- Tasks remain after a browser refresh in the same browser.
- The layout remains usable on mobile.
- The app can be hosted as a static GitHub Pages site.
