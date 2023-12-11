## Setup (VS Code)
Here are instructions for setting up a developer environment in VS Code to edit the source code and package the app as an executable.

### Cloning the Repository
First you'll need to clone the repository to your local computer.
In a new window of VS Code, navigate to the Source Control pane on the left side menu.
Click *Clone Repository*, then *Clone from GitHub*. It should prompt you to log in to Github.
Once logged in, select this repository URL to clone it. VS Code will open the repository once its done.

### Setting up Node
This requires NodeJS version 15.0.0 or higher. I've found that by default node is installed version 14.16.0, which won't work.
Updating node from the command line (winget) didn't work for me so just download it new here: https://nodejs.org/en<br>
Verify the node version with
```bash
node --version
```

## Installing ElectronJS
After cloning, all of the source code files will be there, but none of the Electron API libraries that we use.
The `package.json` file that node uses to setup the project keeps track of those libraries, so all we have to do is run:<br>
```bash
cd TaylorInfoDisplay
npm install
```

## Running the Program in VS Code / Dev Environment
To run the program directly from the source code, use:
```bash
npm run start
```

## Packaging the app for upload to Display
To package the app as an installer, you need to first get the code-signing certificate from the teams. (`taylorappcert.pfx` in the Programming channel > Files)
Copy this file to the main folder (In the same folder as this README file).
Then you can package the app by running:
```bash
npm run make
```
Once its done running the output should be in `out/make/squirrel.windows/x64`. Copy the whole `x64` folder to a USB flash drive and then drop it on the desktop of the touchscreen display.