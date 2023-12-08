## Setup (VS Code)
Here are instructions for setting up a developer environment in VS Code to edit the source code and package the app as an executable.

### Cloning the Repository
First you'll need to clone the repository to your local computer.
In a new window of VS Code, navigate to the Source Control pane on the left side menu.
Click *Clone Repository*, then *Clone from GitHub*. It should prompt you to log in to Github.
Once logged in, select this repository URL to clone it. VS Code will open the repository once its done.

### Setting up Node
After cloning, all of the source code files will be there, but none of the Electron API libraries that we use.
The `package.json` file that node uses to setup the project keeps track of those libraries, so all we have to do is run:<br>
```bash
cd TaylorInfoDisplay
npm install
```

## Running the Program in VS Code / Dev Environment
To run the program directly from the source code, use:<br>
`npm start`

## Packaging the app for upload to Display
