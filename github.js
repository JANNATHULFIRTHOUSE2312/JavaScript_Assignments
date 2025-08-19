const https = require('https');
const username = 'JANNAHYEYO'; 


async function fetchGitHubProfile(username) {
  const url = `https://api.github.com/users/${username}`;

  const options = {
    headers: {
      'User-Agent': 'node.js', 
      'Accept': 'application/vnd.github.v3+json'
    }
  };

  return new Promise((resolve, reject) => {
    https.get(url, options, (res) => {
      let data = '';

      res.on('data', chunk => data += chunk);

      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            const profile = JSON.parse(data);
            resolve(profile);
          } catch (e) {
            reject('Failed to parse GitHub profile data.');
          }
        } else {
          reject(` GitHub API returned status code ${res.statusCode}`);
        }
      });

    }).on('error', (err) => {
      reject(' Error fetching GitHub profile: ' + err.message);
    });
  });
}

function displayProfile(profile) {
  console.log('\x1b[36m%s\x1b[0m', `\n🐙 GitHub Profile: ${profile.login}\n`);

  console.log(` Name        : ${profile.name || 'Not provided'}`);
  console.log(` Location    : ${profile.location || 'Not provided'}`);
  console.log(`Company     : ${profile.company || 'Not provided'}`);
  console.log(` Bio         : ${profile.bio || 'No bio available'}`);
  console.log(` Blog        : ${profile.blog || 'N/A'}`);
  console.log(` Email       : ${profile.email || 'N/A'}`);
  console.log(` Followers   : ${profile.followers}`);
  console.log(` Following   : ${profile.following}`);
  console.log(` Public Repos: ${profile.public_repos}`);
  console.log(` Joined      : ${new Date(profile.created_at).toDateString()}`);
  console.log(` Profile URL : ${profile.html_url}`);

  console.log('\n✅ Profile fetched successfully!\n');
}

(async () => {
  try {
    const profile = await fetchGitHubProfile(username);
    displayProfile(profile);
  } catch (err) {
    console.error('\x1b[31m%s\x1b[0m', err);
  }
})();
