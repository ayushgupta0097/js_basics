//* git
//* VCS -> version control system
//* d-vcs
// init -> login -> register -> auth

//* github , gitLab , bitbucket

//? repository  -> [folder + git history ]
//* local  ->
//* remote ->

//? config
//* git config --global --list
//* git config --global user.name "<user_name>" // git config --global user.name "Sagar Bhandari"
//* git config --global user.email "<email_address>"
//* git config --global init.defaultbranch main
//* git config --global pull.rebase false

//? initialize empty git repo -> local
//* git init

//! git workflow

//? working directory -> staging area  -> local repo -> remote repo
// changes            ->  ready state  -> commit

//* git add <file_path>
//* git add .  -> stage all changes
//* git commit -m "<commit_message>"

//* git status

//* git log
//* git log --oneline

//? branch
//* git branch
//* git branch <branch_name>        // create new branch
//* git switch <branch_name>        && git checkout <branch_name>       // switch between branches
//* git switch -c <branch_name>     && git checkout -b <branch_name>     // create & switch to new branch
//* git branch -d <branch_name>     //
//* git branch -D <branch_name>     //

//? merge
// target branch
//* git merge <source_branch_name>

//? Fast-forward
// main: a - b - c <- main
// test          c - d - e - f <- test

// main: a - b - c
// test          c - d - e - f <- test <- main

//? Three way merging
// main: a - b - c - g - h <- main
// test          c - d - e - f <- test

// main: a - b - c - g - h <- main
//               |                   --> M
// test          c - d - e - f <- test

//* merge conflict

//? git hub
//* git remote -v  -> list
//* git remote add origin <origin_url>
//* git remote remove origin

//* git push origin <branch_name>
//* git pull origin <branch_name>  =>  [fetch + merge]
//* git fetch <branch_name>

//? difference
//* git log branch_a..branch_b  -> commit difference
//* git diff branch_a..branch_b -> code diff

//? pull request -> PR
// main
// login ->

//todo: git stash
//todo: reset [--soft ,--hard , --mixed] , revert , restore

//todo: rebase , cherry-pick

// main -> production
// develop -> development
// feature ->
// fix ->
// hot-fix

