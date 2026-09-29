# **🎣GonePhishin' Backend**

## **Project Description**

This is the prototype of an AI-powered Cyber Phishing simulator and training portal. Built using a RESTful API, NestJS and JWT. Gone Phishin' backend will manage user authentications, simulation scenarios, training modules and performance tracking

This backend will also enable trainers to see what learners have completed and their scores.

## **🧩Features**

<ul>
  <li>RESTful API design</li>
  <li>Rose based access control (learner vs trainer)</li>
  <li>Secure password hashing</li>
  <li>Training module delivery</li>
  <li>Quiz and results tracking</li>
  <li>Error handling and validation</li> 
</ul>

## **🧑‍💻Tech Stack**

<ul>
  <li><strong>Language:</strong>Typescript</li>
  <li><strong>Framework:</strong>NestJS</li>
  <li><strong>Database:</strong>MySQL</li>
  <li><strong>ORM:</strong>Prisma</li>
  <li><strong>Authentication:</strong>JWT + Passport.js</li>
</ul>

## **🧰Other Tools**

<ul>
  <li><strong>Project Management:</strong>Jira</li>
  <li><strong>Design and Prototyping:</strong>Figma</li>
</ul>


## **Project Structure**


<ul>
</ul>

# **🔌API Endpoints**

A valid JWT is needed wherever **Auth Required** is "Yes". "Trainer/Admin" means the TRAINER or GLOBAL_ADMIN role. Users are also restricted to their own organisation, except GLOBAL_ADMIN. Full interactive documentation is at `/api` (Swagger) and the raw specification is at `/api-json`.
 
## **⚕️Health check**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/</td>
    <td>Check the API is running</td>
    <td>No</td>
  </tr>
</table>
 
---
 
## **🧑‍🤝‍🧑Users**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/users/me</td>
    <td>Get the logged-in user's profile</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/users/learners</td>
    <td>List learners in your organisation, with progress, score, activity and weakness analytics</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/users/trainers</td>
    <td>List trainers in your organisation</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/users</td>
    <td>Create a learner or trainer account</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/users/:id</td>
    <td>Get one user</td>
    <td>Yes (Trainer/Admin, or the user themselves)</td>
  </tr>
  <tr>
    <td><strong>PATCH</strong></td>
    <td>/users/:id</td>
    <td>Update email, password or name</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>DELETE</strong></td>
    <td>/users/:id</td>
    <td>Delete a user</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
</table>
 
---
 
## **🔐Authentication**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/auth/login</td>
    <td>Log in with username or email; returns access and refresh tokens</td>
    <td>No</td>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/auth/register</td>
    <td>Register a new learner account</td>
    <td>No</td>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/auth/logout</td>
    <td>Log out by revoking the refresh token</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/auth/forgot-password</td>
    <td>Request a password reset token</td>
    <td>No</td>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/auth/reset-password</td>
    <td>Set a new password using a reset token</td>
    <td>No (needs reset token)</td>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/auth/refresh</td>
    <td>Exchange a refresh token for a new token pair</td>
    <td>No (needs refresh token)</td>
  </tr>
</table>
 
---
 
## **🎞️Scenarios**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/scenarios</td>
    <td>Create a scenario</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/scenarios</td>
    <td>List all scenarios, optionally filtered by module</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/scenarios/:id</td>
    <td>Get one scenario</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>PATCH</strong></td>
    <td>/scenarios/:id</td>
    <td>Update a scenario</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>DELETE</strong></td>
    <td>/scenarios/:id</td>
    <td>Delete a scenario</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
</table>
 
---
 
## **📚Training Modules**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/training-modules</td>
    <td>Create a training module</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/training-modules</td>
    <td>List training modules, optionally only the current user's assigned modules</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/training-modules/:id</td>
    <td>Get one module, including its scenarios</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>PATCH</strong></td>
    <td>/training-modules/:id</td>
    <td>Update a training module</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>DELETE</strong></td>
    <td>/training-modules/:id</td>
    <td>Delete a training module</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/training-modules/:moduleId/assignments</td>
    <td>Assign a learner to a module</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>DELETE</strong></td>
    <td>/training-modules/:moduleId/assignments/:userId</td>
    <td>Unassign a learner from a module</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
</table>
 
---
 
