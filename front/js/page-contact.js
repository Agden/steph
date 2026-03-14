document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('contactForm');
    const messageBox = document.getElementById('formMessage');

    if (!form || !messageBox) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        messageBox.textContent = '';
        messageBox.style.color = '';

        const data = {
            nom: form.nom.value.trim(),
            email: form.email.value.trim(),
            service: form.service.value,
            message: form.message.value.trim()
        };

        if (!data.nom || !data.email || !data.service) {
            messageBox.textContent = 'Veuillez remplir tous les champs obligatoires.';
            messageBox.style.color = 'red';
            return;
        }

        try {
            const response = await fetch('/back/send-contact.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {
                messageBox.textContent = 'Votre message a bien été envoyé.';
                messageBox.style.color = 'green';
                form.reset(); // ✅ RESET GARANTI
            } else {
                messageBox.textContent = result.error || 'Une erreur est survenue.';
                messageBox.style.color = 'red';
            }

        } catch (err) {
            messageBox.textContent = 'Erreur de connexion au serveur.';
            messageBox.style.color = 'red';
        }
    });

});