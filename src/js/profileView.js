export function renderProfile(userData, userRepos, container) {
  const repositoriesHTML = userRepos && userRepos.length > 0 
    ? userRepos.map(repo => `
      <div class="repository-card">
        <a href="${repo.html_url}" target="_blank" style="text-decoration: none; color: inherit;">
          <h3>${repo.name}</h3>
          <div class="repository-stats">
            <span>⭐ Stars: ${repo.stargazers_count}</span>
            <span>🍴 Forks: ${repo.forks_count}</span>
            <span>👀 Watchers: ${repo.watchers_count}</span>
            <span>💻 Language: ${repo.language || 'Não informada'}</span>
          </div>
        </a>
      </div>
    `).join('') 
    : `<p>Nenhum repositório encontrado.</p>`;

  container.innerHTML = `
    <div class="profile-card">
      <img src="${userData.avatar_url}" alt="Avatar de ${userData.name || userData.login}" class="profile-avatar">
      <div class="profile-info">
        <h2>${userData.name || userData.login || "Usuário do GitHub"}</h2>
        <p>${userData.bio || "Não possui bio cadastrada 😢."}</p>
        <p>📍 ${userData.location || "Localização não informada"}</p>
        <p>🔗 <a href="${userData.html_url}" target="_blank" style="color: #667eea;">Ver perfil no GitHub</a></p>
      </div>
    </div>

    <div class="profile-counters">
      <div class="followers">
        <h4>👥 Seguidores</h4>
        <span>${userData.followers}</span>
      </div>
      <div class="following">
        <h4>👥 Seguindo</h4>
        <span>${userData.following}</span>
      </div>
      <div class="repos-count">
        <h4>📚 Repositórios</h4>
        <span>${userData.public_repos}</span>
      </div>
    </div>

    <div class="profile-repositories">
      <h2>📦 Últimos Repositórios</h2>
      <div class="repositories">
        ${repositoriesHTML}
      </div>
    </div>
  `;
}