## **🔄Attempts**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/attempts</td>
    <td>Start a new attempt for a module</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/attempts</td>
    <td>List scenario attempts for a module</td>
    <td>Yes (Learner (own attempts); Trainer/Admin (any learner))</td>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/attempts/:id/scenario-attempts</td>
    <td>Record an answer to one scenario within an attempt</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/attempts/:id</td>
    <td>View one attempt and its results</td>
    <td>Yes (Learner (own attempt); Trainer (same organisation))</td>
  </tr>
</table>
 
---
 
## **📈Results**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/results/attempts/:attemptId/finalise</td>
    <td>Finalise an attempt and store the result</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/results/me</td>
    <td>My detailed results, sorted by module and scenario</td>
    <td>Yes</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/results/user/:userId</td>
    <td>A specific learner's results</td>
    <td>Yes (Trainer/Admin (same organisation))</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/results/module/:moduleId</td>
    <td>All learners' results for one module</td>
    <td>Yes (Trainer/Admin (same organisation))</td>
  </tr>
</table>
 
---
 
## **📝Reports**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:orgId/reports/overview</td>
    <td>Organisation-wide headline numbers for a date range</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:orgId/reports/modules</td>
    <td>Per-module completion, score and pass rates for a date range</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:orgId/reports/modules/:moduleId</td>
    <td>Score distribution and status breakdown for one module</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:orgId/reports/users</td>
    <td>Per-learner completion, score and at-risk flags for a date range</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:orgId/reports/users/:userId</td>
    <td>One learner's per-module scores and status</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:orgId/reports/export</td>
    <td>Export the overview and module breakdown as CSV</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
</table>
 
---
 
## **💼Organisations**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>POST</strong></td>
    <td>/organisations</td>
    <td>Create an organisation</td>
    <td>Yes (Global Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations</td>
    <td>List every organisation with member and module counts</td>
    <td>Yes (Global Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:id</td>
    <td>Get one organisation with member counts</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>PATCH</strong></td>
    <td>/organisations/:id</td>
    <td>Rename an organisation</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>DELETE</strong></td>
    <td>/organisations/:id</td>
    <td>Delete an organisation</td>
    <td>Yes (Global Admin)</td>
  </tr>
</table>
 
---
 
## **📊Trainer Dashboard**
 
<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
    <th>Auth Required</th>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:orgId/trainer-dashboard</td>
    <td>Headline training statistics for the organisation</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
  <tr>
    <td><strong>GET</strong></td>
    <td>/organisations/:orgId/trainer-dashboard/activity</td>
    <td>Ten most recent learner activity items</td>
    <td>Yes (Trainer/Admin)</td>
  </tr>
</table>

# **🔏Contributing**

This project is a part of a university software development project. As of 2026, only group members may contribute and make improvements.

## **Installation**

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

# Project Setup

## Prerequisites

Before running the application, ensure you have the following installed on your local machine:

- Node.js
- npm
- MySQL

---

## MySQL Setup

Create a local MySQL database for the application.

You will need the following details:

- Host
- Port
- Username
- Password
- Database Name

---

## Update Prisma Adapter Configuration

#### `prisma.service.ts`

Update the adapter configuration to match your local MySQL setup.

Example values to update:

```ts
host: '127.0.0.1',
port: 3306,
user: 'yourUser',
password: 'yourPassword',
database: 'yourDatabase'
```

#### `test-prisma.ts`

Update the same MySQL connection settings in this file as well:

```ts
host: '127.0.0.1',
port: 3306,
user: 'yourUser',
password: 'yourPassword',
database: 'yourDatabase'
Environment Variables
```

Confirm your .env file in the project root contains the following values:

```ts
DATABASE_URL = 'mysql://user:password@127.0.0.1:3306/databaseName';
JWT_SECRET = 'yourSecret';
```

### Install Dependencies

Run the following command to install all required packages:

```ts
npm install
```

Generate Prisma Client

```ts
npx prisma generate
```

Pull Database Schema

```ts
npx prisma db pull
```

### Start the Application

Run the NestJS application in development mode:

```ts
npm run start:dev
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Install Prisma

<mark> NB: schema provided </mark>

```bash
#install dependencies
npm install @prisma/client      //runtime library for Prisma
npm install prisma --save-dev  //CLI for generating client, migrations, and database introspection
```

<mark>Create your own .env file in the root folder OR add the following: </mark><br>

```bash
DATABASE_URL="mysql://username:password@localhost:3306/db_name"
```

## Generate a prisma client

```bash
npx prisma generate
```

## Update local database

```bash
npx prisma migrate dev
```

🚧👷🚧 BELOW

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).
Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
