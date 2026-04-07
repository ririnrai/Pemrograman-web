import './style.css'

document.querySelector('#app').innerHTML = `
  <div>
    <h1>Hello Web App!</h1>
    <p class="read-the-docs">
      Frontend Vite + Backend Golang
    </p>
    <div id="api-response">Loading backend data...</div>
  </div>
`

fetch('http://localhost:8080/api/hello')
    .then(res => res.json())
    .then(data => {
        document.getElementById('api-response').innerHTML = `<code>${data.message} (Env: ${data.env})</code>`;
    })
    .catch(err => {
        document.getElementById('api-response').innerHTML = `<code style="color:red">Failed to connect to backend</code>`;
    });
