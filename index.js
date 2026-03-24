window.addEventListener('load', () => {
    const progressBar = document.getElementById('progressBar');
    setTimeout(() => {
    progressBar.style.width = '85%';
    }, 500);
});

function openModal() {
    document.getElementById('notifyModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('notifyModal').style.display = 'none';
}

function subscribe() {
    alert('Thank you for subscribing! You will be notified when we go live.');
    closeModal();
}

window.onclick = function(event) {
    const modal = document.getElementById('notifyModal');
    if (event.target == modal) {
    closeModal();
    }
}

function sendMail() {
  var params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
  };

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  alert('Thank you for subscribing! You will be notified when we go live.');
  closeModal();

  const serviceID = "service_mkijmtj";
  const templateID = "template_db2c3q5";
  emailjs.send(serviceID, templateID, params)
    .then(res => console.log('Email sent:', res))
    .catch(err => console.log('Email error:', err));
}