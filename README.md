## Installation / Setting up the npm-package-template
`Read ALL of the instructions in this README.md before you start working with either a new package or this template!!!`

### Setting up the repository
* [Create a new github-repo](https://github.com/organizations/grebban/repositories/new)
  * Start by setting the "Repository template" to [this template/repository](https://github.com/grebban/npm-package-template) `grebban/npm-package-template`.
  * Deactivate "Include all branches".
  * Set the Owner to "Grebban".
  * Name the repo according to the name of the package `npm-{scope/organisation}-{package-name}` Ex:
     * "npm-grebban-utils"
     * "npm-grebban-logger"
     * "npm-grebban-react-core-components"
     * "npm-public-package-stuff"
  * Add a description of the package.
  * Set the repository to be **private**.
  * Create the repository. 
* Now clone the repository to your local machine.
  * Create a `develop` branch from master and push it to the repository. 
* Now go to the repository settings on GitHub and make the following changes:
  * Under the **"General"** tab (in the menu)
    * In the **"Default branch"** section 
      * Set the default branch to "master".
    * In the **"Features"** section 
      * Activate the "Wiki" and "Issues" features.
    * In the **"Pull Requests"** section
      * Activate 
        * Allow merge commits
        * Allow squash merging
        * Allow rebase merging
        * Always suggest updating pull request branches
        * Automatically delete head branches
      * Deactivate
        * Allow auto-merge 
  * Under the "Collaborators and Teams" tab (in the menu)
    * In the "Manage Access" section.
      * Add the following teams/groups and permissions  
      **IMPORTANT:** Unless you are in the maintainer group, you don't remove yourself from the repository just yet, otherwise you will not be able to change any settings or push to the repository. Also make sure to invite the correct collaborators, otherwise someone external might get access by mistake.
        * The team `grebban/developers` (Developers) - write
        * The team `grebban/frontend-packages` (Frontend Packages) - maintain
        * The user `grebban-official` - admin     
  * Under the "Rules"-dropdown, go to the Rulesets tab (in the menu)
    * Click "New ruleset" -> "Import a ruleset"
      * Select the rulesets (one by one) inside the `.github/rulesets`-folder in your package repository (or the [template repo](https://github.com/grebban/npm-package-template/tree/master/.github)).  
      * Make sure the new rulesets are active.
  * Under the "Actions"-dropdown, go to the General tab (in the menu)
    * Under Actions permissions
      * Make sure that "Allow all actions and reusable workflows" are active
    * Under Workflow permissions
      * Make sure that "Read and write permissions" are active
      * Activate "Allow GitHub Actions to create and approve pull requests". 
  * Under the "Secrets and Variables" dropdown, go to the "Actions" tab (in the menu)
    * Under "Variables"
      * Under "**Repository variables**" 
        * Make sure that a "SLACK_PR_NOTIFICATION_CHANNEL_ID" variable exists (to override the default channel for PR notifications).
          * And that the value is the same ID as the "npm-packages" channel in Slack. `CRW05134M`

### Update the documentation
* Change the package.json properties to be correct for your package. Some properties to update:
   * name
   * _version_ - Updated automatically by the GitHub action towards NPM, but we can set it to ex. "v1.0.0-development.1" for local development.
   * description
   * repository
   * bugs
   * homepage
   * files / main
   * dependencies

### Last steps:  
* If there is something you feel missing in this template, please add a pull request or submit an issue to the [template-repo](https://github.com/grebban/npm-package-template)
* Now update this file (README.md) by remove the "Installation / Setting up the npm-package-template" section 
* You can now start developing your package, check the ["Development"](#development) section for more information.
* **Note:** **DO NOT FORGET** to update the next section with the correct information (as you go) for your package.
---

# NPM Package Template
## Description
Add a description what this package does.

## Usage
Add some examples of how to use the package
```
import { helloWorld } from '@grebban/npm-package-template';
if (helloWorld()) {
    alert('Hello World! We have imported the package correctly!');
}
```

## Installation of the package
* Make sure your project have access to the Grebban NPM registry via the .npmrc with a read-access-token.
* Add the package to the package.json file in your project by running either (depending on your setup):
  * `npm install @grebban/{package-name}` or
  * `yarn add @grebban/{package-name}`  
    Note that you might want to install the package as a peer/dev-dependency depending on your needs.

## Development
### Get started
* Start by adding a local .npmrc file in the root folder (copy the example file).
  * Change the "{NPM_TOKEN}" with the "Grebban Dev - NPM" -> "NPM Package Read Token" from 1password.
* Run "npm install"
* Start coding and don't forget to add tests and documentation to your files.

### Commits 
We are using conventional-commits: https://www.conventionalcommits.org/en/v1.0.0/#summary.  
This is done via our own grebban package `@grebban/commitlint-config` which installs commitlint and our config.  
Generally the syntax looks something like: `type(scope): subject/message`  
If you implement a breaking change, you should add a "!" in the type and a `BREAKING CHANGE` section in the body of the commit message.

**NOTE:** The versioning of the package is managed by [semantic-release](https://www.npmjs.com/package/semantic-release). To trigger a new major version, your commit must include a breaking change. Without this, even large changes will not result in a major version bump.

When a commit is being made, "Husky" will make checks before they are being pushed to the server. That means that if the commit-message doesn't follow our format the commit will be rejected.
Sometimes we have pre-commit and pre-push hooks as well, and those will generally run code-linting and testing checks and can also reject the push.

#### Quick summary of types  
**build** - Changes that affect the build system or external dependencies (example scopes: gulp, broccoli, npm)   
**chore** - Changes to auxiliary tools and libraries such as documentation generation, updating tasks etc, fix merge-conflicts.  
**ci** - Changes to our CI configuration files and scripts (example scopes: Travis, Circle, BrowserStack, SauceLabs)  
**docs** - Documentation only changes  
**feat** - A new feature  
**fix** - A bug fix  
**perf** - A code change that improves performance  
**refactor** - A code change that neither fixes a bug nor adds a feature  
**style** - Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)  
**test** - Adding missing tests or correcting existing tests  

**NOTE:** If you are not doing a refactor, there is usually one type for your pull request, not multiple.   
This means that if you are doing a feature and a fix, you should make two separate pull requests.

### Branches
There are some important branches to keep in mind from the start:  
`master` is the main branch and is used for production code. This branch is connected to the "latest" tag in npm.   
`develop` is the branch for development code. This branch is connected to the "beta" tag in npm.  

It is important to always think about what branch should be used when creating a new branch.
The package development looks a bit different from our normal project development workflow.  
If you are working on a **hot-fix**, you should create a new branch from the **master**-branch.  
If you are working on a **new feature, a bugfix or most new changes**, you should create a new branch from the **develop**-branch.  
If you are working on a **fix for a feature** that is not yet released, you should create a new branch from the **feature**-branch or make commits to the branch itself.

### Build
To build your code, just run the `npm run build` command.  
It will use typescripts compiler and output the files in the `build` folder.  
The build-script will trigger one build for commonjs, ~~one for esm~~ and ~~one for types~~.  
The package will be built in the GitHub Actions before it is pushed to NPM so there is no need to build it locally before pushing (other than to test if it works).

### Testing
#### Unit Tests
Jest is used for testing and tests are written in the `__tests__` folder.  
The tests generally have the same name as the file they are testing, but with a `.test.ts`-ending.  
Most of the time, one file should test a single function.  
You can run the tests by running `npm test`.

#### External Testing
If you want to test the package in another project before pushing it, you can run `npm link` (or yarn link) in the package folder and `npm link @grebban/{package-name}` (or use yarn in the same way) in the project folder.
There are actually some other alternatives to this, like using a relative import in the projects package.json or using Verdaccio to host the package locally. 

### Documentation 
The package is using typedoc to generate documentation.   
You can generate the documentation by running `npm run docs` which will be placed in the "docs"-folder  
Typedoc will collect types and your added JSDocs information from the functions automatically. / 
After a successful push to the master-branch, a GitHub action will run `npm run wiki` and put the documentation in the WIKI-repository.

### Pull Request
Once the package is ready for deployment, you can make a pull request to develop/master depending on the release stage.  
At this stage you will need a code review from other people in the team. 
You will also need to pass some checks before the PR can be merged (like code-lint, code-build and code-test).
If you are working in a new branch and have commited a lot of changes, you might want to squash your feature or fix into a single commit before merging.
Generally one should squash merge pull requests to develop and then merge develop into master when the new code is ready for production.

**Generally the flow goes Feature/fix -> develop -> master.**  
If you are working on a **hot-fix**, you should create a pull request towards **master**-branch and **develop**-branch.  
If you are working on a **new feature, a bugfix or most new changes**, you should create a pull request towards **develop**-branch.  
If you are working on a **fix for a feature** that is not yet released, you should create a pull request towards **feature**-branch.

### Deployment
When the PR is merged, the package will be automatically published to npm via GitHub Actions.
Versioning is handled by [semantic-release](https://semantic-release.gitbook.io/semantic-release/), which uses your commit messages (according to the [Conventional Commits standard](https://www.conventionalcommits.org/)) to determine the next semantic version bump:

- fix: → patch version
- feat: → minor version
- type! and BREAKING CHANGE: → major version

**IMPORTANT:** If your change includes a breaking change, make sure to follow the correct format (type!: message) and include a BREAKING CHANGE: section in the commit body. Otherwise, semantic-release will not bump the major version, and users might encounter unexpected issues.

#### Changelog
The changelog is automatically generated by the GitHub action when a new release is made.  
You can find it under the latest release in the GitHub repository.
