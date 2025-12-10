# CMPS 1600 Project 2
## Answers

**Name:**_________________________


Place all written answers from `README.md` here.

**Milestone 1:**

Questions 1-7 are worth 1 points each. Question 8 is worth 8 points

1. Why do we use useState for our email and password variables within our sign in page? We don't have to manipulate individual pieces and instead can just describe the states that something can exist in, which will help us recognize and identify/respond to input much quicker.

2. What is the command to create a next.js project?
pnpm create next-app@latest my-app --yes
cd my-app
pnpm dev

3. What parameters do the sign in, and create user functions take in firebase? I think it usually the authentication, email, and username.

4. What is the benefit of using tailwind css versus regular css for front end design? Tailwind is a little bit easier and quicker because it is a lot more structured, it has a lot of predefined structs like color, spacing, and it's easier to modify than regular css.

5. Why is there a use client at the top of our landing page? When we see the use client it is referring to a component rendered on the client side. Without this the component would be rendered on the server side and wouldn't gain properties exclusive to the client side.

6. Explain the difference between use server and use client in next.js? Use client is for components rendered on the client side, use server is for actions and components executed on the server side.

7. What do all the tags in our layout and sign in page htmls mean, and why is their order important? Since the browser parses top to bottom, the order is essential to what gets rendered first. Also it's really convenient to have everything organized so that we can easily modify and identify all the different components, especially for formatting.

8. Please give a brief summary of each of the major technologies. What are they, and how they are important to a website?  4 - Points for each of the 4 summaries 
    - [nextjs] - lets you build react applications with ease and also optimizes performance, site generation, server rending, makes things more SEO friendly, more to increase performance and provide users with a smoother experience

    - [react] - javascript library for building wide-scale user interfaces, it is very helpful in building large websites that are really interactive and require reusable components.
    
    - [firebase] - handles a lot of the back-end, so hosting, cloud, storage, responsible for storing a lot of the data that is represented on the front end and eliminates a lot of the hassle with data management and hosting because it updates in real time so once you set it up you don't have to worry abou it.

    - [tailwindcss] - allows you to make stylistic choices for the front-end pretty easily and consistently, for example color palettes, spacing, requires limited interference to modify and and a straightforward custom design which makes the whole design process quicker

[nextjs]: https://nextjs.org/docs
[react]: https://react.dev/learn
[firebase]: https://firebase.google.com/docs/auth/web/start
[tailwindcss]: https://tailwindcss.com/docs/styling-with-utility-classes