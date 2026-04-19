// Function to decode JWT token (Google returns user info in a JWT)
function parseJwt(token) {
    var base64Url = token.split('.')[1];
    var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    var jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    return JSON.parse(jsonPayload);
}

// Callback function after Google Login
function handleCredentialResponse(response) {
    const responsePayload = parseJwt(response.credential);

    console.log("ID: " + responsePayload.sub);
    console.log('Full Name: ' + responsePayload.name);
    console.log('Given Name: ' + responsePayload.given_name);
    console.log('Family Name: ' + responsePayload.family_name);
    console.log("Image URL: " + responsePayload.picture);
    console.log("Email: " + responsePayload.email);

    alert(`Chào mừng ${responsePayload.name}! Đăng nhập bằng Google thành công.\nEmail: ${responsePayload.email}`);
}

window.onload = function () {
    // Initializing Google Sign-In
    google.accounts.id.initialize({
        client_id: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com", // REPLACE THIS WITH YOUR CLIENT ID
        callback: handleCredentialResponse
    });

    // Rendering the Google Login Button
    google.accounts.id.renderButton(
        document.getElementById("googleBtnContainer"),
        { 
            theme: "outline", 
            size: "large",
            width: 330 // Adjust width to match form
        }  
    );

    // Optional: Prompt the One Tap dialog
    google.accounts.id.prompt(); 
};

// Original login form logic
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
        alert(`Chào mừng ${username}! Bạn đã đăng nhập thành công (giả lập).`);
    } else {
        alert('Vui lòng nhập đầy đủ thông tin!');
    }
});

// Facebook placeholder
document.querySelector('.social .fb').addEventListener('click', () => {
    alert('Đăng nhập bằng Facebook đang được xử lý...');
});
