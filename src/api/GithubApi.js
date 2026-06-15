export async function getProfile(token) {
  const response = await fetch(
    'https://api.github.com/user',
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Erro ao buscar perfil');
  }

  return await response.json();
}

export async function getRepositories(token, page = 1) {
  const response = await fetch(
     `https://api.github.com/user/repos?page=${page}&per_page=5`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Erro ao buscar repositórios');
  }

  return await response.json();
}

export async function getIssues(token, username) {
  if (!username) {
    console.log("Usuario não encontrado")
    return [] 
  }
 
  const url = `https://api.github.com/search/issues?q=user:${username}+type:issue&per_page=100`;

  console.log("Url foi consultada!")

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/vnd.github+json',
    },
  });

  if (!response.ok) {
    throw new Error('Erro ao buscar issues da conta');
  }

  const data = await response.json();
  return data.items || [];
}

export async function updateIssueState(
  token,
  owner,
  repo,
  issueNumber,
  state
) {
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/issues/${issueNumber}`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        state,
      }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    console.log('Detalhes da recusa do GitHub:', errorData);
    throw new Error('Erro ao atualizar issue');
  }

  return await response.json();
}