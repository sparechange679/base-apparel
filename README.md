# Frontend Mentor - Base Apparel coming soon page solution

This is a responsive solution to the [Base Apparel coming soon page challenge](https://www.frontendmentor.io/challenges/base-apparel-coming-soon-page-5d46b47f8db8a7063f9331a0) on Frontend Mentor.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI collaboration](#ai-collaboration)
- [Deployment](#deployment)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

This project recreates the Base Apparel coming soon page as a responsive, accessible landing page. Visitors can:

- View a layout tailored to mobile and desktop screens.
- Use interactive elements with hover and keyboard-focus states.
- Submit an email address and receive clear feedback when it is empty, invalid, or accepted by the client-side check.

### Screenshot

![Screenshot of the completed Base Apparel coming soon page](./screenshot.jpeg)

### Links

- Source repository: [github.com/sparechange679/base-apparel](https://github.com/sparechange679/base-apparel)
- Author portfolio: [3-D Portfolio](https://3-d-portfolio-omega-topaz.vercel.app/)
- Live preview: [Base Apparel](https://sparechange679.github.io/base-apparel/)

## My process

### Built with

- Semantic HTML5
- CSS custom properties, Flexbox, and CSS Grid
- Responsive layouts with media queries
- Vanilla JavaScript for client-side form validation and feedback
- Accessible form labels, live status messages, and visible keyboard focus

### What I learned

The form uses the browser's email validity check after trimming whitespace, then updates the error or success message
without sending or storing the address. The responsive layout also uses a `picture` element to serve a mobile-specific
hero image on smaller screens.

### Continued development

- Connect the form to a mailing-list service so valid submissions can be received.
- Continue testing the layout and form interactions across screen sizes and assistive technologies.

### Useful resources

- [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/base-apparel-coming-soon-page-5d46b47f8db8a7063f9331a0) - The design brief and responsive requirements for this project.
- [MDN: Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation) - A reference for native browser validation behavior.

### AI collaboration

AI assistance was used during implementation and documentation, including the responsive layout, email form feedback, and
this README. The resulting changes were reviewed against the challenge requirements.

## Deployment

This is a static site built with HTML, CSS, and JavaScript; it has no build step or package dependencies. Deploy the
project root with a static hosting provider such as:

- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)

## Author

- Blessings Kishindo Sabuni - [Portfolio](https://3-d-portfolio-omega-topaz.vercel.app/)

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io/) for the Base Apparel challenge and design brief.
