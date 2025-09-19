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
