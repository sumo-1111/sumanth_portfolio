<<<<<<< HEAD
![Portfolio](https://res.cloudinary.com/di68eidto/image/upload/v1728245315/1_gnobho.jpg)

<div align="center">
  &middot;
  <i>Next Portfolio built in Next.js + TypeScript + Tailwind CSS + Firebase</i>
  &middot;
  <br/>
  <br/>

  <h3>Hiii, This Is Mahesh Madduluri Welcome To My PortFolio </h3>

<p align="center">
  <a href="#introduction-">Introduction</a> •
  <a href="#tech-stack-%EF%B8%8F">Tech Stack</a> •
  <a href="#development-">Development</a> •
  <a href="#deployment-">Deployment</a> •
  <a href="#license-">License</a>
</p>

</div>

## Introduction 👋

This portfolio is built using Next.js and Tailwind CSS for a modern design and rapid development. TypeScript is used for code clarity and safety. Firebase is integrated for backend services such as realtime-database. The result is a dynamic and functional portfolio website that showcases skills and experience of Me and My Team.

## Tech Stack 🛠️

- [Next.js](https://nextjs.org)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Firebase](https://firebase.google.com)
- [Framer Motion](https://www.framer.com/motion)

## Development 💻

Here are the steps to run the portfolio locally.

1. Fork [this](https://github.com/Mahesh-1282/my-portfolio.git) repository.

2. Clone your forked copy of the repo:

   ```bash
   git clone https://github.com/Mahesh-1282/my-portfolio.git
Install dependencies:


npm i
Create a Firebase project and select the web app.

Create an .env.local file in the root directory, and add the following variables with your Firebase config:


NEXT_PUBLIC_FIREBASE_DATABASE_URL=XXXXXXXXXX
Update the sample data.json provided with your data or directly import it and edit using Firebase later. (For storing images you can use Cloudinary or Firebase Storage)

Import JSON data:

Go to Firebase Console and select your project.
Go to "Database" -> "Realtime Database" -> "Import JSON" and import the data.json file.
Run the project:


npm run dev
Deployment 🚀
Create a Vercel account and select "Import Project."

Select the forked repository and deploy.

Add the following environment variables in the Vercel dashboard:


NEXT_PUBLIC_FIREBASE_DATABASE_URL=XXXXXXXXXX
Hurray! You successfully deployed the portfolio 🥳

License 📄
This project is licensed under the MIT License - see the LICENSE.md.

