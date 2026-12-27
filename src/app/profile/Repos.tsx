// app/projects/page.tsx
interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
}

// const username = "ulokojude"

async function getRepos(username: string): Promise<Repo[]> {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      // Cache the response for 1 hour (3600 seconds)
      next: { revalidate: 3600 }, 
    }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch GitHub repositories');
  }

  return res.json();
}

export default async function Repos() {
  const repos = await getRepos('vercel');

  return (
    <>
      <main>
        <h1>Latest Repositories</h1>
        <ul>
          {repos.map((repo) => (
            <li key={repo.id}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                {repo.name}
              </a>{' '}
              ⭐ {repo.stargazers_count}
              <p>{repo.description}</p>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}