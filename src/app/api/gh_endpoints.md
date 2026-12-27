Required & Recommended Headers
Accept: application/vnd.github+json (Ensures responses use the latest vendor JSON structure)

User-Agent: <your-app-name> (Required by GitHub for all API requests; identify your integration or client)

X-GitHub-Api-Version: 2022-11-28 (Explicitly targets API lifecycle version)

Authorization: Bearer <GITHUB_TOKEN> (Optional for unauthenticated public reads; required for private resource access, mutating operations, and increased rate limits)

1. Users & Authentication
GET /user — Get the authenticated user
PATCH /user — Update the authenticated user
GET /users — List users
GET /users/{username} — Get a user profile
GET /users/{username}/followers — List followers of a user
GET /users/{username}/following — List users followed by a user
GET /users/{username}/following/{target_user} — Check if a user follows another user
GET /users/{username}/starred — List repositories starred by a user
GET /users/{username}/subscriptions — List repositories watched by a user
GET /users/{username}/events — List public events for a user
GET /users/{username}/gists — List public gists for a user

2. Repositories
GET /user/repos — List repositories for the authenticated user
POST /user/repos — Create a repository for the authenticated user
GET /users/{username}/repos — List repositories for a user
GET /repos/{owner}/{repo} — Get a repository
PATCH /repos/{owner}/{repo} — Update a repository
DELETE /repos/{owner}/{repo} — Delete a repository
GET /repos/{owner}/{repo}/languages — List repository languages
GET /repos/{owner}/{repo}/topics — Get all repository topics
GET /repos/{owner}/{repo}/contributors — List repository contributors
GET /repos/{owner}/{repo}/stargazers — List stargazers
GET /repos/{owner}/{repo}/forks — List forks
POST /repos/{owner}/{repo}/forks — Create a fork
GET /repos/{owner}/{repo}/events — List repository events

3. Contents & Git Data
GET /repos/{owner}/{repo}/contents/{path} — Get repository content
PUT /repos/{owner}/{repo}/contents/{path} — Create or update file contents
DELETE /repos/{owner}/{repo}/contents/{path} — Delete a file
GET /repos/{owner}/{repo}/readme — Get a repository README
GET /repos/{owner}/{repo}/git/trees/{tree_sha} — Get a tree
GET /repos/{owner}/{repo}/git/blobs/{file_sha} — Get a blob
GET /repos/{owner}/{repo}/git/commits/{commit_sha} — Get a Git commit
GET /repos/{owner}/{repo}/git/refs — List matching references
GET /repos/{owner}/{repo}/git/ref/{ref} — Get a reference

4. Commits, Branches, Tags & Releases
GET /repos/{owner}/{repo}/commits — List commits
GET /repos/{owner}/{repo}/commits/{ref} — Get a commit
GET /repos/{owner}/{repo}/compare/{basehead} — Compare two commits
GET /repos/{owner}/{repo}/branches — List branches
GET /repos/{owner}/{repo}/branches/{branch} — Get a branch
GET /repos/{owner}/{repo}/tags — List repository tags
GET /repos/{owner}/{repo}/releases — List releases
GET /repos/{owner}/{repo}/releases/latest — Get the latest release
POST /repos/{owner}/{repo}/releases — Create a release

5. Issues & Pull Requests
GET /repos/{owner}/{repo}/issues — List repository issues
POST /repos/{owner}/{repo}/issues — Create an issue
GET /repos/{owner}/{repo}/issues/{issue_number} — Get an issue
PATCH /repos/{owner}/{repo}/issues/{issue_number} — Update an issue
GET /repos/{owner}/{repo}/issues/{issue_number}/comments — List issue comments
POST /repos/{owner}/{repo}/issues/{issue_number}/comments — Create an issue comment
GET /repos/{owner}/{repo}/pulls — List pull requests
POST /repos/{owner}/{repo}/pulls — Create a pull request
GET /repos/{owner}/{repo}/pulls/{pull_number} — Get a pull request
GET /repos/{owner}/{repo}/pulls/{pull_number}/commits — List commits on a pull request
GET /repos/{owner}/{repo}/pulls/{pull_number}/files — List pull request files

6. Search
GET /search/repositories — Search repositories
GET /search/users — Search users
GET /search/code — Search code
GET /search/issues — Search issues and pull requests
GET /search/commits — Search commits
GET /search/topics — Search topics
GET /search/labels — Search labels

7. Organizations & Teams
GET /orgs/{org} — Get an organization
GET /users/{username}/orgs — List organizations for a user
GET /user/orgs — List organizations for the authenticated user
GET /orgs/{org}/repos — List organization repositories
GET /orgs/{org}/members — List organization members
GET /orgs/{org}/teams — List teams
GET /orgs/{org}/teams/{team_slug} — Get a team by name

8. GitHub Actions, Checks & Security
GET /repos/{owner}/{repo}/actions/workflows — List repository workflows
GET /repos/{owner}/{repo}/actions/runs — List workflow runs for a repository
GET /repos/{owner}/{repo}/actions/runs/{run_id} — Get a workflow run
GET /repos/{owner}/{repo}/check-runs/{check_run_id} — Get a check run
GET /repos/{owner}/{repo}/dependabot/alerts — List Dependabot alerts
GET /repos/{owner}/{repo}/secret-scanning/alerts — List secret scanning alerts
GET /repos/{owner}/{repo}/code-scanning/alerts — List code scanning alerts

9. Gists
GET /gists — List gists for the authenticated user
GET /gists/public — List public gists
GET /gists/{gist_id} — Get a gist
POST /gists — Create a gist
PATCH /gists/{gist_id} — Update a gist
DELETE /gists/{gist_id} — Delete a gist

10. Meta & Rate Limits
GET /rate_limit — Get rate limit status for the authenticated user
GET /meta — Get GitHub meta information
GET /octocat — Get Octocat ASCII art
GET /zen — Get a random GitHub zen quote
