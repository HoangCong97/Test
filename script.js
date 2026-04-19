// Function to decode JWT token
function parseJwt(token) {
    var base64Url = token.split('.')[1];
    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
}

// Function to show Dashboard
function showDashboard(userData) {
    document.getElementById('loginForm').style.display = 'none';
    document.querySelector('.background').style.display = 'block'; // Keep shapes
    
    document.getElementById('userName').innerText = userData.name || 'User Name';
    document.getElementById('userEmail').innerText = userData.email || 'user@example.com';
    document.getElementById('userPicture').src = userData.picture || 'https://via.placeholder.com/100';
    
    document.getElementById('dashboard').style.display = 'block';
}

// Function to logout
function logout() {
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

// Callback function after Google Login
function handleCredentialResponse(response) {
    const responsePayload = parseJwt(response.credential);
    showDashboard({
        name: responsePayload.name,
        email: responsePayload.email,
        picture: responsePayload.picture
    });
}

window.onload = function () {
    google.accounts.id.initialize({
        client_id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com",
        callback: handleCredentialResponse
    });

    google.accounts.id.renderButton(
        document.getElementById("googleBtnContainer"),
        { theme: "outline", size: "large", width: 330 }  
    );

    // Logout button event
    document.getElementById('logoutBtn').addEventListener('click', logout);
};

// Original login form logic
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
        showDashboard({
            name: username,
            email: username.includes('@') ? username : `${username}@local.dev`,
            picture: 'https://via.placeholder.com/100'
        });
    } else {
        alert('Vui lòng nhập đầy đủ thông tin!');
    }
});

// Facebook placeholder
document.querySelector('.social .fb').addEventListener('click', () => {
    alert('Đăng nhập bằng Facebook đang được xử lý...');
});
