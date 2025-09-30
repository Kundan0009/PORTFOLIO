import { useQuery } from '@tanstack/react-query'

const fetchGitHubRepos = async () => {
  const response = await fetch('https://api.github.com/users/Kundan0009/repos?sort=updated&per_page=6')
  if (!response.ok) {
    throw new Error('Failed to fetch GitHub repositories')
  }
  return response.json()
}

export const useGitHubRepos = () => {
  return useQuery({
    queryKey: ['github-repos'],
    queryFn: fetchGitHubRepos,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
    retry: 2,
    refetchOnWindowFocus: false,
  })
}